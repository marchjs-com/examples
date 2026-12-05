// ShiftPlanner: a real staff-rota screen. The week field picks which week of shifts to show; weeks already payrolled are
// locked, and the range is the current season.
//
// What it shows:
// - The field form: "Hafta 24 · 8–14 Haz" in the locale; it opens the calendar in a popover, a pick closes it.
// - min / max are ISO weeks; isDisabled locks single weeks (here: payrolled ones).
// - labels.field writes the field's text your way; the default is "Week 24 · Jun 8 – 14" in the active language.
// - name="week" puts the value in a hidden input, so a surrounding form sends it.
// - Keyboard: ArrowDown opens the field; inside, the Calendar's keys (arrows, PageUp / PageDown, Home / End), Enter
//   picks the week of the focused day, Escape closes.
// When to use it: rotas, timesheets, weekly reports, delivery slots.
import { Card, Field, Badge } from "march/ui"
import { WeekPicker, parseWeek } from "march/time"

const PEOPLE = ["Ayşe", "Mert", "Elif", "Can", "Zeynep"]
const PAYROLLED = new Set(["2026-W22", "2026-W23"])

export function ShiftPlanner() {
  let $week: string | null = "2026-W24"
  // a stable fake rota: who opens and who closes on each day of the chosen week
  const rota = () => {
    const w = parseWeek($week, 1)
    if (!w) return []
    const fmt = new Intl.DateTimeFormat("tr", { weekday: "long", day: "numeric", month: "short", timeZone: "UTC" })
    return Array.from({ length: 7 }, (_, i) => {
      const d = new Date(`${w.start}T00:00:00Z`)
      d.setUTCDate(d.getUTCDate() + i)
      return { day: fmt.format(d), open: PEOPLE[(w.week + i) % 5], close: PEOPLE[(w.week + i + 2) % 5] }
    })
  }
  return <Card sx={{ p: 3, gap: 3 }} style={{ maxWidth: "34rem" }}>
    <Field label="Vardiya haftası">
      <WeekPicker bind:value={$week} firstDay={1} min="2026-W14" max="2026-W39" name="week"
        isDisabled={(w: string) => PAYROLLED.has(w)} now={() => new Date(2026, 5, 10)}
        labels={{ field: (n: number, range: string) => `${n}. hafta (${range})` }} />
    </Field>
    {() => ($week && PAYROLLED.has($week) ? <Badge color="warning">Bordrosu kesildi</Badge> : null)}
    <div sx={{ flex: "col", gap: 1, text: "sm" }} role="status">
      {() => rota().map((r) => <div sx={{ flex: "row", gap: 2 }} style={{ justifyContent: "space-between" }}>
        <span>{r.day}</span><span>{`Açılış: ${r.open} · Kapanış: ${r.close}`}</span>
      </div>)}
    </div>
  </Card>
}
