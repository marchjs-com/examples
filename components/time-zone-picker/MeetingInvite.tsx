// MeetingInvite: a real invitation form. The organiser sets the meeting in their own zone; each guest row picks the
// guest's zone and shows the meeting's local time there, marked when it falls outside 09:00–18:00.
//
// What it shows:
// - Several TimeZonePickers side by side, each in a Field (its visible label names the search field).
// - `recent` starts the list with the team's usual zones on top; `remember` keeps picks per device under our own key.
// - `zones` could limit the list; here every zone is allowed, since guests can be anywhere.
// - Keyboard: type to filter, ArrowDown / ArrowUp move, Enter picks, Escape closes the list.
// When to use it: invitations, scheduling forms, shipping cut-off times, support hours.
import { Card, Field, Badge } from "march/ui"
import { TimeZonePicker } from "march/time"

// The meeting: Thursday 15:00 in İstanbul (UTC+3 all year) of the coming week.
const MEETING = (() => {
  const d = new Date()
  const days = (4 - d.getUTCDay() + 7) % 7 || 7
  return Date.UTC(d.getUTCFullYear(), d.getUTCMonth(), d.getUTCDate() + days, 12, 0)
})()
const TEAM = ["Europe/Istanbul", "Europe/Berlin", "America/New_York"]

export function MeetingInvite() {
  let $guests: (string | null)[] = ["Europe/Berlin", "America/New_York", null]
  const local = (zone: string) => new Intl.DateTimeFormat("tr", { timeZone: zone, weekday: "long", hour: "2-digit", minute: "2-digit" }).format(MEETING)
  const hour = (zone: string) => Number(new Intl.DateTimeFormat("en", { timeZone: zone, hour: "numeric", hourCycle: "h23" }).format(MEETING))
  const setGuest = (i: number, z: string | null) => { $guests = $guests.map((g, j) => (j === i ? z : g)) }
  return <Card sx={{ p: 3, gap: 3 }} style={{ maxWidth: "34rem" }}>
    <strong>{`Toplantı: ${local("Europe/Istanbul")} (İstanbul)`}</strong>
    {/* One picker per guest. value / onChange (instead of bind:value) because the zones live in one array. */}
    {() => $guests.map((g, i) => <div sx={{ flex: "col", gap: 1 }}>
      <Field label={`${i + 1}. konuk`}>
        <TimeZonePicker value={g} onChange={(z: string | null) => setGuest(i, z)} recent={TEAM} remember="invite-guest-zones" />
      </Field>
      {g ? <span sx={{ text: "sm" }}>
        {`Orada: ${local(g)} `}
        {hour(g) < 9 || hour(g) >= 18 ? <Badge color="warning">mesai dışı</Badge> : <Badge color="success">mesai içinde</Badge>}
      </span> : null}
    </div>)}
  </Card>
}
