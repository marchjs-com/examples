// ProfilePhoto: the real-life SizeTarget example, the photo step of a sign-up form. The service accepts profile photos
// up to 200 KB and 512 px, so the form shrinks whatever the person picks before it is sent, and only then enables
// "Save". The result is shown as the new avatar.
// Props shown here: target="web-image" (the 200 KB preset), maxWidth / maxHeight (the largest size of the result; never
// upscaled), prefer="quality", download={false} (no Download button: the form keeps the file), compare (the before /
// after slider), onDone (the finished result: its blob, size and whether it fits), onError, labels (own texts).
// How to use it as a reference: copy the onDone handler; `r.blob` is the file to upload, `r.fits` says whether it fits.
import { SizeTarget } from "march/library"
import { Avatar, Button, Card } from "march/ui"
import { paintSticker } from "./sticker.ts"

export function ProfilePhoto() {
  // A photo to start with (painted here; in the app it is the file the person picked).
  let $file: File | null = null
  void paintSticker("AY", 200, 1200, "selfie.png").then((f) => { $file = f })
  // The compressed photo's object URL for the avatar, its size for the hint, and the error text if compression failed.
  let $avatar = ""
  let $size = ""
  let $error = ""
  return <Card sx={{ p: 4, gap: 3, flex: "col" }}>
    <div sx={{ flex: "row", gap: 3 }} style={{ alignItems: "center" }}>
      {/* The avatar shows the result as soon as onDone has it; until then the initials. */}
      <Avatar name="Ayşe Yılmaz" src={$avatar || undefined} size="lg" />
      <div>
        <strong>Profil fotoğrafı</strong>
        <p class="m-muted">{$error || ($size ? `Hazır: ${$size}` : "En çok 200 KB ve 512 px.")}</p>
      </div>
    </div>
    {/* SizeTarget does the work:
          - target="web-image": the 200 KB preset; maxWidth / maxHeight cap the picture at 512 px.
          - prefer="quality": spend more passes to keep the best quality that fits ("speed" stops sooner).
          - download={false}: the form keeps the file, so no Download button; compare keeps the before / after slider.
          - onDone(r): r.blob is the new file, r.bytes its size, r.fits whether it is under the target.
          - labels: own texts for the title and the button. */}
    <SizeTarget file={$file} target="web-image" maxWidth={512} maxHeight={512} prefer="quality" download={false} compare
      labels={{ title: "Profil fotoğrafını küçült", compress: "Küçült" }}
      onDone={(r) => { $avatar = URL.createObjectURL(r.blob); $size = `${Math.round(r.bytes / 1024)} KB`; $error = "" }}
      onError={(e) => { $error = `Küçültülemedi: ${String(e)}` }} />
    {/* Save is enabled only when a result exists. */}
    <Button variant="primary" disabled={!$avatar}>Kaydet</Button>
  </Card>
}
