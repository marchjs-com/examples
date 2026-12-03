import { ImageView } from "march/photo"
import { Segmented } from "march/ui"
import { samplePhoto } from "march/image/samples"
import { exposure } from "march/image/ops/exposure"
import { temperature } from "march/image/ops/temperature"
import { saturation } from "march/image/ops/saturation"

// GoldenHour: the same landscape at four times of day. Pick another time and the photo fades smoothly into the new one.
// Each time of day is only a short list of operations (exposure, colour temperature, saturation) applied to ONE photo;
// no second image is loaded.
// Use this pattern when one picture should take several looks: keep the photo fixed and swap the `ops` list.
const PHOTO = samplePhoto("landscape", 900)
// The edit lists, by time of day (Turkish UI text: "sabah" = morning, "öğle" = noon, "akşam" = evening, "gece" = night).
// Morning is a little brighter and cooler, noon is the photo untouched (an empty list), evening is warm and vivid,
// night is dark, blue and washed out.
const HOURS = {
  sabah: [exposure(0.2), temperature(-15), saturation(-10)],
  öğle: [],
  akşam: [temperature(45), saturation(15), exposure(-0.1)],
  gece: [exposure(-1.4), temperature(-50), saturation(-40)],
}

export function GoldenHour() {
  // Reactive state: the chosen time of day. The type is one of the keys of HOURS, so a wrong name cannot compile.
  let $hour: keyof typeof HOURS = "akşam"
  return <div sx={{ flex: "col", gap: 2 }}>
    {/* The photo. ops: the edit list for the chosen hour; the view redraws when it changes. crossfade={500}: each new
        render fades over the previous one for 500 ms instead of cutting. ratio / fit="cover" give a 16:9 crop without
        squashing. alt describes the photo for screen readers ("hills and the sun"). */}
    <ImageView src={PHOTO} ops={HOURS[$hour]} alt="Tepeler ve güneş" crossfade={500} ratio="16 / 9" fit="cover" />
    {/* The time picker: its options are the keys of HOURS, and bind:value writes the choice into $hour. */}
    <Segmented options={Object.keys(HOURS)} bind:value={$hour} aria-label="Günün saati" />
  </div>
}
