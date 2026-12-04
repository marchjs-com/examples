import { ModeDial } from "march/capture"

// ModeDialLab: every ModeDial prop in one place, so you can see what each one changes and copy the line you need.
// ModeDial has no other component inside.
//
// Props shown below: value, options, onChange, label, dot, motion and class.
export function ModeDialLab() {
  let $mode = "b"
  return <div sx={{ flex: "col", gap: 3 }}>
    <div class="lab-main" style={{ background: "#111", color: "#fff", padding: ".75rem 0" }}>
      <ModeDial value={() => $mode} onChange={(m) => { $mode = m }} label="Lab modes" dot={false} motion={false} class="lab-dial"
        options={[{ value: "a", label: "Alpha" }, { value: "b", label: "Beta" }, { value: "c", label: "Gamma" }]} />
    </div>
    <span class="lab-state" sx={{ text: "sm", color: "muted" }}>{() => `mode: ${$mode}`}</span>
  </div>
}
