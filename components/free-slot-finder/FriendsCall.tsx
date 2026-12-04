import { FreeSlotFinder, type Attendee, type TimeRange } from "march/time"

// Three cities, one video call: Duru in İzmir, Arda in Berlin, Lale in Tokyo. Each has their own waking hours in their
// own time zone; the finder offers the half hours when all three are awake and free, and once one is picked every
// other row shows it in that person's own time.
// Use FreeSlotFinder like this whenever the hard part is not the calendar but the time zones.

const FRIENDS: Attendee[] = [
  // Busy times are written on the finder's clock (timeZone below, İstanbul); `workHours` are in each person's own zone,
  // so "10:00–23:00" for Lale means Tokyo time.
  { name: "Duru (İzmir)", busy: [{ start: "2026-03-07T12:00", end: "2026-03-07T14:00" }], workHours: { start: "10:00", end: "23:00" } },
  { name: "Arda (Berlin)", timeZone: "Europe/Berlin", busy: [{ start: "2026-03-07T16:00", end: "2026-03-07T18:00" }], workHours: { start: "09:00", end: "22:00" } },
  { name: "Lale (Tokyo)", timeZone: "Asia/Tokyo", busy: [], workHours: { start: "08:00", end: "23:30" } },
]

export function FriendsCall() {
  // The picked call: { start, end } or null; picking the same chip again clears it.
  let $call: TimeRange | null = null
  // FreeSlotFinder props:
  // - attendees: name, busy times, own work hours and own zone. Hours outside someone's day are hatched on their row.
  // - date: the day (one day by default); duration={30} with durations={[30, 60]}: the length switch offers two lengths.
  // - dayStart / dayEnd: the hours on the timeline (on the finder's clock).
  // - timeZone: the zone of the timeline and the busy times.
  // - bind:value: the picked call; color: the accent of the free stretches and the band.
  // Accessibility: each row's track is an image named with its busy times; the suggestions are toggle chips, arrow
  // keys move between them. Motion: the band sweeps in and glides on later picks; motion={false} turns it off.
  return <FreeSlotFinder attendees={FRIENDS} date="2026-03-07" duration={30} durations={[30, 60]} dayStart={6} dayEnd={22}
    timeZone="Europe/Istanbul" bind:value={$call} color="brand-pink" label="Arkadaşlarla görüntülü arama" />
}
