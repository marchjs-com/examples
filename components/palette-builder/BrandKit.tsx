// BrandKit: a real-life PaletteBuilder. A brand kit: the main color in nine tones named 50 to 800.
//
// What it shows and why: a designer wants to see the contrast between the tones, a developer wants the CSS or the
// March theme tokens to copy. One control gives both: `mode="shades"` makes a light-to-dark ramp of one color,
// `contrast="palette"` rates every tone against every other, and the export panel writes the names we give it.
import { Card, Badge } from "march/ui"
import { PaletteBuilder } from "march/entry"

// The nine tone names, in order from the lightest swatch to the darkest. They become the export names.
const steps = ["50", "100", "200", "300", "400", "500", "600", "700", "800"]

export function BrandKit() {
  // The palette the builder reports ("#rrggbb" strings); the badge counts them.
  let $tones: string[] = []
  return <Card>
    <div sx={{ flex: "col", gap: 3 }}>
      <div sx={{ flex: ["row", "center"], gap: 2 }}>
        <span sx={{ text: ["lg", "bold"] }}>HADİ turuncusu</span>
        <Badge tone="info">{$tones.length} ton</Badge>
      </div>
      {/* - bind:value: two-way link to the list of tones.
          - base / mode="shades" / count={9}: one color, nine lightness steps. modes={false} hides the harmony switcher
            and shuffle={false} hides the Shuffle button, because a brand ramp should not be randomised.
          - editor="input": clicking a swatch opens a text field for the color code (instead of a picker).
          - contrast="palette": the contrast table compares every tone with every other tone.
          - prefix / names / formats: exported variables read "--brand-50" ...; only the CSS and token tabs are offered.
          - aria-label: the accessible name of the control. */}
      <PaletteBuilder bind:value={$tones} base="#f2801f" mode="shades" count={9} modes={false} shuffle={false} editor="input"
        contrast="palette" prefix="brand" names={steps} formats={["css", "tokens"]} aria-label="Marka tonları" />
    </div>
  </Card>
}
