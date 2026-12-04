import { ZoomControl } from "march/capture"

// ZoomControlLab: every ZoomControl prop in one place, so you can see what each one changes and copy the line you need.
// ZoomControl has no other component inside.
//
// Props shown below: value, onChange, levels, min, max, dial, format, label, motion and class.
export function ZoomControlLab() {
  let $zoom = 2
  return <div sx={{ flex: "col", gap: 3 }}>
    <div class="lab-main" style={{ background: "#111", color: "#fff", padding: "1rem" }}>
      <ZoomControl value={() => $zoom} onChange={(z) => { $zoom = z }} levels={[1, 2, 5]} min={1} max={5} dial={false}
        format={(v) => `x${v}`} label="Lab zoom" motion={false} class="lab-zoom" />
    </div>
    <span class="lab-state" sx={{ text: "sm", color: "muted" }}>{() => `zoom ${$zoom}`}</span>
  </div>
}
