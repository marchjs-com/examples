import { VideoFx } from "march/studio"
import { Segmented } from "march/ui"
import { demoScene } from "march/vfx/demo"
import { onCleanup } from "march"
import { silentFilm } from "march/vfx/filters/silent-film"
import { film8mm } from "march/vfx/filters/film-8mm"
import { vhs } from "march/vfx/filters/vhs"
import { crt } from "march/vfx/filters/crt"
import { pixel } from "march/vfx/filters/pixel"
import type { VideoFilter } from "march/vfx"

// TimeMachineTv: travel through the decades on one television.
// A sunrise over a lake is drawn in code (march/vfx/demo: no footage). Pick a decade and VideoFx redraws it on the GPU
// as a silent film, a home movie, a VHS tape, a CRT set or 8-bit pixel art. Drag the handle in the middle to compare
// with the clean picture. Some old looks flicker: VideoFx's photosensitivity guard keeps them below three flashes a
// second, and reduced motion softens them further.
// Use this pattern for a look picker: one source, a few ready filter chains, a before / after handle.
const ERAS: Record<string, () => VideoFilter[]> = {
  "1920": () => [silentFilm()],
  "1970": () => [film8mm()],
  "1990": () => [vhs({ tracking: 0.4 })],
  "2000": () => [crt({ curvature: 0.5 })],
  "8-bit": () => [pixel({ size: 6, colors: 5 })],
}

export function TimeMachineTv() {
  let $era = "1990"
  // The chain is made once per choice (not on every frame): onChange below swaps it.
  let $chain = ERAS[$era]!()
  const canvas = document.createElement("canvas")
  const scene = demoScene(canvas, { scene: "nature", width: 640, height: 360 })
  onCleanup(() => scene.stop())
  return <div sx={{ flex: "col", gap: 3, p: 3 }}>
    {/* Segmented is March's compact single choice: the decade buttons. */}
    <Segmented bind:value={$era} options={Object.keys(ERAS)} aria-label="Yıllar" onChange={(e: string | null) => { if (e) $chain = ERAS[e]!() }} />
    {/* filters={$chain}: a signal, so a new decade swaps the chain live; compare shows the before / after handle,
        split puts it at 35 % and labels names the two sides. */}
    <VideoFx source={canvas} filters={$chain} compare split={35} ratio="16 / 9" labels={{ before: "Bugün", after: "Geçmiş" }} />
  </div>
}
