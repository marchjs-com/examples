// AmateurLeagueStandings: a realistic standings page for an invented amateur football league. Coloured bands mark the
// promotion, play-off and relegation places, arrows show how teams moved since last week, your own club is marked,
// and a press on a team opens its short card.
//
// What it shows:
// - Teams as { id, name, short, color }: the crest is the short name on the club's colour.
// - zones: { from, to, label, color } bands on the row edges, named in a legend under the table.
// - previous: last week's ranks (team id → rank); the arrows say "Up 2" / "Down 1" in words too.
// - highlight: our club's id; its row gets aria-current.
// - onTeam(standing): each team becomes a button; the standing has rank, points and diff ready to show.
// - A "Sade" switch (compact) keeps only rank, team, played, difference and points: handy on a phone, where the
//   detail columns also fold away by themselves.
// When to use it: sports sites, school leagues, e-sports ladders, office tournaments.
import { LeagueTable, type LeagueRow, type Standing, type Team } from "march/sports"
import { Toggle, Card } from "march/ui"

const club = (id: string, name: string, short: string, color: string): Team => ({ id, name, short, color })

const ROWS: LeagueRow[] = [
  { team: club("ege", "Egespor", "EGE", "brand-blue"), played: 14, won: 10, drawn: 2, lost: 2, goalsFor: 31, goalsAgainst: 12, form: ["W", "W", "D", "W", "W"] },
  { team: club("dag", "Dağkent FK", "DAĞ", "brand-green"), played: 14, won: 9, drawn: 3, lost: 2, goalsFor: 27, goalsAgainst: 13, form: ["W", "L", "W", "W", "D"] },
  { team: club("irm", "Irmakspor", "IRM", "brand-purple"), played: 14, won: 7, drawn: 4, lost: 3, goalsFor: 22, goalsAgainst: 16, form: ["D", "W", "W", "L", "W"] },
  { team: club("koy", "Koyuncu Gençlik", "KOY", "brand-orange"), played: 14, won: 6, drawn: 4, lost: 4, goalsFor: 20, goalsAgainst: 18, form: ["L", "D", "W", "W", "L"] },
  { team: club("bag", "Bağlarbaşı", "BAĞ", "brand-pink"), played: 14, won: 5, drawn: 3, lost: 6, goalsFor: 17, goalsAgainst: 19, form: ["W", "L", "L", "D", "W"] },
  { team: club("cin", "Çınaraltı SK", "ÇIN", "brand-gold"), played: 14, won: 4, drawn: 3, lost: 7, goalsFor: 15, goalsAgainst: 22, form: ["L", "W", "D", "L", "L"] },
  { team: club("tep", "Tepeüstü", "TEP", "brand-blue"), played: 14, won: 3, drawn: 3, lost: 8, goalsFor: 12, goalsAgainst: 25, form: ["L", "L", "W", "D", "L"] },
  { team: club("sah", "Sahilspor", "SAH", "brand-green"), played: 14, won: 2, drawn: 2, lost: 10, goalsFor: 10, goalsAgainst: 29, form: ["L", "L", "L", "D", "L"] },
]

// Last week's ranks, by team id.
const LAST_WEEK = { ege: 2, dag: 1, irm: 3, koy: 5, bag: 4, cin: 6, tep: 8, sah: 7 }

export function AmateurLeagueStandings() {
  let $compact = false
  let $team: Standing | null = null
  return <div sx={{ flex: "col", gap: 3 }}>
    <Toggle label="Sade görünüm" bind:value={$compact} />
    <LeagueTable rows={ROWS} previous={LAST_WEEK} highlight="koy" compact={() => $compact}
      zones={[
        { from: 1, to: 1, label: "Üst lige çıkar", color: "brand-green" },
        { from: 2, to: 3, label: "Play-off", color: "brand-blue" },
        { from: 8, to: 8, label: "Küme düşer", color: "danger" },
      ]}
      onTeam={(s: Standing) => { $team = s }}
      labels={{ caption: "Bölgesel Amatör Lig · 14. hafta" }} />
    {/* The team card: the standing already has rank, points and goal difference. */}
    {() => ($team ? <Card title={$team.teamInfo.name}>
      <p>{`${$team.rank}. sıra · ${$team.points} puan · averaj ${$team.diff > 0 ? "+" : ""}${$team.diff} · ${$team.won} galibiyet`}</p>
    </Card> : <p sx={{ text: "sm", color: "muted" }}>Kulüp kartı için bir takıma basın.</p>)}
  </div>
}
