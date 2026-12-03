import { ImageView, AdjustSlider, type ImageViewApi } from "march/photo"
import { Button } from "march/ui"
import { samplePhoto } from "march/image/samples"
import { exposure } from "march/image/ops/exposure"
import { vibrance } from "march/image/ops/vibrance"
import { vignette } from "march/image/ops/vignette"

// ProductPhoto: a seller panel. Brighten and colour a product photo before putting it in a listing. While you drag a
// slider the view uses a lower-resolution preview, and when you let go it draws the full resolution. A divider shows
// before and after, and "WebP olarak hazırla" (prepare as WebP) produces a small file.
// Use this pattern when edits must stay smooth on big photos and you also need the finished file: the view renders fast
// for the eyes, and its API (toBlob) renders the real output on demand.
const PHOTO = samplePhoto("food", 1000)

export function ProductPhoto() {
  // Reactive state: the two slider values, whether a slider is being dragged, and the result line after exporting.
  let $light = 0.3
  let $color = 20
  let $sliding = false
  let $size = ""
  // The view's API: the `api` prop hands it over after the view is created. Not reactive, we only call it from handlers.
  let view: ImageViewApi | undefined
  // Prepare: toBlob renders the photo with the current edit at 800 px wide and encodes it as WebP (quality 0.82). It
  // returns nothing when the browser cannot make WebP, so we say so ("Bu tarayıcı WebP üretemiyor" = this browser cannot
  // make WebP) instead of failing.
  const prepare = async () => {
    const blob = await view?.toBlob({ type: "image/webp", quality: 0.82, width: 800 })
    $size = blob ? `${Math.round(blob.size / 1024)} KB WebP hazır` : "Bu tarayıcı WebP üretemiyor"
  }
  return <div sx={{ flex: "col", gap: 3 }}>
    {/* The photo. ops: the edit (exposure, vibrance and a fixed light vignette) built from the slider values.
        dragging={$sliding}: while true the view draws a small preview, and on release the full one.
        compare="split": a divider you can drag shows the original on one side and the edit on the other.
        labels: our own names for the two sides ("Önce" = before, "Sonra" = after). api: receives the view's API. */}
    <ImageView src={PHOTO} ops={[exposure($light), vibrance($color), vignette(-15)]} dragging={$sliding}
      compare="split" labels={{ original: "Önce", edited: "Sonra" }} alt="Tabakta yemek" api={(a) => view = a} />
    {/* The wrapper reports when the pointer goes down and up anywhere over the sliders, which is how we know a drag is on.
        A press starts the preview mode; releasing it switches back to full resolution. */}
    <div sx={{ flex: "col", gap: 2 }} on:pointerdown={() => $sliding = true} on:pointerup={() => $sliding = false}>
      {/* Light in EV (stops), a finer scale than the default; vibrance uses the default -100 to 100 scale. */}
      <AdjustSlider label="Işık" bind:value={$light} min={-2} max={2} step={0.05} unit="EV" />
      <AdjustSlider label="Canlılık" bind:value={$color} min={-100} max={100} />
    </div>
    <div sx={{ flex: ["row", "center"], gap: 2 }}>
      <Button on:click={prepare}>WebP olarak hazırla</Button>
      <span sx={{ text: "sm", color: "muted" }}>{$size}</span>
    </div>
  </div>
}
