// MonthMood: the smallest useful MonthPicker — an inline month grid whose choice paints a season card next to it.
//
// What it shows:
// - `inline` draws the picker's panel alone (no field, no popup): a year header with arrows and twelve month names.
// - `bind:value` keeps the chosen month in our own signal as "YYYY-MM" text, so reading the month is a slice away.
// - The grid slides sideways when the year changes; that motion runs on March's motion engine and stays still when the
//   visitor asked their system for reduced motion.
// When to use it: any screen where a month is the whole question (a journal, a gallery, a habit tracker).
import { Card } from "march/ui"
import { MonthPicker } from "march/time"

// Each season: a name, an emoji and a theme colour token (never a raw colour: tokens follow light and dark themes).
const SEASONS = [
  { name: "Kış", emoji: "❄️", color: "brand-blue", note: "Sıcak bir çorba ve uzun kitaplar ayı." },
  { name: "İlkbahar", emoji: "🌸", color: "brand-pink", note: "Bahçeler uyanıyor, pencereleri açın." },
  { name: "Yaz", emoji: "☀️", color: "brand-orange", note: "Deniz, karpuz ve uzun akşamlar." },
  { name: "Sonbahar", emoji: "🍂", color: "brand-gold", note: "Yapraklar, yağmur ve ilk kazaklar." },
]
// December, January, February are winter: month 12 → 0, 1 → 0, 3 → 1 …
const seasonOf = (month: number) => SEASONS[Math.floor((month % 12) / 3)]

export function MonthMood() {
  // The chosen month. `null` would mean "nothing chosen"; we start on June 2026.
  let $month: string | null = "2026-06"
  const season = () => seasonOf(Number(($month ?? "2026-06").slice(5)))
  return <div sx={{ flex: ["row", "wrap"], gap: 3 }} style={{ alignItems: "flex-start" }}>
    {/* The picker: inline, bound to $month. monthFormat="long" writes the full month names in the grid. */}
    <MonthPicker inline bind:value={$month} monthFormat="long" aria-label="Ay" />
    {/* The card reads $month through season(): it follows every pick. m:color gives the card the season's colour. */}
    <Card m:color={() => season().color} sx={{ p: 3, gap: 1 }} style={{ minWidth: "14rem" }}>
      <span sx={{ text: "2xl" }}>{() => season().emoji}</span>
      <strong sx={{ text: "lg" }}>{() => season().name}</strong>
      <span sx={{ text: "sm", color: "muted" }}>{() => season().note}</span>
    </Card>
  </div>
}
