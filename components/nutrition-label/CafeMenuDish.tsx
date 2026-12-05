// CafeMenuDish: a real menu page — one dish of a neighbourhood café with its classic nutrition facts panel, a switch
// between the facts panel and filling bars, and vitamins and minerals as extra rows.
//
// What it shows:
// - variant="label" (the boxed panel) and "bars" (each nutrient a Progress bar filling to its share of the daily
//   reference); our Segmented picks one and passes the signal as a function, so the panel redraws live.
// - serving, servingGrams, servings: the serving text, its weight (which turns on "per 100 g") and the portions per
//   pack. bind:per writes the visitor's per serving / per 100 g choice back, so the note under the panel follows it.
// - extra: further rows with their own unit and reference (vitamin C 80 mg, iron 14 mg in the EU).
// - reference="eu": reference intakes of an adult; "us" would show US daily values and their footnote.
// - Bars fill and numbers fade in on change; reduced motion (or motion={false}) makes them stand still.
// When to use it: a café or canteen menu, a meal-planning app, a product page.
import { NutritionLabel } from "march/life"
import { Card, Segmented, Badge } from "march/ui"

const BOWL = { energy: 420, fat: 14, saturates: 3, carbs: 52, sugars: 6, fiber: 9, protein: 22, salt: 1.4 }
const EXTRA = [
  { label: "C vitamini", amount: 36, unit: "mg", reference: 80 },
  { label: "Demir", amount: 4.2, unit: "mg", reference: 14 },
]

export function CafeMenuDish() {
  let $look: "label" | "bars" = "label"
  let $per = "serving" as "serving" | "100g"
  return <div style={{ maxWidth: "28rem" }}>
    <Card title="Nohutlu kinoa kasesi">
      <div sx={{ flex: "col", gap: 3 }}>
        <div sx={{ flex: ["row", "wrap"], gap: 2 }}>
          <Badge tone="success">Vegan</Badge>
          <Badge>Glutensiz</Badge>
          <Badge tone="info">₺185</Badge>
        </div>
        <p sx={{ color: "muted" }}>Kinoa, közlenmiş nohut, avokado, mevsim yeşillikleri ve tahinli sos.</p>
        {/* The look switch: a named group of two buttons, reachable with Tab and the arrow keys. */}
        <Segmented size="sm" aria-label="Gösterim" bind:value={$look} options={[{ value: "label", label: "Etiket" }, { value: "bars", label: "Çubuklar" }]} />
        <NutritionLabel nutrients={BOWL} serving="1 kase (380 g)" servingGrams={380} servings={1} extra={EXTRA}
          variant={() => $look} bind:per={$per} reference="eu"
          labels={{
            title: "Besin değerleri", perServing: "Porsiyon", per100: "100 g", serving: (s: string) => `Porsiyon: ${s}`,
            servings: (n: number) => `Pakette ${n} porsiyon`, energy: "Enerji", fat: "Yağ", saturates: "doymuş yağ", carbs: "Karbonhidrat",
            sugars: "şeker", fiber: "Lif", protein: "Protein", salt: "Tuz", reference: "% RA*",
            footnote: "* Ortalama bir yetişkinin referans alımı (8400 kJ / 2000 kcal).",
          }} />
        <p sx={{ text: "sm", color: "muted" }}>{() => ($per === "100g" ? "Değerler 100 g için gösteriliyor." : "Değerler bir kase için gösteriliyor.")}</p>
      </div>
    </Card>
  </div>
}
