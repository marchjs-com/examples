// UnitConverterLab: the full-featured UnitConverter example; it uses every prop at least once.
//
// Props shown here: value + setValue (through bind:value), dimension + setDimension (bind:dimension), from + setFrom
// (bind:from), to + setTo (bind:to), dimensions, system, units, precision, table, onConvert, labels (amount, from, to,
// swap, dimension, table, result), motion and class.
// Use it as a reference when you need one specific option: find the prop below, copy the line.
// UnitConverterLab.test.tsx (next to this file) checks this example; it runs in MarchIDE's Tests tab when you save.
import { UnitConverter, type Conversion } from "march/calc"
import { UNITS, type Unit, type UnitDimension } from "march/app"
import { Segmented, Toggle, Slider, Button } from "march/ui"

// `units`: the built-in list plus one of our own, the "karış" (a hand span, about 22.86 cm). A unit without `system`
// shows in both the metric and the imperial lists.
const OWN: Unit[] = [...UNITS, { id: "span", dimension: "length", symbol: "karış", name: "Karış", factor: 0.2286 }]

type System = "both" | "auto" | "metric" | "imperial"

export function UnitConverterLab() {
  // The converter's state, bound both ways.
  let $value = 5
  let $dimension: UnitDimension = "length"
  let $from = "mi"
  let $to = "km"
  // The panel.
  let $system: System = "both"
  let $precision = 6
  let $table = true
  let $fewer = false
  let $still = false
  // onConvert's last report, written with toFixed so it reads the same in every language.
  let $last = ""
  return <div class="lab-uconv-root" sx={{ flex: "col", gap: 3 }}>
    <div sx={{ flex: ["row", "wrap"], gap: 2 }} style={{ alignItems: "center" }}>
      <Segmented size="sm" aria-label="Ölçü sistemi" bind:value={$system}
        options={[{ value: "both", label: "İkisi" }, { value: "auto", label: "Dile göre" }, { value: "metric", label: "Metrik" }, { value: "imperial", label: "İngiliz" }]} />
      <Toggle label="Tablo" bind:value={$table} />
      <Toggle label="Yalnız uzunluk ve kütle" bind:value={$fewer} />
      <Toggle label="Hareketsiz" bind:value={$still} />
    </div>
    <div style={{ maxWidth: "18rem" }}>
      <Slider aria-label="Anlamlı basamak" min={1} max={10} step={1} bind:value={$precision} format={(v: number) => `${v} basamak`} />
    </div>
    <p sx={{ text: "sm", color: "muted" }} role="status">{() => `Durum: ${$value} ${$from} → ${$to} (${$dimension}) · ${$last}`}</p>
    {/* The props, group by group:
        - value / dimension / from / to (all bound): the amount, the dimension and the unit pair. A new dimension brings
          its own pair unless from already belongs to it.
        - dimensions: the dimensions offered; a single one hides the dimension picker.
        - system: "both", "auto" (the page language's own system), "metric" or "imperial": the units listed.
        - units: our own list (here the built-in one plus "karış"). precision: significant digits of the result.
        - table: the amount in every unit under the result; pressing a row makes it the target.
        - onConvert: every new conversion { value, from, to, result }.
        - labels: every text; result(amount, from, result, to) is what screen readers hear (aria-live).
        - motion: false / "none" makes the result jump and the swap icon stay still (reduced motion does the same).
        - class: our class on the root (the tests find the Lab by it). */}
    <UnitConverter class="lab-uconv" bind:value={$value} bind:dimension={$dimension} bind:from={$from} bind:to={$to}
      dimensions={() => ($fewer ? ["length", "mass"] : ["length", "mass", "temperature", "volume", "speed", "area", "data"])}
      system={() => $system} units={OWN} precision={() => $precision} table={() => $table}
      onConvert={(c: Conversion) => { $last = `sonuç: ${c.result.toFixed(3)}` }}
      motion={() => ($still ? "none" : true)}
      labels={{ amount: "Miktar", from: "Kaynak birim", to: "Hedef birim", swap: "Birimleri değiştir", dimension: "Ölçü türü",
        table: "Bütün birimlerde", result: (a: string, from: string, r: string, to: string) => `${a} ${from} = ${r} ${to}` }} />
    <div sx={{ flex: ["row", "wrap"], gap: 2 }}>
      {/* Writing the bound signals from outside: the units first, the dimension last. */}
      <Button size="sm" variant="ghost" on:click={() => { $from = "degC"; $to = "degF"; $value = 100; $dimension = "temperature" }}>Kaynayan su</Button>
      <Button size="sm" variant="ghost" on:click={() => { $from = "mi"; $to = "km"; $value = 5; $dimension = "length" }}>Başa dön</Button>
    </div>
  </div>
}
