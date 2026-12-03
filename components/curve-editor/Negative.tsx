import { CurveEditor, ImageView, identityCurves, type CurvesParams } from "march/photo"
import { Button } from "march/ui"
import { samplePhoto } from "march/image/samples"
import { curves } from "march/image/ops/curves"

// Negative: one curve and one button. When the curve is flipped upside down the photo turns into its negative, and the
// curve glides to its new shape instead of jumping.
// The picture above the editor is drawn through the `curves` op, so what the curve shows is exactly what is applied.
// Use this pattern to show how a curve maps to an effect, or when you want a one-curve editor without channels.
const PHOTO = samplePhoto("city", 720)
// The negative as curve points: input 0 maps to output 1 and input 1 to output 0 (a line going from top left to bottom
// right). The other channels stay straight, so only the master ("rgb") curve changes.
const NEGATIVE: CurvesParams = { ...identityCurves(), rgb: [[0, 1], [1, 0]] }

export function Negative() {
  // Reactive state: the curves. `bind:value` writes the user's dragging into it, and the button can replace it.
  let $c: CurvesParams = identityCurves()
  // Is the master curve currently flipped? Its first point sits at output 1 only for the negative.
  const flipped = () => $c.rgb[0]?.[1] === 1
  return <div sx={{ flex: "col", gap: 3 }}>
    {/* The photo, run through the curves op with the current value. ratio and fit="cover" crop it to a 3:2 frame
        without squashing it; alt describes the picture ("evening city"). */}
    <ImageView src={PHOTO} ops={[curves($c)]} alt="Akşam şehir" ratio="3 / 2" fit="cover" />
    <div sx={{ flex: "col", gap: 2 }}>
      {/* channels={false} removes the channel picker (only the master curve exists here); readout={false} removes the
          "input → output" text under the plot. aria-label names the editor for screen readers. */}
      <CurveEditor bind:value={$c} channels={false} readout={false} aria-label="Negatif eğrisi" />
      {/* The toggle button: assigning a new value from outside makes the curve glide to it. The label says what the next
          press does ("Pozitife dön" = go back to positive, "Negatife çevir" = turn into a negative). */}
      <Button size="sm" on:click={() => $c = flipped() ? identityCurves() : NEGATIVE}>{flipped() ? "Pozitife dön" : "Negatife çevir"}</Button>
    </div>
  </div>
}
