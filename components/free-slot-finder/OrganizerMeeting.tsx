import { FreeSlotFinder, type Attendee, type FreeSlot } from "march/time"
import { Button, Card } from "march/ui"

// The HADİ organizers plan the spring events: İzmir, İstanbul and Ankara leads plus a volunteer in Berlin. Over two days
// the finder ranks the hours when everyone is free (best first) and, once one is picked, a card offers to send the
// invite. When no hour suits everyone it falls back to "all but one" and marks those chips "3/4 free".
// Use this composition for any "find a time" step before an invite: the finder picks, your own UI confirms.

// Busy times as "YYYY-MM-DDTHH:mm" on the finder's clock (İstanbul); a title is read out with the row.
const at = (d: number, t: string) => `2026-03-1${d}T${t}`
const TEAM: Attendee[] = [
  { name: "Gizem · İzmir", busy: [{ start: at(0, "09:00"), end: at(0, "10:00"), title: "Kordon keşfi" }, { start: at(0, "13:00"), end: at(0, "15:00"), title: "Belediye" }, { start: at(1, "11:00"), end: at(1, "12:00") }] },
  { name: "Onur · İstanbul", busy: [{ start: at(0, "09:00"), end: at(0, "10:00") }, { start: at(0, "16:00"), end: at(0, "17:30") }, { start: at(1, "09:30"), end: at(1, "11:00"), title: "Moda parkuru" }] },
  { name: "Seda · Ankara", busy: [{ start: at(0, "10:30"), end: at(0, "12:00") }, { start: at(1, "14:00"), end: at(1, "16:00"), title: "Gönüllü eğitimi" }] },
  // A volunteer abroad: their own zone and their own working day (10–16 Berlin time).
  { name: "Kaan · Berlin", timeZone: "Europe/Berlin", workHours: { start: "10:00", end: "16:00" }, busy: [{ start: at(1, "13:00"), end: at(1, "14:00") }] },
]

export function OrganizerMeeting() {
  let $slot: FreeSlot | null = null
  let $sent = false
  // FreeSlotFinder props:
  // - attendees: the four rows above; date + days={2}: Tuesday and Wednesday, one timeline per day.
  // - workHours: the working day of everyone without their own (09–18 İstanbul time); outside it is hatched.
  // - duration={60}: the length switch starts at one hour (30, 45, 60 and 90 minutes are offered by default).
  // - timeZone: the zone of the timeline and the busy times.
  // - onPick: the suggestion picked, with `free`, `total`, `who` and `rank`, the data the invite card needs.
  return <div sx={{ flex: "col", gap: 3 }}>
    <FreeSlotFinder attendees={TEAM} date="2026-03-10" days={2} workHours={{ start: "09:00", end: "18:00" }} duration={60}
      timeZone="Europe/Istanbul" label="Bahar etkinlikleri planlama" onPick={(s: FreeSlot) => { $slot = s; $sent = false }} />
    {/* The card exists only while a time is picked. */}
    {() => $slot ? <Card title="Davet" subtitle="HADİ organizatörler">
      <div sx={{ flex: "col", gap: 2 }}>
        <span>{`Bahar planlaması · ${$slot.start.replace("T", " ")} – ${$slot.end.slice(11)} · ${$slot.free}/${$slot.total} kişi`}</span>
        <Button variant="primary" on:click={() => { $sent = true }}>{$sent ? "Gönderildi ✓" : "Davet gönder"}</Button>
      </div>
    </Card> : null}
  </div>
}
