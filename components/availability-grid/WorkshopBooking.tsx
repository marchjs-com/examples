import { AvailabilityGrid, type BookSlot, type TimeRange } from "march/time"
import { Button, Card } from "march/ui"

// HADİ İzmir's bicycle repair workshop in Alsancak: 45-minute sessions with a few places each. Full sessions are
// struck through, picking one shows a summary card with a confirm button.
// Use "book" mode for anything with fixed sessions and a capacity: classes, tastings, guided tours, office hours.

// Five days from Monday 2 March 2026, six sessions a day; `taken` is how many places are already booked.
const day = (d: number) => `2026-03-0${d + 2}`
const SLOTS: BookSlot[] = [0, 1, 2, 3, 4].flatMap((d) => ["10:00", "11:00", "13:00", "14:00", "16:00", "17:00"].map((t, i) => {
  const hour = t.slice(0, 2)
  return { id: `${d}-${t}`, start: `${day(d)}T${t}`, end: `${day(d)}T${hour}:45`, capacity: 4, taken: (d + i) % 3 === 0 ? 4 : (d * i) % 4 }
}))

export function WorkshopBooking() {
  // bind:value holds the booked range (one item) or an empty list.
  let $picked: readonly TimeRange[] = []
  let $done = ""
  // AvailabilityGrid props:
  // - mode="book" + slots: the bookable sessions with capacity / taken; a full one is aria-disabled and struck through.
  // - from + days={5}: Monday to Friday; slot={15}: 15-minute rows, so a 45-minute session spans three of them.
  // - startHour / endHour: the hours shown.
  // - timeZone="Europe/Istanbul": the zone of the times. A visitor in another zone also sees their own time per row.
  // - color, label: the accent of the sessions and the grid's accessible name.
  // - onBook: called with the session picked; here it clears an old confirmation.
  // Each session's first cell says how many places are left ("2 yer kaldı"), in the app's language.
  // Keyboard: arrows move between cells, Enter or Space books; the booking is announced.
  // Motion: a booked session pops; motion={false} turns it off.
  return <div sx={{ flex: "col", gap: 3 }}>
    <AvailabilityGrid mode="book" slots={SLOTS} bind:value={$picked} from="2026-03-02" days={5} slot={15} startHour={10} endHour={18}
      timeZone="Europe/Istanbul" color="brand-orange" label="Bisiklet tamir atölyesi seansları" onBook={() => { $done = "" }} />
    {/* The summary only exists while a session is picked: a function child that returns null otherwise. */}
    {() => $picked.length ? <Card title="Seans özeti" subtitle="HADİ İzmir · Alsancak">
      <div sx={{ flex: "col", gap: 2 }}>
        <span>{`${$picked[0]!.start.replace("T", " · ")} – ${$picked[0]!.end.slice(11)}`}</span>
        <Button variant="primary" on:click={() => { $done = "Yerin ayrıldı, bisikletini getirmeyi unutma! 🚲" }}>Onayla</Button>
        <span sx={{ color: "success" }}>{$done}</span>
      </div>
    </Card> : null}
  </div>
}
