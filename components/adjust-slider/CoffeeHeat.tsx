import { AdjustSlider } from "march/photo"
import { Card } from "march/ui"

// CoffeeHeat: one AdjustSlider that sets how hot a cup of coffee is.
// The track is painted from cold to hot (the "temperature" gradient), 60 °C is the neutral point the fill starts from,
// and a double-click on the slider (or the Delete key, or the small reset button) brings it back to 60. The line under
// the slider changes its mood as the value moves.
// Use this pattern when ONE number has a natural "normal" value: the painted track shows the direction at a glance and
// the reset gives the user a way back without typing.
export function CoffeeHeat() {
  // Reactive state: `bind:value` below writes the slider's position into $heat, and the mood text reads it.
  let $heat = 60
  // A `$` constant is derived state: it is recomputed whenever $heat changes, so the text always matches the slider.
  const $mood = $heat < 40 ? "🧊 Buz gibi, bir daha ısıt" : $heat < 70 ? "☕ Tam içimlik" : "🔥 Dikkat, dil yakar"
  return <Card>
    <div sx={{ flex: "col", gap: 3 }}>
      {/* min / max set the scale (the default is -100 to 100), so 20–95 °C is the real range of a drink. default={60} is
          the neutral point: the fill starts from it and the reset returns to it. unit="°C" is printed after the number
          and spoken by screen readers. gradient="temperature" paints the track from cold blue to warm orange, a
          ready-made preset. bind:value keeps $heat and the thumb in sync both ways. label is the visible name and also
          the accessible name. */}
      <AdjustSlider label="Kahve sıcaklığı" bind:value={$heat} min={20} max={95} default={60} unit="°C" gradient="temperature" />
      <strong>{$mood}</strong>
    </div>
  </Card>
}
