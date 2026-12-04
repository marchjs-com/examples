import { demoSource } from "march/capture/demo"
import { ZoomControl } from "march/capture"

// ZoomPills: the zoom pills under a viewfinder. A tap jumps to a level with a little pop; press and drag a pill for a
// fine dial. The picture scales with the value.
// demoSource draws a moving scene on a canvas (no camera, no permission): the parts sit on top of it.
function viewfinder(scene: "studio" | "street" = "studio"): HTMLCanvasElement {
  const d = demoSource({ width: 960, height: 540, scene })
  d.canvas.classList.add("vf-picture")
  return d.canvas
}

export function ZoomPills() {
  let $zoom = 1
  return <div style={{ position: "relative", height: "16rem", borderRadius: "1rem", overflow: "hidden" }}>
    <div style={{ position: "absolute", inset: "0", transform: `scale(${Math.max(1, $zoom)})` }}>{viewfinder("street")}</div>
    <div style={{ position: "absolute", insetInline: "0", insetBlockEnd: "1rem", display: "flex", justifyContent: "center", color: "#fff" }}>
      <ZoomControl value={() => $zoom} onChange={(z) => { $zoom = z }} />
    </div>
  </div>
}
