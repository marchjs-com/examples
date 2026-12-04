import { AvailabilityGrid, type BookSlot, type GridPerson, type SlotInfo, type TimeRange } from "march/time"
import { Badge, Button } from "march/ui"

// AvailabilityGridLab: every AvailabilityGrid prop in one place, the full-featured reference example.
// Props used: value + setValue (bind:value), onChange, mode ("paint", "group", "book"), from, days, dates, weekdays,
// weekly, slot, startHour, endHour, timeZone, viewerTimeZone, people, best, details, slots, onBook, renderSlot,
// disabled, readonly, color, legend, help, locale, labels, motion ({ paint, heat, glow, book }), label, class.
// Use it to look up a prop and as the fixture AvailabilityGridLab.test.tsx checks.
// All dates are fixed (the week of Monday 2 March 2026) and the zones are named, so the grid is the same on any
// machine on any day.

// Group mode: who is free when. Ada 9–11 on Monday; Bora 10–11 on Monday and 9–10 on Wednesday.
const PEOPLE: GridPerson[] = [
  { name: "Ada", available: [{ start: "2026-03-02T09:00", end: "2026-03-02T11:00" }] },
  { name: "Bora", available: [{ start: "2026-03-02T10:00", end: "2026-03-02T11:00" }, { start: "2026-03-04T09:00", end: "2026-03-04T10:00" }] },
]
// Book mode: "a" has 2 of 3 places left, "b" is full.
const SLOTS: BookSlot[] = [
  { id: "a", start: "2026-03-02T09:00", end: "2026-03-02T10:00", capacity: 3, taken: 1 },
  { id: "b", start: "2026-03-03T10:00", end: "2026-03-03T10:30", capacity: 1, taken: 1 },
]

export function AvailabilityGridLab() {
  let $free: readonly TimeRange[] = [{ start: "2026-03-02T09:00", end: "2026-03-02T10:00" }]
  let $booking: readonly TimeRange[] = []
  let $changes = 0
  let $booked = "—"
  let $locked = false
  return <div sx={{ flex: "col", gap: 4 }}>
    <div sx={{ flex: ["row", "wrap"], gap: 2 }}>
      {/* The lab-… classes are hooks for AvailabilityGridLab.test.tsx. */}
      <Button class="lab-lock" size="sm" variant="ghost" on:click={() => { $locked = !$locked }}>{$locked ? "Kilidi aç" : "Kilitle"}</Button>
      <Badge class="lab-changes" tone="info">{`Değişiklik: ${$changes}`}</Badge>
      <Badge class="lab-booked">{$booked}</Badge>
    </div>

    {/* .lab-paint: paint mode (the default).
        - from + days={7} + weekdays={[1, 2, 3]}: of that week only Monday to Wednesday (0 = Sunday).
        - slot={30}, startHour={9}, endHour={11}: four half-hour rows.
        - timeZone + viewerTimeZone: the times are İstanbul time; a viewer in London sees their own time on every row.
        - disabled={$locked}: nothing can be painted while locked (readonly works the same and keeps the look).
        - labels: the words each cell says; help: our own hint under the grid; label: the grid's accessible name.
        - motion.paint: our own keyframes for newly painted cells (a spin-in); heat off (it is a group-mode part),
          glow on, book off. */}
    <AvailabilityGrid class="lab-paint" bind:value={$free} onChange={() => { $changes = $changes + 1 }} from="2026-03-02" days={7} weekdays={[1, 2, 3]}
      slot={30} startHour={9} endHour={11} timeZone="Europe/Istanbul" viewerTimeZone="Europe/London" color="brand-green" disabled={$locked}
      label="Müsaitliğim" labels={{ available: "Boş", unavailable: "Dolu" }} help="Sürükle ya da Boşluk'a bas."
      motion={{ paint: [{ opacity: 0, transform: "scale(.2) rotate(-20deg)" }, { opacity: 1, transform: "none" }], heat: false, glow: true, book: false }} />

    {/* .lab-group: group mode, a heat map of `people`.
        - dates: our own list of days (wins over from / days); weekly: weekday names only.
        - best={1}: only the single best run glows.
        - details: our own who-is-free panel; it gets a SlotInfo ({ free, busy, total, best, start, end }) for the
          hovered or focused cell, else the best one.
        - legend={false}, locale="tr": no key, Turkish day names. */}
    <AvailabilityGrid class="lab-group" mode="group" people={PEOPLE} dates={["2026-03-02", "2026-03-04"]} weekly startHour={9} endHour={11}
      best={1} legend={false} locale="tr" details={(info: SlotInfo) => <span class="lab-who">{info.free.map((p) => p.name).join(", ") || "kimse"}</span>} />

    {/* .lab-book: book mode.
        - slots + bind:value: the sessions and the booked range; onBook gets the slot picked.
        - renderSlot: the first cell of each session, here "places left / capacity", and a tick once picked.
        - readonly={false}: written out to show the prop; true would block booking but keep the look.
        - locale="en-US" and motion={false}: English day names, no pop. */}
    <AvailabilityGrid class="lab-book" mode="book" slots={SLOTS} bind:value={$booking} from="2026-03-02" days={2} startHour={9} endHour={11}
      locale="en-US" readonly={false} motion={false} onBook={(s: BookSlot) => { $booked = String(s.id) }}
      renderSlot={(s: BookSlot, info: { left: number; picked: boolean }) => (info.picked ? "✓" : `${info.left}/${s.capacity}`)} />
  </div>
}
