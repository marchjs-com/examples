import { AvailabilityGrid, type TimeRange } from "march/time"

// Quiet hours: paint the evening hours of a typical week when notifications should stay silent, and read the weekly
// total underneath. A playful use of the grid's "paint" mode for something that is not a calendar at all.
// Use paint mode whenever people mark time on a week: office hours, "do not disturb", when a shop is open.

export function QuietHours() {
  // The value is a list of merged ranges in local wall time ("YYYY-MM-DDTHH:mm"), no time zone attached. With
  // `weekly` only the weekday matters; the dates just pick which column (2026-03-02 is a Monday).
  let $quiet: readonly TimeRange[] = [
    { start: "2026-03-02T22:00", end: "2026-03-03T00:00" },
    { start: "2026-03-07T20:00", end: "2026-03-08T00:00" },
  ]
  // Wall times carry no zone, so reading them as UTC ("Z") gives the length without any daylight-saving surprise.
  const $hours = $quiet.reduce((n, r) => n + (Date.parse(`${r.end}Z`) - Date.parse(`${r.start}Z`)) / 3600000, 0)
  // AvailabilityGrid props:
  // - bind:value: the painted ranges; press and drag paints, a press on a painted cell erases.
  // - from + days={7} + weekly: one typical week, weekday names only in the header.
  // - slot={60}, startHour={18}, endHour={24}: one row per hour, evenings only.
  // - color: the theme token of painted cells; legend={false}: no key under the grid.
  // - label / labels: the grid's accessible name and the words each cell says ("Pzt 22:00, Sessiz").
  // Keyboard: arrows move, Space or Enter toggles a cell, Shift+arrows paint a rectangle.
  // Motion: new cells wash in from the press outwards, erased ones shrink away; motion={false} turns it off.
  return <div sx={{ flex: "col", gap: 2 }}>
    <AvailabilityGrid bind:value={$quiet} from="2026-03-02" days={7} weekly slot={60} startHour={18} endHour={24}
      color="brand-purple" legend={false} label="Sessiz saatler" labels={{ available: "Sessiz", unavailable: "Bildirim açık" }} />
    <span sx={{ text: "sm" }}>🌙 Haftada {Math.round($hours)} saat sessizlik</span>
  </div>
}
