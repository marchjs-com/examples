import { ImageHistogram, ImageView, AdjustSlider } from "march/photo"
import { Badge } from "march/ui"
import { rasterFrom, render } from "march/image"
import { samplePhoto } from "march/image/samples"
import { exposure } from "march/image/ops/exposure"

// ExposureCheck: an exposure check. While you brighten and darken the photo, the histogram follows live. When the
// highlights blow out, the triangle on the right lights up; press it and the clipping indicator turns on (here two badges
// show the state, a real editor would paint the clipped pixels on the photo).
// Use this pattern next to any edit that changes brightness: the histogram tells the truth that your eyes on a screen cannot.
const PHOTO = samplePhoto("portrait", 700)
// A small copy of the photo (long side 320 px) for the histogram: counting the tones of a small picture is much faster
// than counting the full one and gives practically the same curve.
const SMALL = rasterFrom(PHOTO, { maxSide: 320 })

export function ExposureCheck() {
  // Reactive state: the exposure in EV, and whether the shadow / highlight clipping indicators are on.
  let $ev = 0
  let $shadows = false
  let $highlights = false
  // A `$` constant is derived state: the small photo run through the exposure op, redone whenever $ev changes.
  const $preview = render(SMALL, [exposure($ev)])
  return <div sx={{ flex: "col", gap: 2 }}>
    {/* The big photo through the same exposure op. ratio / fit="cover" give a 4:5 crop without squashing. */}
    <ImageView src={PHOTO} ops={[exposure($ev)]} alt="Pencere önünde portre" ratio="4 / 5" fit="cover" />
    {/* The histogram of the edited small photo. clip tells it which indicators are ON (the pressed state of the two
        triangles); onClip is called with the side ("low" = shadows, "high" = highlights) and whether it is now on, and we
        store it. */}
    <ImageHistogram source={$preview} clip={{ low: $shadows, high: $highlights }}
      onClip={(side, on) => { if (side === "low") $shadows = on; else $highlights = on }} />
    {/* The slider that drives it all: a range of -3 to 3 EV in 0.05 steps. */}
    <AdjustSlider label="Pozlama" bind:value={$ev} min={-3} max={3} step={0.05} unit="EV" />
    {/* The state of the two indicators ("gölge" = shadow, "parlak" = highlight, "açık" = on, "kapalı" = off). */}
    <div sx={{ flex: ["row", "wrap"], gap: 1 }}>
      <Badge color={$shadows ? "info" : "neutral"}>gölge göstergesi: {$shadows ? "açık" : "kapalı"}</Badge>
      <Badge color={$highlights ? "danger" : "neutral"}>parlak göstergesi: {$highlights ? "açık" : "kapalı"}</Badge>
    </div>
  </div>
}
