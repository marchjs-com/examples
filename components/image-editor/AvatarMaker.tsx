import { ImageEditor } from "march/photo"
import { Avatar } from "march/ui"
import { samplePhotoUrl } from "march/image/samples"

// AvatarMaker: put a face in a circle, pick a look, press "Avatarım bu" (this is my avatar) and the round PNG shows up
// in the profile at once.
// The editor has only two steps (crop and filter) and no size estimate, so it stays short enough for a profile screen.
// Use this pattern when the editor's result (a Blob) should replace something on the page right away.
export function AvatarMaker() {
  // Reactive state: the object URL of the finished avatar ("" until one is made).
  let $avatar = ""
  return <div sx={{ flex: "col", gap: 3, w: "sm" }}>
    <div sx={{ flex: ["row", "center"], gap: 2 }}>
      {/* The profile preview: shows the new picture once it exists, otherwise the initials of the name
          (src is undefined while $avatar is empty). size="xl" is the largest avatar. */}
      <Avatar name="Ece Yıldız" src={$avatar || undefined} size="xl" />
      <span sx={{ text: "sm", color: "muted" }}>{$avatar ? "Yeni avatarın hazır" : "Henüz avatar yok"}</span>
    </div>
    {/* The editor, one line per prop:
        - src: the photo to edit (a URL here). shape="circle": the crop frame is round and the exported PNG is round too.
        - tools: only the crop and filter steps are offered (no "adjust" step). size={false}: no file-size estimate.
        - labels: your own text for the Done button ("Avatarım bu"). alt describes the photo for screen readers.
        - onDone receives the finished image as a Blob. We turn it into an object URL for the Avatar, and release the
          previous URL first so the browser can free that memory. */}
    <ImageEditor
      src={samplePhotoUrl("portrait", 800)}
      shape="circle"
      tools={["crop", "filter"]}
      size={false}
      labels={{ done: "Avatarım bu" }}
      alt="Portre"
      onDone={(blob: Blob) => { if ($avatar) URL.revokeObjectURL($avatar); $avatar = URL.createObjectURL(blob) }} />
  </div>
}
