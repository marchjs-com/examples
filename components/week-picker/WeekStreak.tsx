// WeekStreak: the smallest useful WeekPicker — an inline calendar where a whole week is one choice, and a row of seven
// dots that fill in for the days you trained that week.
//
// What it shows:
// - `inline` draws the calendar alone. Hover a row: the whole week lights up; a press on any of its days picks it.
// - The value is an ISO week ("2026-W24"); `parseWeek` from march/time turns it back into its first and last day.
// - The week numbers in the column before the rows come from the same rule (ISO 8601 with a Monday start).
// When to use it: habit trackers, weekly goals, sprint boards — anywhere the week is the unit.
import { WeekPicker, parseWeek } from "march/time"

// Which days of which week were done (the example's own data; a real app would load it).
const DONE: Record<string, number[]> = { "2026-W23": [0, 1, 3, 5], "2026-W24": [0, 2, 3, 4, 6], "2026-W25": [1] }

export function WeekStreak() {
  let $week: string | null = "2026-W24"
  // firstDay={1}: weeks start on Monday, so the value is an ISO week
  const days = () => DONE[$week ?? ""] ?? []
  const range = () => { const w = parseWeek($week, 1); return w ? `${w.start} → ${w.end}` : "" }
  return <div sx={{ flex: ["row", "wrap"], gap: 3 }} style={{ alignItems: "flex-start" }}>
    <WeekPicker inline firstDay={1} bind:value={$week} now={() => new Date(2026, 5, 10)} aria-label="Antrenman haftası" />
    <div sx={{ flex: "col", gap: 2 }}>
      <strong>{() => `${$week} · ${days().length} / 7 gün`}</strong>
      <span sx={{ text: "sm", color: "muted" }}>{range}</span>
      {/* Seven dots: a filled one for each day done. Text, not colour alone, says it too (aria-label). */}
      <div sx={{ flex: "row", gap: 1 }} role="img" aria-label={() => `${days().length} gün tamamlandı`}>
        {() => Array.from({ length: 7 }, (_, i) => <span style={{ fontSize: "1.4rem" }}>{days().includes(i) ? "●" : "○"}</span>)}
      </div>
    </div>
  </div>
}
