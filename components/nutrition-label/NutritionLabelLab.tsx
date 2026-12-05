// NutritionLabelLab: the full-featured NutritionLabel example; it uses every prop at least once.
//
// Props shown here: nutrients, serving, servingGrams, servings, per + setPer (bind:per), variant, reference, extra,
// labels (every text), motion and class.
// Use it as a reference when you need one specific option: find the prop below, copy the line.
// NutritionLabelLab.test.tsx (next to this file) checks this example; it runs in MarchIDE's Tests tab when you save.
import { NutritionLabel, NUTRIENT_REFERENCES, type Nutrients } from "march/life"
import { Segmented, Toggle } from "march/ui"

// One 50 g serving of a granola bar. Whole numbers keep the shown amounts identical in every language.
const BAR: Nutrients = { energy: 250, fat: 10, saturates: 2, carbs: 30, sugars: 1, fiber: 4, protein: 8, salt: 0.5 }

type Variant = "label" | "traffic" | "bars"
type Ref = "eu" | "us"

export function NutritionLabelLab() {
  // Everything the panel changes, as signals.
  let $variant: Variant = "label"
  let $reference: Ref = "eu"
  let $per: "serving" | "100g" = "serving"
  let $extra = true
  let $still = false
  return <div class="lab-nutri" sx={{ flex: "col", gap: 3 }}>
    <div sx={{ flex: ["row", "wrap"], gap: 2 }} style={{ alignItems: "center" }}>
      <Segmented size="sm" aria-label="Görünüm" bind:value={$variant}
        options={[{ value: "label", label: "Etiket" }, { value: "traffic", label: "Trafik" }, { value: "bars", label: "Çubuk" }]} />
      <Segmented size="sm" aria-label="Referans" bind:value={$reference} options={[{ value: "eu", label: "AB" }, { value: "us", label: "ABD" }]} />
      <Toggle label="Vitaminler" bind:value={$extra} />
      <Toggle label="Hareketsiz" bind:value={$still} />
    </div>
    {/* NUTRIENT_REFERENCES: the reference tables the % column divides by, exported for your own texts. */}
    <p sx={{ text: "sm", color: "muted" }}>{() => `temel: ${$per} · yağ referansı: ${NUTRIENT_REFERENCES[$reference].fat} g`}</p>
    {/* The props, group by group:
        - nutrients: one serving; energy in kcal, the rest in grams. A missing nutrient is simply not drawn.
        - serving (text), servingGrams (weight: turns on "per 100 g" and the traffic colours by weight), servings
          (portions per pack).
        - bind:per: "serving" or "100g"; the Segmented in the panel's head writes it back.
        - variant: "label" (boxed panel), "traffic" (front-of-pack circles) or "bars" (Progress bars).
        - reference: "eu" reference intakes or "us" daily values; the % column and the footnote follow.
        - extra: further rows (vitamins, minerals) with their own unit and reference.
        - labels: every text; serving(size) and servings(n) are functions.
        - motion: false / "none": bars stand at their value and numbers do not fade (reduced motion does the same).
        - class: our class on the panel's root. */}
    <NutritionLabel class="lab-nutri-panel" nutrients={BAR} serving="1 bar (50 g)" servingGrams={50} servings={6}
      bind:per={$per} variant={() => $variant} reference={() => $reference}
      extra={() => ($extra ? [{ label: "E vitamini", amount: 3, unit: "mg", reference: 12 }, { label: "Magnezyum", amount: 60, unit: "mg" }] : [])}
      motion={() => ($still ? "none" : true)}
      labels={{
        title: "Besin değerleri", perServing: "Porsiyon başına", per100: "100 g başına",
        serving: (size: string) => `Porsiyon: ${size}`, servings: (n: number) => `Pakette ${n} porsiyon`,
        energy: "Enerji", fat: "Yağ", saturates: "doymuş yağ", carbs: "Karbonhidrat", sugars: "şeker", fiber: "Lif",
        protein: "Protein", salt: "Tuz", reference: "% RA*", low: "Düşük", medium: "Orta", high: "Yüksek",
        footnote: "* Referans alım: ortalama bir yetişkin.",
      }} />
  </div>
}
