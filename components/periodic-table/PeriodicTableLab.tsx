// PeriodicTableLab: the full-featured PeriodicTable example; it uses every prop at least once.
//
// Props shown here: selected + setSelected (through bind:selected), onSelect, colorBy, legend, search, highlight,
// compact, detail, labels (label, search, legend, close, number, mass, category, group, period, block, state, series),
// motion and class.
// Use it as a reference when you need one specific option: find the prop below, copy the line.
// PeriodicTableLab.test.tsx (next to this file) checks this example; it runs in MarchIDE's Tests tab when you save.
import { PeriodicTable, type ChemicalElement } from "march/calc"
import { Segmented, Toggle, Button } from "march/ui"

type ColorBy = "category" | "block" | "state"
type Mark = "none" | "noble" | "metals"

// Two highlights: a plain list of atomic numbers (the noble gases) and a test function (every metal-like category).
const NOBLE = [2, 10, 18, 36, 54, 86, 118]
const isMetal = (el: ChemicalElement) => ["alkali", "alkaline-earth", "transition", "post-transition", "lanthanide", "actinide"].includes(el.category)

export function PeriodicTableLab() {
  let $selected: number | null = null
  let $colorBy: ColorBy = "category"
  let $mark = "none" as Mark
  let $legend = true
  let $search = true
  let $compact = false
  let $detail = true
  let $still = false
  let $last = "—"
  return <div class="lab-ptable-root" sx={{ flex: "col", gap: 3 }}>
    <div sx={{ flex: ["row", "wrap"], gap: 2 }} style={{ alignItems: "center" }}>
      <Segmented size="sm" aria-label="Renklendirme" bind:value={$colorBy}
        options={[{ value: "category", label: "Kategori" }, { value: "block", label: "Blok" }, { value: "state", label: "Hal" }]} />
      <Segmented size="sm" aria-label="İşaretle" bind:value={$mark}
        options={[{ value: "none", label: "Hepsi" }, { value: "noble", label: "Soy gazlar" }, { value: "metals", label: "Metaller" }]} />
    </div>
    <div sx={{ flex: ["row", "wrap"], gap: 2 }}>
      <Toggle label="Gösterge" bind:value={$legend} />
      <Toggle label="Arama" bind:value={$search} />
      <Toggle label="Sıkı" bind:value={$compact} />
      <Toggle label="Kart" bind:value={$detail} />
      <Toggle label="Hareketsiz" bind:value={$still} />
    </div>
    <p sx={{ text: "sm", color: "muted" }} role="status">{() => `Seçilen: ${$selected ?? "yok"} · son seçim: ${$last}`}</p>
    {/* The props, group by group:
        - selected / bind:selected: the atomic number of the open card (null: none); onSelect gets the element.
        - colorBy: "category" (with its legend chips), "block" (s p d f) or "state" (at 20 °C).
        - legend: the category chips (only with colorBy="category"); pressing one dims the other categories.
        - search: the search box (name, symbol or number). highlight: numbers or a test; the rest dims.
        - compact: symbols only, smaller cells. detail: the card of the chosen element.
        - labels: every text; series(range) names the two placeholder cells ("57–71").
        - motion: false / "none" — no wave-in, no card pop (reduced motion does the same).
        - class: our class on the root (the tests find the Lab by it).
        Keyboard: arrow keys move by grid position, Home / End go to the row's ends, Enter / Space choose. */}
    <PeriodicTable class="lab-ptable" bind:selected={$selected}
      onSelect={(el: ChemicalElement) => { $last = `${el.number} (${el.symbol})` }}
      colorBy={() => $colorBy} legend={() => $legend} search={() => $search}
      highlight={() => ($mark === "noble" ? NOBLE : $mark === "metals" ? isMetal : null)}
      compact={() => $compact} detail={() => $detail} motion={() => ($still ? "none" : true)}
      labels={{ label: "Laboratuvar tablosu", search: "Element ara", legend: "Kategoriler", close: "Kartı kapat", number: "Atom numarası",
        mass: "Atom kütlesi", category: "Kategori", group: "Grup", period: "Periyot", block: "Blok", state: "20 °C'de hali",
        series: (range: string) => `${range} aşağıda` }} />
    <Button size="sm" variant="ghost" on:click={() => { $selected = 79 }}>Altını seç</Button>
  </div>
}
