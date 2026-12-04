// RecipeScaler: a creative, simple CalcInput. A recipe that rescales itself for however many people come to dinner.
//
// What it shows and why: the number of guests is not always one number. A person may know "my 3 friends and their 2
// kids x 2 portions" and type "=3+2*2" (or just "3+2*2"). CalcInput evaluates the arithmetic while you type, shows the
// result in a small pill ("= 7 kişi") and keeps it when you press Enter or leave the field. The recipe below then
// rescales every amount from that value, so there is no separate calculator to open.
import { Field, Card, ListRow } from "march/ui"
import { CalcInput } from "march/entry"

// The recipe is written for 4 people. `per` is the amount for that base, `unit` is how it is written.
const BASE = 4
const INGREDIENTS = [
  { name: "Un", per: 250, unit: "g" },
  { name: "Süt", per: 300, unit: "ml" },
  { name: "Yumurta", per: 2, unit: "adet" },
  { name: "Tereyağı", per: 40, unit: "g" },
  { name: "Esmer şeker", per: 30, unit: "g" },
]

export function RecipeScaler() {
  // The number of people. It starts at 4 and becomes null when the field is emptied.
  let $people: number | null = 4
  // The amount for the current number of people, rounded to one decimal and written the Turkish way ("1,5").
  const amount = (per: number) => (Math.round(per * (($people ?? 0) / BASE) * 10) / 10).toLocaleString("tr-TR")
  return <Card title="Krep tarifi" subtitle="Kaç kişi gelirse tarif ona göre büyür">
    <div sx={{ flex: "col", gap: 3 }}>
      {/* The CalcInput, prop by prop:
          - bind:value: two-way link to the number of people (a number or null, never NaN).
          - min / max: the committed result is clamped to 1 to 60, so "=0" or "=500" still gives a sensible number.
          - decimals={0}: the value is rounded to a whole number, because half a person is not a guest.
          - suffix: a small "kişi" label at the end of the field.
          - locale="tr": numbers are read and written the Turkish way (12,5), whatever the machine's language is.
          - preview: our own pill content, a function of the result and the typed text; the result is null while the
            expression is unfinished (for example "3+"), and we show an ellipsis then. */}
      <Field label="Kaç kişilik?" help="3+2*2 gibi bir işlem yazabilirsin, Enter'a bas">
        <CalcInput bind:value={$people} min={1} max={60} decimals={0} suffix="kişi" locale="tr"
          preview={(r: number | null) => (r === null ? "…" : `= ${r} kişi`)} />
      </Field>
      {/* The rescaled ingredients: one row per ingredient, the amount on the right. */}
      <div sx={{ flex: "col", gap: 1 }}>
        {() => INGREDIENTS.map((i) => <ListRow title={i.name} trail={`${amount(i.per)} ${i.unit}`} />)}
      </div>
    </div>
  </Card>
}
