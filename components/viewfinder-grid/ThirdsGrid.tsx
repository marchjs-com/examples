import { demoSource } from "march/capture/demo"
import { ViewfinderGrid } from "march/capture"

// ThirdsGrid: the rule-of-thirds lines over a picture. Thin SVG lines that stay one pixel at any size; they never
// take a click, so taps reach the picture under them.
// demoSource draws a moving scene on a canvas (no camera, no permission): the parts sit on top of it.
function viewfinder(scene: "studio" | "street" = "studio"): HTMLCanvasElement {
  const d = demoSource({ width: 960, height: 540, scene })
  d.canvas.classList.add("vf-picture")
  return d.canvas
}

export function ThirdsGrid() {
  return <div style={{ position: "relative", height: "14rem", borderRadius: "1rem", overflow: "hidden" }}>
    {viewfinder("street")}
    <ViewfinderGrid kind="thirds" />
  </div>
}
