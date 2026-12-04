import { ModeDial } from "march/capture"

// PickAMode: the camera's mode row. Tap a label, swipe the row or use the arrow keys: the active mode slides to the
// middle and its dot sits under it.
export function PickAMode() {
  let $mode = "photo"
  return <div sx={{ flex: "col", gap: 2 }}>
    <div style={{ background: "#111", color: "#fff", padding: "1rem 0", borderRadius: "1rem" }}>
      <ModeDial value={() => $mode} onChange={(m) => { $mode = m }}
        options={[{ value: "video", label: "Video" }, { value: "photo", label: "Photo" }, { value: "portrait", label: "Portrait" }]} />
    </div>
    <span sx={{ text: "sm", color: "muted" }}>{() => `mode: ${$mode}`}</span>
  </div>
}
