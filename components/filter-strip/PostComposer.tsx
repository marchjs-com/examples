import { FilterStrip, ImageView, type Look } from "march/photo"
import { Button, Textarea } from "march/ui"
import { rasterFrom, encodePreset } from "march/image"
import { look } from "march/image/looks"
import { samplePhoto } from "march/image/samples"

// PostComposer: compose a post. Pick a filter for a food photo, set its strength, write a caption; "Paylaş" (share)
// attaches the edit to the post as a short code (encodePreset). The photo itself is never changed: only the list of
// operations is stored, which is tiny and can be applied again later.
// Use this pattern when you want a filter chooser with a strength slider and need to save the choice, not the pixels.
// The photo is decoded once into a Raster (the pixel data march/image works on), outside the component.
const PHOTO = rasterFrom(samplePhoto("food", 900))

export function PostComposer() {
  // Reactive state: the picked look's id (null = no filter), its strength in percent, the look under the pointer,
  // the caption text, and the result line shown after sharing.
  let $look: string | null = null
  let $amount = 80
  let $hover: Look | null = null
  let $caption = ""
  let $posted = ""
  // The operations to show and to save. While a thumbnail is hovered, that look is shown in full (strength 1) as a
  // preview; otherwise the picked look is shown at the slider's strength (percent divided by 100).
  const ops = () => look($hover?.id ?? $look ?? "", $hover ? 1 : $amount / 100)
  return <div sx={{ flex: "col", gap: 3, maxWidth: "34rem" }}>
    {/* The preview: the photo through the current operations. ratio / fit="cover" give a square crop. */}
    <ImageView src={PHOTO} ops={ops()} ratio="1 / 1" fit="cover" alt="Tabakta yemek" />
    {/* The strip: bind:value is the pick, bind:strength the slider under the thumbnails, onPreview the hover preview. */}
    <FilterStrip source={PHOTO} bind:value={$look} bind:strength={$amount} onPreview={(l) => $hover = l} />
    {/* The caption field ("Bir açıklama yaz…" = "Write a caption…"); aria-label gives it an accessible name. */}
    <Textarea bind:value={$caption} placeholder="Bir açıklama yaz…" rows={2} aria-label="Açıklama" />
    <div sx={{ flex: ["row", "center"], gap: 2 }}>
      {/* Share: encodePreset turns the operation list into a short text code, which is what you would send to a server
          with the post. "filtresiz" means "without a filter". */}
      <Button on:click={() => $posted = `Paylaşıldı · ${$look ?? "filtresiz"} · ${encodePreset(ops())}`}>Paylaş</Button>
      <span sx={{ text: "sm", color: "muted" }}>{$posted}</span>
    </div>
  </div>
}
