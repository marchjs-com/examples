import { VideoViewer, studio, transport, emptyProject, addTrack, addClip, type GuideMode } from "march/studio"
import { vfxEffects } from "march/studio/vfx"
import "march/vfx/filters/vhs"
import { Button } from "march/ui"
import { appUrl } from "march/base"
import { onCleanup } from "march"

// VideoViewerLab: every VideoViewer prop in one place, so you can see what each one changes and copy the line you need.
// VideoViewer is the program monitor of an editor: it draws a march/studio project at the playhead (through
// march/studio/render) on a letterboxed stage, with guides, a timecode and glass transport controls.
//
// Props shown below: studio, transport, effects, aspect, proxy, onProxyChange, guideMode, onGuideModeChange, scale,
// onScaleChange, controls, timecode, guides, quality, zoom, loop, fullscreen, overlay, idle, background, pool,
// onReady, labels, motion and class.
// Row: a layout helper for this page only; a small caption above each demonstration.
const Row = (props: { title: string; children?: unknown }) => <div sx={{ flex: "col", gap: 1 }}>
  <span sx={{ text: "xs", color: "muted" }}>{props.title}</span>
  {props.children}
</div>

// The site's video in two scenes (the second with a VHS look as a clip effect) and a title on top.
const make = () => {
  let p = emptyProject({ name: "Lab filmi", fps: 30, width: 1280, height: 720 })
  p = addTrack(p, { id: "t", kind: "text" })
  p = addTrack(p, { id: "v", kind: "video" })
  p = addClip(p, { track: "v", start: 0, in: 0, out: 4, sourceDuration: 12, src: appUrl("media/video.webm") })
  p = addClip(p, { track: "v", start: 4, in: 8, out: 12, sourceDuration: 12, src: appUrl("media/video.webm"), effects: [{ id: "vhs" }] })
  return studio(addClip(p, { track: "t", start: 0, in: 0, out: 3, text: "Merhaba", style: { shadow: true } }))
}

export function VideoViewerLab() {
  const s = make()
  const tp = transport({ duration: () => s.duration() })
  // effects: the runner for clip effects (march/vfx on the GPU); dispose it with the page
  const fx = vfxEffects({ quality: 0.5 })
  onCleanup(() => fx.dispose())
  let $guides: GuideMode = "thirds"
  let $proxy = true
  let $scale: "fit" | 1 = "fit"
  let $ready = false
  return <div sx={{ flex: "col", gap: 4 }}>
    <Row title="studio, transport, effects, guideMode, proxy, scale and their events, idle, background, pool, onReady, labels, class">
      {/* guideMode / proxy / scale: the starting state; the buttons change it and the on…Change events report it.
          idle: the controls fade after 4 s without a pointer move while playing. pool: video elements kept.
          labels: own texts (the region's name, the play button). */}
      <span class="lab-main"><VideoViewer studio={s} transport={tp} effects={fx} guideMode={$guides} onGuideModeChange={(m) => { $guides = m }}
        proxy={$proxy} onProxyChange={(v) => { $proxy = v }} scale={$scale} onScaleChange={(v) => { $scale = v }}
        idle={4000} background="#10131f" pool={4} class="my-viewer" onReady={() => { $ready = true }}
        labels={{ region: "Lab monitörü", play: "Başlat", pause: "Beklet" }} /></span>
      <span class="lab-main-state">{() => `${$ready ? "hazır" : "bekliyor"} · kılavuz ${$guides} · vekil ${$proxy ? "açık" : "kapalı"} · ölçek ${$scale}`}</span>
    </Row>
    <Row title="aspect, timecode, guides, quality, zoom, loop, fullscreen off, overlay, motion false">
      {/* aspect "9:16": the 16:9 project letterboxed into a tall stage. Each part of the bar can be switched off.
          overlay: drawn above the picture in the frame's box (tracking boxes, hotspots); it gets the api. */}
      <span class="lab-parts"><VideoViewer studio={make()} aspect="9:16" timecode={false} guides={false} quality={false} zoom={false} loop={false} fullscreen={false}
        motion={false} overlay={(api) => <span class="my-overlay" sx={{ p: 2, text: "xs" }}>{`${api.fps()} fps`}</span>} /></span>
    </Row>
    <Row title="controls: false, or your own bar">
      {/* controls={false}: a bare picture (the keys still work on the focused region). A function draws your own bar
          with the api: step, toggle, seek. */}
      <span class="lab-bare"><VideoViewer studio={make()} controls={false} /></span>
      <span class="lab-own"><VideoViewer studio={make()} controls={(api) => <Button size="sm" class="my-step" on:click={() => api.step(30)}>+1 sn</Button>} /></span>
    </Row>
  </div>
}
