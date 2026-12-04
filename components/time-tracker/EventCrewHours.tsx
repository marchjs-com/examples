import { TimeTracker, type TimeEntry, type TimeProject } from "march/time"
import { Card, KeyValue } from "march/ui"

// The HADİ crew's volunteer hours: each event is a project (the Kordon concert in İzmir, the Moda run in İstanbul),
// the crew times the work they put into it, and a card below adds up the hours per event for the thank-you certificates.
// Use this composition whenever the time feeds something else: invoices, reports, a team's weekly summary.

const PROJECTS: TimeProject[] = [
  { id: "kordon", name: "Kordon konseri · İzmir", color: "brand-orange" },
  { id: "moda", name: "Moda koşusu · İstanbul", color: "brand-blue" },
]
const H = 3600000

export function EventCrewHours() {
  // Two finished entries from earlier today, so the card has something to sum. Times are epoch ms.
  const start = Date.now() - 3 * H
  let $entries: TimeEntry[] = [
    { id: "a", description: "Sahne kurulumu", project: "kordon", start, end: start + 1.5 * H },
    { id: "b", description: "Parkur işaretleme", project: "moda", start: start + 1.5 * H, end: start + 2.5 * H },
  ]
  // Hours per event. `$totals` reads `$entries`, the same signal the tracker writes, so it is a computed value and the
  // card follows every start, stop, edit and delete. A running entry (end: null) counts up to now.
  const hours = (list: TimeEntry[], id: string) => list.filter((e) => e.project === id).reduce((n, e) => n + ((e.end ?? Date.now()) - e.start), 0) / H
  const $totals = PROJECTS.map((p) => ({ label: p.name, value: `${hours($entries, p.id).toFixed(1)} saat` }))
  // TimeTracker props:
  // - bind:entries: the list above.
  // - projects: the picker in the top bar and the coloured dot of each entry (colour: a theme token).
  // - project="kordon": the project the next entry starts with.
  // - manualMinutes={60}: "Add entry" adds a one-hour entry ending now (then edit its times in place).
  // - onChange: every change (start, stop, edit, add, delete, undo) with the new list: the place to save it.
  // Deleting shows an undo toast (undo is on by default).
  return <div sx={{ flex: "col", gap: 3 }}>
    <TimeTracker bind:entries={$entries} projects={PROJECTS} project="kordon" manualMinutes={60}
      onChange={(list: TimeEntry[]) => { try { localStorage.setItem("hadi-gonullu-saatleri", JSON.stringify(list)) } catch { /* private window: keep it in memory */ } }} />
    <Card title="Etkinlik başına gönüllü saatleri">
      <KeyValue items={$totals} />
    </Card>
  </div>
}
