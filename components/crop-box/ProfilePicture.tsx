import { CropBox, ImageView, cropParams, type CropRect } from "march/photo"
import { Button } from "march/ui"
import { rasterFrom, render, exportImage } from "march/image"
import { crop } from "march/image/ops/crop"
import { samplePhoto } from "march/image/samples"

// ProfilePicture: crop a portrait to a circle, then "Kaydet" (save) prepares the chosen circle as a 256 px PNG.
// In a real app the PNG would go to a server; here the result line only shows the size so you can see the pipeline work:
// the crop frame gives a rectangle of shares, cropParams turns it into pixels, the crop op cuts the photo, and
// exportImage encodes the result.
// Use this pattern when the user picks a region and your code then needs the actual pixels of it (an avatar, a thumbnail).
// The source is decoded once, outside the component: a Raster is the pixel data march/image works on.
const PHOTO = rasterFrom(samplePhoto("portrait", 800))

export function ProfilePicture() {
  // Reactive state: the crop frame (0–1 shares) and the text shown after saving.
  let $crop: CropRect = { x: 0.2, y: 0.12, w: 0.6, h: 0.48, angle: 0 }
  let $saved = ""
  // Save: cropParams converts the shares to pixel numbers for this photo (and for the circle, which is the largest
  // circle inside the frame), render runs the crop op on the photo, and exportImage encodes it as a PNG scaled to 256 px.
  const save = async () => {
    const out = render(PHOTO, [crop(cropParams($crop, PHOTO.width, PHOTO.height, "circle"))])
    const blob = await exportImage(out, { type: "image/png", width: 256 })
    $saved = `Kaydedildi: ${out.width}×${out.height} → 256 px, ${Math.round(blob.size / 1024)} KB`
  }
  return <div sx={{ flex: "col", gap: 2, maxWidth: "28rem" }}>
    {/* shape="circle": the frame is drawn round and the aspect is locked to 1. source: the same Raster, which lets the
        frame offer the auto-straighten button (it looks for the horizon in it). controls={["reset"]} keeps only the
        reset button in the bar. onCommit runs once when a drag is finished; it clears the old result because the saved
        text no longer matches the new crop. aria-label names the crop area for screen readers. */}
    <CropBox bind:value={$crop} shape="circle" source={PHOTO} controls={["reset"]} onCommit={() => $saved = ""} aria-label="Profil fotoğrafını kırp">
      {/* The content under the frame; compare="off" disables the hold-to-see-original behaviour while cropping. */}
      <ImageView src={PHOTO} compare="off" alt="Portre" />
    </CropBox>
    <div sx={{ flex: ["row", "center"], gap: 2 }}>
      <Button on:click={save}>Kaydet</Button>
      <span sx={{ text: "sm", color: "muted" }}>{$saved}</span>
    </div>
  </div>
}
