// KitchenConverter: a recipe site's "kitchen units" helper. An old family recipe says "2 cups of flour, bake at 350 °F";
// the reader picks the kind of measure (volume, mass or oven temperature) and converts to the units in their kitchen.
//
// What it shows:
// - `dimensions` limits the dimension picker to the three a kitchen needs (the default offers all seven).
// - `bind:dimension`, `bind:from`, `bind:to` and `bind:value`: our page owns the state, so the quick buttons above the
//   converter ("2 su bardağı", "350 °F") can fill it in, and the line under it can repeat the last conversion.
// - `onConvert({ value, from, to, result })`: called with every new conversion; we keep the last one in a signal.
// - `system="both"` (the default) shows metric and imperial units side by side in the pickers.
// - `precision={4}`: four significant digits ("473.2 ml") read well in a kitchen.
// - `labels.result(amount, from, result, to)`: the spoken result screen readers hear, in Turkish word order.
// - Keyboard: the pickers search by symbol or name, the swap button and the table rows are plain buttons.
// When to use it: recipe pages, baking blogs, a shopping list app, anywhere an old recipe meets a modern kitchen.
import { UnitConverter, type Conversion } from "march/calc"
import type { UnitDimension } from "march/app"
import { Card, Button } from "march/ui"

// One quick button: a label and the conversion it fills in.
function Quick(props: { label: string; onPick: () => void }) {
  return <Button size="sm" variant="ghost" on:click={props.onPick}>{props.label}</Button>
}

export function KitchenConverter() {
  let $dimension: UnitDimension = "volume"
  let $from = "cup"
  let $to = "ml"
  let $value = 2
  let $last = ""
  // Fill the converter: the units first, the dimension last (a new dimension would otherwise pick its own pair).
  const pick = (dimension: UnitDimension, from: string, to: string, value: number) => {
    $from = from; $to = to; $value = value; $dimension = dimension
  }
  return <div style={{ maxWidth: "40rem" }}>
    <Card title="Mutfak birimleri" subtitle="Babaannemin tarif defterinden">
      <div sx={{ flex: "col", gap: 3 }}>
        <div sx={{ flex: ["row", "wrap"], gap: 2 }}>
          <Quick label="2 su bardağı un" onPick={() => pick("volume", "cup", "ml", 2)} />
          <Quick label="1 pound tereyağı" onPick={() => pick("mass", "lb", "g", 1)} />
          <Quick label="Fırın 350 °F" onPick={() => pick("temperature", "degF", "degC", 350)} />
        </div>
        <UnitConverter dimensions={["volume", "mass", "temperature"]}
          bind:dimension={$dimension} bind:from={$from} bind:to={$to} bind:value={$value} precision={4}
          onConvert={(c: Conversion) => { $last = `${c.value} ${c.from} → ${Number(c.result.toPrecision(4))} ${c.to}` }}
          labels={{ amount: "Miktar", from: "Tarifteki birim", to: "Benim birimim", swap: "Birimleri değiştir", dimension: "Ölçü türü",
            table: "Diğer birimlerde", result: (a: string, from: string, r: string, to: string) => `${a} ${from}, ${r} ${to} eder` }} />
        <p sx={{ text: "sm", color: "muted" }} role="status">{() => `Son dönüşüm: ${$last}`}</p>
      </div>
    </Card>
  </div>
}
