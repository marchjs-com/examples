import { UnitPicker, CurrencyPicker, UNITS, convert, counterpart, localeSystem, unitOf, type Unit, type CurrencyInfo } from "march/app"
import { Badge } from "march/ui"

// UnitPickerLab: every UnitPicker and CurrencyPicker prop in one place, the full-featured reference example.
// UnitPicker props used: value / setValue (bind:value), dimension, system, systemSwitch, amount, conversions, units,
// onPick, view, search, closeOnPick, placement, size, motion, labels, open, onOpenChange, ariaLabel, class.
// CurrencyPicker props used: value, currencies, recent, amount, onPick, view, search, labels, class.
// Helpers: UNITS, convert, counterpart, localeSystem, unitOf.
// Use it to look up a prop and as the fixture UnitPickerLab.test.tsx checks (the lab-… classes are its hooks).

// Our own units: a cooking set where a "glass" is 200 ml (the built-in cup is the US cup, 236.6 ml).
const KITCHEN: Unit[] = [
  ...UNITS.filter((u) => u.dimension === "volume" && u.system === "metric"),
  { id: "glass", dimension: "volume", system: "metric", symbol: "bardak", name: "Water glass", factor: 0.2 },
]

export function UnitPickerLab() {
  let $unit: string | null = "km"
  let $picked = ""
  let $open = false
  let $cur: string | null = "EUR"
  // the helpers on their own
  const facts = `${convert(1, "mi", "km")} · ${counterpart(unitOf("kg")!)?.id} · ${localeSystem("en-US")}`
  return <div sx={{ flex: "col", gap: 3 }}>
    <div sx={{ flex: ["row", "wrap"], gap: 2 }}>
      <Badge class="lab-facts">{facts}</Badge>
      <Badge class="lab-picked">{() => `picked: ${$picked || "—"} · value: ${$unit}`}</Badge>
    </div>

    {/* .lab-inline: the list itself, lengths only, metric only with no switch, a search box always, our labels. */}
    <UnitPicker class="lab-inline" view="inline" bind:value={$unit} dimension="length" system="metric" systemSwitch={false}
      search labels={{ title: "Distance unit", search: "Find a unit", empty: "No unit" }} onPick={(u: Unit) => { $picked = u.id }} />

    {/* .lab-button: a button over every dimension, both systems with the switch, rows without conversions, the
        amount converted on the button, our open state, placement, size, no motion, an accessible name of our own. */}
    <UnitPicker class="lab-button" bind:value={$unit} system="both" systemSwitch conversions={false} amount={5}
      open={() => $open} onOpenChange={(v: boolean) => { $open = v }} closeOnPick placement="bottom-start" size="sm" motion={false}
      ariaLabel="Unit of the distance" />

    {/* .lab-own: our own units (the 200 ml glass); search off. */}
    <UnitPicker class="lab-own" view="inline" units={KITCHEN} dimension="volume" search={false} />

    {/* .lab-cur: currencies, recent picks off, the amount formatted, onPick with the code, name and symbol. */}
    <CurrencyPicker class="lab-cur" view="inline" value={$cur} setValue={(c: string | null) => { $cur = c }} currencies={["EUR", "TRY", "USD"]}
      recent={0} amount={12.5} search="auto" labels={{ title: "Currency" }} onPick={(c: CurrencyInfo) => { $picked = c.code }} />
  </div>
}
