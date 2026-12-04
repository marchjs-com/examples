import { demoSource } from "march/capture/demo"
import { FocusReticle, tapPoint } from "march/capture"

// TapToFocus: tap the picture and the focus square lands there, settles and fades. tapPoint() turns the click into a
// 0–1 point of the box (mirrored when the preview is).
// demoSource draws a moving scene on a canvas (no camera, no permission): the parts sit on top of it.
function viewfinder(scene: "studio" | "street" = "studio"): HTMLCanvasElement {
  const d = demoSource({ width: 960, height: 540, scene })
  d.canvas.classList.add("vf-picture")
  return d.canvas
}

export function TapToFocus() {
  let $at: { x: number; y: number } | null = null
  return <div style={{ position: "relative", height: "16rem", borderRadius: "1rem", overflow: "hidden" }}
    onClick={(e: MouseEvent) => { $at = tapPoint(e, e.currentTarget as HTMLElement) }}>
    {viewfinder()}
    <FocusReticle at={() => $at} />
  </div>
}
