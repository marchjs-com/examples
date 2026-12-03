import { VideoFx } from "march/studio"
import { demoScene } from "march/vfx/demo"
import { onCleanup } from "march"
import { appUrl } from "march/base"
import { vhs } from "march/vfx/filters/vhs"
import { comic } from "march/vfx/filters/comic"
import { strobe } from "march/vfx/filters/strobe"

// VideoFxLab: every VideoFx prop in one place, so you can see what each one changes and copy the line you need.
// VideoFx shows a video, a camera or any frame source with a live filter chain drawn on the GPU (march/vfx, WebGL 2).
// The chain is plain JSON ([{ type, params, on?, mix? }]), so an EffectChain can edit it. The photosensitivity guard
// watches the output and softens flashing filters (WCAG 2.3.1); reduced motion softens them too.
//
// Props shown below: src, source, filters, inputs, compare, split, guard, controls, stats, autoplay, loop, muted,
// poster, fit, ratio, quality, time, capture, onReady, onStats, onFlash, onError, labels, motion and class.
// Row: a layout helper for this page only; a small caption above each demonstration.
const Row = (props: { title: string; children?: unknown }) => <div sx={{ flex: "col", gap: 1 }}>
  <span sx={{ text: "xs", color: "muted" }}>{props.title}</span>
  {props.children}
</div>

export function VideoFxLab() {
  // What the callbacks report: the renderer is ready, measurements twice a second, the flash risk.
  let $ready = false
  let $fps = 0
  let $flash = "sakin"
  // A demo scene drawn in code is the source of the rows below (a canvas works like a video).
  const canvas = document.createElement("canvas")
  const scene = demoScene(canvas, { scene: "portrait", width: 480, height: 270 })
  onCleanup(() => scene.stop())
  return <div sx={{ flex: "col", gap: 4 }}>
    <Row title="src, filters, compare, split, controls, autoplay / loop / muted, poster, fit, labels">
      {/* src: a video file (the site's own synthesized clip; appUrl resolves it beside the page). VideoFx makes its
          own muted, looping <video> and a play button (controls); autoplay={false} waits for that button and poster
          shows until then. compare adds the before / after handle at split %. fit="cover" fills the box. labels:
          every text (here Turkish). */}
      <span class="lab-file"><VideoFx src={appUrl("media/video.webm")} filters={[vhs()]}
        compare split={40} controls autoplay={false} loop muted poster={appUrl("media/cover-2.jpg")} fit="cover"
        labels={{ before: "Önce", after: "Sonra", play: "Oynat", pause: "Duraklat", label: "VHS görünümlü video" }} /></span>
    </Row>
    <Row title="source (canvas), filters, ratio, quality, stats, onReady, onStats, class">
      {/* source: any frame source (a canvas here; a VideoPlayer's video, a camera MediaStream, an image).
          quality: the render scale (0.25–1, "auto" adapts to the device). stats: a small fps badge.
          onReady gets the renderer handle (fx.sample, fx.stats, fx.draw); onStats reports about twice a second. */}
      <span class="lab-canvas"><VideoFx source={canvas} filters={[comic()]} ratio="16 / 9" quality={0.5} stats class="my-fx"
        onReady={() => { $ready = true }} onStats={(s: { fps: number }) => { $fps = Math.round(s.fps) }} /></span>
      <span class="lab-canvas-state">{() => `${$ready ? "hazır" : "bekliyor"} · ${$fps} fps`}</span>
    </Row>
    <Row title="guard, onFlash, motion, time, capture, inputs, onError">
      {/* A strobe flashes ten times a second. guard (on by default) samples the output, warns and softens it; onFlash
          reports the risk. motion={false}: the warning appears without sliding. time: the effect clock (here the
          demo clock). capture: keep the canvas drawable into a recording. inputs: named extra sources for filters
          (none needed here). onError: a filter whose shader failed to compile. */}
      <span class="lab-guard"><VideoFx source={canvas} filters={[strobe({ rate: 10 })]} ratio="16 / 9" guard motion={false} capture inputs={{}}
        time={() => performance.now() / 1000} onFlash={(r: { risky: boolean }) => { $flash = r.risky ? "riskli: yumuşatıldı" : "sakin" }}
        onError={(type: string) => console.warn("shader error in", type)} labels={{ flash: "Hızlı yanıp sönme: güvenlik için yumuşatıldı." }} /></span>
      <span class="lab-guard-state">{() => `yanıp sönme: ${$flash}`}</span>
    </Row>
  </div>
}
