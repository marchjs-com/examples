// MeetupBadgeDesk: the badge desk of a real meetup. The registration list comes from the ticket system; the organiser
// adjusts the design in BadgeDesigner's own panel, adds a walk-in guest with one button and prints the sheets. Every
// badge carries a QR code that opens the guest's ticket page.
//
// What it shows:
// - bind:people: the list is ours. The panel's text box writes edits back to $people, and our "walk-in" button adds
//   to the same list, so both stay in step.
// - `code(person)`: the text of each QR code; here a ticket address built from the person's own `code`.
// - size="lanyard" + layout="vertical": tall badges for lanyards; the panel can still switch them.
// - `accents`: our own short list of band colours (theme tokens) instead of the default six.
// - The count under our heading reads $people too, so it follows the panel's edits.
// When to use it: conferences, meetups, school events, volunteer days: anything with a registration list.
import { BadgeDesigner, type BadgePerson } from "march/events"
import { Button, Badge } from "march/ui"

// The registration list; `code` is each ticket's number (invented).
const REGISTERED: BadgePerson[] = [
  { name: "Zeynep Arslan", role: "Konuşmacı", org: "Lale Yazılım", code: "T-1041" },
  { name: "Burak Şahin", role: "Katılımcı", org: "Ada Tasarım", code: "T-1042" },
  { name: "Elif Koç", role: "Gönüllü", org: "Topluluk", code: "T-1043" },
]

export function MeetupBadgeDesk() {
  let $people: BadgePerson[] = REGISTERED
  let $walkIns = 0
  // A walk-in guest gets a placeholder name the organiser can correct in the panel's text box.
  const addWalkIn = () => {
    $walkIns++
    $people = [...$people, { name: `Misafir ${$walkIns}`, role: "Katılımcı", code: `W-${$walkIns}` }]
  }
  return <div sx={{ flex: "col", gap: 3 }}>
    <div sx={{ flex: ["row", "wrap"], gap: 2 }} style={{ alignItems: "center" }}>
      <h3>Kayıt masası</h3>
      <Badge tone="info">{() => `${$people.length} yaka kartı`}</Badge>
      <Button size="sm" on:click={addWalkIn}>Kapıdan gelen misafir ekle</Button>
    </div>
    {/* The QR text is a ticket page address; a scanner at the door opens it. Use your own address here. */}
    <BadgeDesigner event="İzmir Frontend Buluşması" bind:people={$people} size="lanyard" layout="vertical"
      accents={["brand-blue", "brand-green", "brand-purple"]} accent="brand-blue"
      code={(p: BadgePerson) => `https://example.com/bilet/${p.code ?? p.name}`}
      labels={{ people: "Katılımcılar", peopleHint: "Ad; Görev; Kurum — her satıra bir kişi", count: (n: number) => `${n} kart` }} />
  </div>
}
