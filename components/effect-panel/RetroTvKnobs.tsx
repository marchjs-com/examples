import { EffectPanel, VideoFx } from "march/studio"
import { demoScene } from "march/vfx/demo"
import { vhs } from "march/vfx/filters/vhs"
import { onCleanup } from "march"

// RetroTvKnobs: the knobs on the back of an old VHS player, for a city at dusk.
// A street scene is drawn in code (march/vfx/demo: no footage) and shown through the VHS filter (march/vfx). The panel
// under it is built from the filter's own definition: one slider per number (colour bleed, tracking, noise, scanlines).
// Turn them and the picture changes at once; a dot marks a knob you moved, and a double click puts it back.
// Use this pattern when one effect needs its controls next to a live preview.
export function RetroTvKnobs() {
  // The step being edited: { type: "vhs", params: { bleed, tracking, noise, scanlines } }. vhs() fills the defaults.
  let $tape = vhs({ tracking: 0.5, noise: 0.5 })
  // The scene draws itself on this canvas on the motion clock; stop it when the example goes away.
  const canvas = document.createElement("canvas")
  const scene = demoScene(canvas, { scene: "city", width: 640, height: 360 })
  onCleanup(() => scene.stop())
  return <div sx={{ flex: "col", gap: 3, p: 3 }}>
    {/* filters is a function, so VideoFx redraws whenever the panel writes a new $tape. */}
    <VideoFx source={canvas} filters={() => [$tape]} ratio="16 / 9" />
    {/* kind="video": the definition comes from march/vfx. layout="list" puts one knob per row; description={false}
        hides the filter's own one-line description; the reset button gets a Turkish label. */}
    <EffectPanel kind="video" bind:value={$tape} layout="list" description={false} labels={{ reset: "Fabrika ayarı" }} />
  </div>
}
