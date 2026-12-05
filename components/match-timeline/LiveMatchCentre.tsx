// LiveMatchCentre: a real "match centre" screen: the score on top, a live badge, and the MatchTimeline under it with
// the strip, the filter (all / goals / cards) and the order switch. A button plays the next event from a script, the
// way a live feed would push it, so you can watch a new event slide in and the score change.
//
// What it shows:
// - `events` as a signal: the component follows the array; a new event (a new `id`) slides in at the top.
// - `home` / `away` as Team objects: { id, name, short, color } give the crests their colour and short name.
// - `added`: stoppage time; the minute reads "45'+2".
// - `runningScore(events)` (the same count the rows show) gives our own score line in the header.
// - The filter and order switches are on (controls, the default); Turkish texts come from `labels`.
// - Motion: new events rise in (animateList); motion="none" or the system's reduced motion turns it off.
// When to use it: live score pages, a sports news article, a club's match day screen.
import { MatchTimeline, runningScore, type MatchEvent } from "march/sports"
import { Card, Badge, Button } from "march/ui"

const HOME = { id: "liman", name: "Limanspor", short: "LİM", color: "brand-blue" }
const AWAY = { id: "dag", name: "Dağ Gücü", short: "DAĞ", color: "brand-orange" }

// What already happened when the page opened.
const START: MatchEvent[] = [
  { id: "e1", minute: 8, type: "yellow", side: "away", player: "Özkan" },
  { id: "e2", minute: 17, type: "goal", side: "home", player: "Erdem", detail: "Uslu" },
  { id: "e3", minute: 33, type: "var", side: "away", detail: "Penaltı incelemesi: devam" },
  { id: "e4", minute: 45, added: 2, type: "note", detail: "İlk yarı sonu" },
]
// What the "feed" sends next, one by one.
const FEED: MatchEvent[] = [
  { id: "f1", minute: 52, type: "penalty", side: "away", player: "Tuna" },
  { id: "f2", minute: 60, type: "sub", side: "home", player: "Gür", detail: "Erdem" },
  { id: "f3", minute: 71, type: "goal", side: "home", player: "Gür", detail: "Sarp" },
  { id: "f4", minute: 85, type: "red", side: "away", player: "Özkan" },
  { id: "f5", minute: 90, added: 4, type: "note", detail: "Maç sonu" },
]

export function LiveMatchCentre() {
  let $events: MatchEvent[] = START
  let $next = 0
  // The score after the last goal; [0, 0] before any goal.
  const score = (): [number, number] => {
    const all = [...runningScore($events).values()]
    return all[all.length - 1] ?? [0, 0]
  }
  return <div style={{ maxWidth: "40rem" }}>
    <Card>
      <div sx={{ flex: "col", gap: 3 }}>
        {/* The header: names, our score line and a live badge that turns into "Bitti" after the last event. */}
        <div sx={{ flex: ["row", "wrap"], gap: 2 }} style={{ alignItems: "center", justifyContent: "space-between" }}>
          <strong>{() => `${HOME.name} ${score()[0]} – ${score()[1]} ${AWAY.name}`}</strong>
          {() => ($next < FEED.length ? <Badge tone="danger">● Canlı</Badge> : <Badge tone="neutral">Bitti</Badge>)}
        </div>
        {/* The timeline: strip on top (marks for goals and cards over 90 minutes), switches, then the events.
            labels: Turkish words for the switches and the names of the list and the strip (screen readers). */}
        <MatchTimeline home={HOME} away={AWAY} events={() => $events}
          labels={{ label: "Maç olayları", strip: "Maç boyunca goller ve kartlar", filter: "Göster", all: "Tümü", goals: "Goller", cards: "Kartlar", newest: "En yeni", oldest: "En eski" }} />
        {/* A stand-in for the live feed: in a real app a WebSocket or a polling fetch appends the event. */}
        <Button size="sm" variant="ghost" disabled={() => $next >= FEED.length}
          on:click={() => { const e = FEED[$next]; if (e) { $events = [...$events, e]; $next = $next + 1 } }}>
          Sonraki olay
        </Button>
      </div>
    </Card>
  </div>
}
