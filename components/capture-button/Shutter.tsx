import { CaptureButton } from "march/capture"

// Shutter: the camera's round shutter on its own. A tap "takes a photo" (here: counts it); the button squashes a
// little on every shot. Put it under any viewfinder.
export function Shutter() {
  let $shots = 0
  return <div sx={{ flex: "col", gap: 2, align: "center" }}>
    <div style={{ background: "#111", padding: "1.5rem", borderRadius: "1rem" }}><CaptureButton onCapture={() => { $shots++ }} /></div>
    <span sx={{ text: "sm", color: "muted" }}>{() => `${$shots} photos`}</span>
  </div>
}
