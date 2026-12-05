// MatchCenter: a realistic live-score page for an invented league. The main match is a full broadcast board with the
// scorers and stat bars; the other matches of the round run under it as one-line tickers (size="sm").
//
// What it shows:
// - The full board: minute with added time ("90' +3"), the period text, scorers with notes ("pen."), and stats as bars
//   that grow from the middle (possession with a "%" unit).
// - status: "live", "halftime", "finished", "upcoming" (shows `kickoff` and "vs") and "postponed"; each is a word in
//   the badge, so the state is not told by colour alone.
// - size="sm": a single line with short names, for lists of matches.
// - The score is a status region named "Egespor 2, Dağkent FK 1": a goal is announced once to screen readers.
// When to use it: sports sites and apps, school tournaments, office match days.
import { Scoreboard, type MatchStatus, type Scorer, type MatchStat } from "march/sports"
import { Card } from "march/ui"

const EGE = { id: "ege", name: "Egespor", short: "EGE", color: "brand-blue" }
const DAG = { id: "dag", name: "Dağkent FK", short: "DAĞ", color: "brand-green" }

const SCORERS: Scorer[] = [
  { side: "home", player: "Emre Yalçın", minute: 12 },
  { side: "away", player: "Can Öztürk", minute: 38, note: "pen." },
  { side: "home", player: "Mert Aydın", minute: "90+1" },
]

const STATS: MatchStat[] = [
  { label: "Topla oynama", home: 58, away: 42, unit: "%" },
  { label: "Şut", home: 14, away: 9 },
  { label: "İsabetli şut", home: 6, away: 3 },
  { label: "Korner", home: 7, away: 4 },
]

// The other matches of the round, as tickers.
const OTHERS: { home: string; away: string; score: [number, number]; status: MatchStatus; minute?: number; kickoff?: string }[] = [
  { home: "Irmakspor", away: "Sahilspor", score: [1, 1], status: "halftime" },
  { home: "Koyuncu Gençlik", away: "Tepeüstü", score: [3, 0], status: "finished" },
  { home: "Bağlarbaşı", away: "Çınaraltı SK", score: [0, 0], status: "upcoming", kickoff: "21:00" },
  { home: "Yaylaspor", away: "Ovacık", score: [0, 0], status: "postponed" },
]

// One ticker: a small local component so each row reads the same way.
function Ticker(props: { m: (typeof OTHERS)[number] }) {
  const m = props.m
  return <Scoreboard size="sm" home={m.home} away={m.away} score={m.score} status={m.status} kickoff={m.kickoff}
    labels={{ halftime: "İY", finished: "MS", postponed: "Ertelendi", upcoming: "Başlamadı" }} />
}

export function MatchCenter() {
  return <div sx={{ flex: "col", gap: 3 }} style={{ maxWidth: "40rem" }}>
    <Card title="Bölgesel Amatör Lig · 14. hafta">
      <Scoreboard home={EGE} away={DAG} score={[2, 1]} status="live" minute={90} added={3} period="2. yarı"
        scorers={SCORERS} stats={STATS} labels={{ live: "Canlı", stats: "Maç istatistikleri" }} />
    </Card>
    <div sx={{ flex: "col", gap: 2 }}>
      {OTHERS.map((m) => <Ticker m={m} />)}
    </div>
  </div>
}
