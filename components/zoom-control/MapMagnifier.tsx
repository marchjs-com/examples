import { ZoomControl, pinchZoom } from "march/capture"

// MapMagnifier: a site plan you can zoom with pills, the fine dial, the keyboard or two fingers (pinchZoom adds the
// pinch gesture to any element). Levels are 1, 2 and 4, up to 8.
// Real-life use: floor plans, product close-ups, document viewers on phones.
export function MapMagnifier() {
  let $zoom = 1
  return <div style={{ position: "relative", height: "16rem", borderRadius: "1rem", overflow: "hidden", background: "#e8eef5" }}
    ref={(el: HTMLElement) => pinchZoom(el, { get: () => $zoom, set: (z) => { $zoom = z }, min: 1, max: 8 })}>
    <div style={{ position: "absolute", inset: "0", transform: `scale(${$zoom})`, background: "repeating-linear-gradient(90deg, #c5d3e2 0 2px, transparent 2px 40px), repeating-linear-gradient(0deg, #c5d3e2 0 2px, transparent 2px 40px)" }} />
    <div style={{ position: "absolute", insetInline: "0", insetBlockEnd: "1rem", display: "flex", justifyContent: "center" }}>
      <ZoomControl value={() => $zoom} onChange={(z) => { $zoom = z }} levels={[1, 2, 4]} max={8} label="Plan zoom" />
    </div>
  </div>
}
