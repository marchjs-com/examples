import { UnitPicker } from "march/app"

// A run's distance in the unit you think in: the creative, minimal use of UnitPicker.
// dimension="length" offers only lengths. The button shows the unit's symbol in a tile and, with `amount`, the
// distance converted to the other system ("10 km ≈ 6.21 mi"). Each row in the list says the same for one unit. The
// symbol rolls up to the new one when you pick (on the motion engine; reduced motion keeps it still).
// The value is the unit's id ("km", "mi", "m"); bind:value keeps it in our signal.

export function RunDistance() {
  let $unit: string | null = "km"
  return <div sx={{ flex: "col", gap: 2 }}>
    <strong>Kordon koşusu: 10</strong>
    <UnitPicker bind:value={$unit} dimension="length" amount={10} />
  </div>
}
