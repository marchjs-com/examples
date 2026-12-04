import { FocusReticle } from "march/capture"

// ExposureLock: a pro camera screen. A long press locks focus and exposure: the square stays with its AE/AF LOCK tag
// and the sun slider beside it sets the exposure (here it brightens the picture).
// Real-life use: product photography, document capture in dim rooms, video shoots.
export function ExposureLock() {
  let $ev = 0
  return <div style={{ position: "relative", height: "16rem", borderRadius: "1rem", overflow: "hidden", background: "#334" }}>
    <div style={{ position: "absolute", inset: "0", background: "#fc9", opacity: String(0.3 + $ev * 0.15) }} />
    <FocusReticle at={{ x: 0.45, y: 0.5 }} locked exposure={() => $ev} onExposure={(v) => { $ev = v }} lockLabel="LOCKED" />
  </div>
}
