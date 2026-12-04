import { demoSource } from "march/capture/demo"
import { LevelIndicator } from "march/capture"
import { Slider } from "march/ui"

// Horizon: the level line over a picture. Move the slider (the camera's roll): the line turns, and within the
// tolerance it snaps level and glows.
// demoSource draws a moving scene on a canvas (no camera, no permission): the parts sit on top of it.
function viewfinder(scene: "studio" | "street" = "studio"): HTMLCanvasElement {
  const d = demoSource({ width: 960, height: 540, scene })
  d.canvas.classList.add("vf-picture")
  return d.canvas
}

export function Horizon() {
  let $roll = 8
  return <div sx={{ flex: "col", gap: 2 }}>
    <div style={{ position: "relative", height: "14rem", borderRadius: "1rem", overflow: "hidden" }}>
      {viewfinder("street")}
      <LevelIndicator roll={() => $roll} />
    </div>
    <Slider bind:value={$roll} min={-30} max={30} step={0.5} aria-label="Roll" />
  </div>
}
