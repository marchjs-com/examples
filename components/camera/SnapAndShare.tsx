import { Camera } from "march/capture"

// SnapAndShare: the smallest useful camera. It starts only when the person presses "Open camera" (the browser asks
// for permission then, never before). When the page is not allowed to use a camera, or there is none, the camera
// shows the reason and a "Use demo" button, so it never ends on a raw browser error.
// Use this pattern for a profile photo, a receipt, a quick snapshot to send.
export function SnapAndShare() {
  let $last = "No photo yet"
  // onPhoto gets the picture as a Blob (JPEG by default) and a meta object: size, filter, zoom, mirror, time.
  // aspect="1:1" crops the viewfinder and the photo to a square, the shape of an avatar.
  return <div sx={{ flex: "col", gap: 2 }}>
    <div style={{ height: "26rem" }}>
      <Camera aspect="1:1" modes={["photo"]} onPhoto={(blob, meta) => { $last = `${meta.width}×${meta.height}, ${Math.round(blob.size / 1024)} KB` }} />
    </div>
    <span sx={{ text: "sm", color: "muted" }}>{() => $last}</span>
  </div>
}
