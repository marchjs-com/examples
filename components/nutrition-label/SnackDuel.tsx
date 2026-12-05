// SnackDuel: the smallest fun NutritionLabel — two snacks face off with front-of-pack "traffic lights". Green is low,
// amber medium, red high; the snack with fewer red circles wins the badge.
//
// What it shows:
// - variant="traffic": energy, fat, saturates, sugars and salt as circles, each coloured by its amount per 100 g and
//   said in words too (Düşük / Orta / Yüksek), so the colour is never the only signal.
// - servingGrams: the grams in one serving; it lets the colours be judged per 100 g, the way packs do it.
// - nutrientLevel(key, per100g): the same low / medium / high the circles use, for our own scoring.
// - labels: Turkish names and level words.
// When to use it: a comparison page, a kids' food quiz, a shopping list helper.
import { NutritionLabel, nutrientLevel, type Nutrients } from "march/life"
import { Badge } from "march/ui"

interface Snack { name: string; emoji: string; grams: number; n: Nutrients }

const SNACKS: Snack[] = [
  { name: "Elma cipsi", emoji: "🍏", grams: 30, n: { energy: 105, fat: 0.3, saturates: 0.1, sugars: 18, salt: 0.02 } },
  { name: "Çikolatalı gofret", emoji: "🍫", grams: 40, n: { energy: 210, fat: 11, saturates: 6, sugars: 19, salt: 0.15 } },
]

// How many red circles a snack gets: the same rule the component uses, per 100 g.
const reds = (s: Snack): number => (["fat", "saturates", "sugars", "salt"] as const)
  .filter((k) => nutrientLevel(k, ((s.n[k] ?? 0) * 100) / s.grams) === "high").length

const LABELS = { energy: "Enerji", fat: "Yağ", saturates: "Doymuş yağ", sugars: "Şeker", salt: "Tuz", low: "Düşük", medium: "Orta", high: "Yüksek", footnote: "Renkler 100 g başına." }

export function SnackDuel() {
  const winner = SNACKS.reduce((a, b) => (reds(b) < reds(a) ? b : a))
  return <div sx={{ flex: ["row", "wrap"], gap: 4 }}>
    {/* One column per snack: a small local layout repeated with map. */}
    {SNACKS.map((s) => <div sx={{ flex: "col", gap: 2 }} style={{ minWidth: "15rem" }}>
      {s === winner ? <Badge tone="success">Kazanan: daha az kırmızı</Badge> : <Badge tone="warn">{`${reds(s)} kırmızı daire`}</Badge>}
      {/* serving: the portion as text; labels.title becomes the panel's heading (it names the list for screen
          readers too). motion is left on: the numbers settle with a short fade on change, and reduced motion turns
          that off by itself. */}
      <NutritionLabel variant="traffic" nutrients={s.n} servingGrams={s.grams} serving={`1 paket (${s.grams} g)`}
        labels={{ ...LABELS, title: `${s.emoji} ${s.name}` }} />
    </div>)}
  </div>
}
