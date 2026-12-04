import { ProVideoEditor, proProject, cutAt, type ProEditorApi } from "march/components/video/pro-video-editor"
import { studio, addClip, addMedia } from "march/studio/core"
import { appUrl } from "march/base"

// ProVideoEditorLab: every ProVideoEditor prop in one place, so you can see what each one changes and copy the line you
// need. ProVideoEditor is VideoEditor (monitor, timeline, media, text, inspector, effects, export) plus five pro panels
// on the same studio: Bins (MediaBins), Source (VideoMonitor + three-point insert / overwrite), Speed
// (TimeRemapEditor), Color (a primary grade stored as the clip's "grade" effect) and Trim (TrimMonitor on the cut at
// the playhead). Every edit is one studio operation (march/video/pro/ops), so undo, versions and co-editing cover it.
//
// Props shown below: studio, project, effects, panel, bins, source, speed, color, trim, badges, binsProps, sourceProps,
// remapProps, trimProps, labels, onReady (the pro api: loadSource, source, insert, overwrite), motion and class.
// Every VideoEditor prop (topBar, media, text, panels, topStart / End, encoder…) works too: see VideoEditorLab.
// Row: a layout helper for this page only; a small caption above each demonstration.
const Row = (props: { title: string; children?: unknown }) => <div sx={{ flex: "col", gap: 1 }}>
  <span sx={{ text: "xs", color: "muted" }}>{props.title}</span>
  {props.children}
</div>

// proProject(name): the starting sequence (V2, V1, A1, A2 at 1080p); we add media and two touching clips on V1, so
// the Trim panel has a cut at 4 s (cutAt finds it) and Speed / Color have clips to work on.
const make = () => {
  let p = proProject("Lab sekansı")
  p = addMedia(p, { id: "day", src: appUrl("media/video.webm"), kind: "video", duration: 12, name: "Bir gün" })
  const v1 = p.tracks[1]!.id
  p = addClip(p, { id: "c1", track: v1, start: 0, in: 0, out: 4, sourceDuration: 12, source: { media: "day" }, name: "Sabah" })
  return addClip(p, { id: "c2", track: v1, start: 4, in: 8, out: 12, sourceDuration: 12, source: { media: "day" }, name: "Gece" })
}

export function ProVideoEditorLab() {
  const s = studio(make())
  s.select("c1")
  s.setPlayhead(4)
  let $api: ProEditorApi | null = null
  let $edits = 0
  return <div sx={{ flex: "col", gap: 4 }}>
    <Row title="studio, effects, panel, binsProps, sourceProps, remapProps, trimProps, labels, onReady, onChange, class">
      {/* effects={false}: no Effects panel (the grade draws anyway). panel="speed": Speed opens first (c1 is selected).
          binsProps / sourceProps / remapProps / trimProps: props for each part (here: list view, no shuttle, no
          presets, roll buttons only). labels: the pro panels' names and texts, and every VideoEditor label. */}
      <span class="lab-main"><ProVideoEditor studio={s} effects={false} panel="speed" class="my-pro"
        binsProps={{ view: "list" }} sourceProps={{ shuttle: false }} remapProps={{ presets: false }} trimProps={{ buttons: ["roll"] }}
        labels={{ editor: "Lab kurgu", bins: "Arşiv", speed: "Tempo", color: "Işık", trim: "Kesme", insert: "Buraya ekle" }}
        onReady={(api) => { $api = api; api.loadSource("day", { in: 2, out: 3 }); api.setPanel("speed") }}
        onChange={() => { $edits++ }} /></span>
      <span class="lab-main-state">{() => `${$api ? "hazır" : "bekliyor"} · kaynak ${$api?.source()?.name ?? "yok"} · ${$edits} düzenleme · kesme ${cutAt(s.project(), s.project().tracks[1]!.id, 4)?.at ?? "yok"} sn`}</span>
    </Row>
    <Row title="project, bins / source / speed / color / trim false, badges false, motion false">
      {/* project: the editor makes its own studio. Every pro panel off: it is VideoEditor again. badges={false}: no speed /
          grade / nest badges on the clips. motion={false}: nothing animates, in every part. */}
      <span class="lab-bare"><ProVideoEditor project={make()} effects={false} bins={false} source={false} speed={false} color={false} trim={false}
        badges={false} motion={false} /></span>
    </Row>
  </div>
}
