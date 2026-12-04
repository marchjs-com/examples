import { UnitPicker, CurrencyPicker, convert, unitOf } from "march/app"
import { NumberInput, Card } from "march/ui"

// A recipe card of a cooking app: the real-life use of UnitPicker and CurrencyPicker.
// - The flour's unit: dimension={["mass", "volume"]} offers grams, cups, spoons…; system="auto" shows only the units
//   of the visitor's own system (imperial in the United States, metric elsewhere), and the switch over the list lets
//   them see the other one. convert() turns the amount into grams for the shopping list (exact factors).
// - The oven: temperature units (°C, °F, K), here as an inline list (view="inline") with the conversions per row.
// - The price: CurrencyPicker, the same picker for currencies. Names and symbols come from Intl in the page's language
//   (no table ships), the last picks sit on top (recent), and `amount` is shown formatted in the picked currency.

export function RecipeCard() {
  let $flour = 250
  let $flourUnit: string | null = "g"
  let $oven: string | null = "degC"
  let $currency: string | null = "TRY"
  // grams for the shopping list: mass converts directly; a volume needs a density, so we only show mass here
  const grams = () => (unitOf($flourUnit)?.dimension === "mass" ? Math.round(convert($flour, $flourUnit!, "g")) : null)
  return <Card>
    <div sx={{ flex: "col", gap: 3 }}>
      <strong>Zeytinyağlı kurabiye</strong>
      <div sx={{ flex: ["row", "wrap"], gap: 2 }}>
        <NumberInput value={$flour} setValue={(n: number | null) => { $flour = n ?? 0 }} ariaLabel="Un miktarı" min={0} />
        <UnitPicker bind:value={$flourUnit} dimension={["mass", "volume"]} system="auto" amount={() => $flour} />
      </div>
      <span sx={{ color: "muted" }}>{() => (grams() != null ? `Alışveriş listesi: ${grams()} g un` : "Hacim birimi: tartmadan ölçün")}</span>
      <UnitPicker bind:value={$oven} dimension="temperature" view="inline" amount={180} />
      <div sx={{ flex: ["row", "wrap"], gap: 2 }}>
        <span>Malzeme tutarı:</span>
        <CurrencyPicker bind:value={$currency} currencies={["TRY", "EUR", "USD", "GBP"]} amount={86.5} recent={2} />
      </div>
    </div>
  </Card>
}
