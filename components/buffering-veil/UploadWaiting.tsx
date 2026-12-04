import { BufferingVeil } from "march/video"
import { Toggle } from "march/ui"

// UploadWaiting: the veil without a player, over any box: `active` says when (here a switch; in an app: "the upload
// is processing", "the camera is starting"). variant="ring" draws a ring instead of the blobs; delay={0} shows it at once.
// Use this pattern for a short wait over a picture or a video area.
export function UploadWaiting() {
  let $busy = true
  return <div sx={{ flex: "col", gap: 2 }}>
    <div style={{ position: "relative", height: "14rem", borderRadius: "1rem", overflow: "hidden", background: "center / cover url(/media/cover-4.jpg)" }}>
      {/* label: what screen readers hear (the veil is a status) */}
      <BufferingVeil active={() => $busy} variant="ring" delay={0} label="Video işleniyor" />
    </div>
    <Toggle bind:value={$busy} label="İşleniyor" />
  </div>
}
