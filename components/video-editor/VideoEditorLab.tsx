import { VideoEditor, studio, transport, emptyProject, addTrack, addClip, addMedia, type EditorAspect } from "march/studio"
import { vfxEffects, vfxEffectList } from "march/studio/vfx"
import "march/vfx/filters/vhs"
import "march/vfx/filters/comic"
import { Badge, Button } from "march/ui"
import { appUrl } from "march/base"
import { onCleanup } from "march"

// VideoEditorLab: every VideoEditor prop in one place, so you can see what each one changes and copy the line you need.
// VideoEditor is a whole quick editor: the program monitor (VideoViewer) over the timeline (MediaTimeline), a side
// panel (media bin, text, inspector, effects) and a top bar. Every edit is one studio.do(...): one undo step each.
//
// Props shown below: studio, project, transport, effects, textPresets, formats, panel, onPanelChange, split,
// compactWidth, ripple, imageDuration, thumbnail, keymap, panels, topStart, topEnd, viewerProps, timelineProps, media,
// text, inspector, export, aspect, versions, file, topBar, reframe, onReady, onAspectChange, onExport, onChange,
// labels, motion, motions and class. Not shown (they need your services): files (Blobs opened on mount), library
// (a media library's pick()), encoder / recorder / audio (handed to exportVideo).
// Row: a layout helper for this page only; a small caption above each demonstration.
const Row = (props: { title: string; children?: unknown }) => <div sx={{ flex: "col", gap: 1 }}>
  <span sx={{ text: "xs", color: "muted" }}>{props.title}</span>
  {props.children}
</div>

const make = () => {
  let p = emptyProject({ name: "Lab videosu", fps: 30, width: 1280, height: 720 })
  p = addMedia(p, { id: "m1", src: appUrl("media/video.webm"), kind: "video", duration: 12, name: "Gün boyu", meta: { thumbnail: appUrl("media/cover-2.jpg") } })
  p = addMedia(p, { id: "m2", src: appUrl("media/cover-1.jpg"), kind: "image", name: "Kapak" })
  p = addTrack(p, { id: "tx", kind: "text" })
  p = addTrack(p, { id: "v", kind: "video" })
  p = addTrack(p, { id: "a", kind: "audio" })
  return addClip(p, { id: "c1", track: "v", start: 0, in: 0, out: 6, sourceDuration: 12, source: { media: "m1" }, name: "Açılış", effects: [{ id: "vhs" }] })
}

export function VideoEditorLab() {
  const s = studio(make())
  const tp = transport({ duration: () => s.duration() })
  // effects: the Effects panel lists the imported march/vfx filters; vfxEffects() draws them on the monitor
  const fx = vfxEffects({ quality: 0.5 })
  onCleanup(() => fx.dispose())
  let $panel = "media"
  let $aspect = "16:9"
  let $last = "yok"
  let $ready = false
  return <div sx={{ flex: "col", gap: 4 }}>
    <Row title="studio, transport, effects, textPresets, formats, panel, split, keymap, panels, topStart / End, viewerProps, timelineProps, events, labels, motions, class">
      {/* textPresets: the Text panel's buttons (a style object, or a function of the project). formats: the export
          choices. panels: an extra side panel with your content. compactWidth: below 360 px the panels become a
          bottom sheet. viewerProps / timelineProps: props for the parts.
          keymap: own shortcuts (false turns one off). export / aspect on, versions / file menus off. motions.panel
          false: the panel switch does not slide. */}
      <span class="lab-main"><VideoEditor studio={s} transport={tp} effects={{ list: vfxEffectList, render: fx }}
        textPresets={[{ id: "hello", label: "Selam", text: "Selam!", duration: 2, style: (p) => ({ size: Math.round(p.height * 0.12), color: "#ffd60a", shadow: true }) }]}
        formats={[{ id: "webm", label: "WebM", mimeType: "video/webm", ext: "webm" }]}
        panel={$panel} onPanelChange={(id) => { $panel = id }} split={0.5} compactWidth={360} ripple={false} imageDuration={3}
        thumbnail={(m) => (m.kind === "image" ? m.src : appUrl("media/cover-2.jpg"))} keymap={{ saveVersion: false }}
        panels={[{ id: "notes", label: "Notlar", content: (api) => <div class="my-notes" sx={{ p: 3 }}>{() => `${api.studio.project().clips.length} klip`}</div> }]}
        topStart={<Badge size="xs" tone="info">Lab</Badge>} topEnd={(api) => <Button size="sm" class="my-title" on:click={() => api.addText("hello")}>Selam ekle</Button>}
        viewerProps={{ guideMode: "safe" }} timelineProps={{ trackHeight: 44 }} export aspect versions={false} file={false} class="my-editor" motions={{ panel: false }}
        labels={{ editor: "Lab düzenleyici", export: "Paylaş" }} onReady={() => { $ready = true }}
        onAspectChange={(a: EditorAspect) => { $aspect = a }} onChange={(op) => { $last = op.op }} onExport={(file) => console.info("exported", file.size)} /></span>
      <span class="lab-main-state">{() => `${$ready ? "hazır" : "bekliyor"} · panel ${$panel} · oran ${$aspect} · son işlem ${$last}`}</span>
    </Row>
    <Row title="project, topBar / media / text / inspector false, reframe, motion false">
      {/* project: a starting project (the editor makes its own studio). With every panel and the top bar off only the
          monitor and the timeline stay. reframe: called on an aspect change (an AI hook); motion={false}: still. */}
      <span class="lab-bare"><VideoEditor project={make()} topBar={false} media={false} text={false} inspector={false} effects={false}
        reframe={(p) => p} motion={false} /></span>
    </Row>
  </div>
}
