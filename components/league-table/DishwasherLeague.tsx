// DishwasherLeague: the smallest fun LeagueTable. The family keeps a "dishwasher league": washing the dishes is a
// win, dodging them is a loss. Press a button and watch the rows glide to their new places.
//
// What it shows:
// - rows: one row per player; points come from won / drawn / lost (3 / 1 / 0 by default) and the table sorts itself
//   by points, then goal difference, then goals for, then name.
// - goalsFor / goalsAgainst become "plates washed" and "plates left in the sink" here: any score works.
// - form: the last results as W / D / L marks (said as words to screen readers).
// - When the rows change they glide to their new rank; with reduced motion they jump (no setting needed).
// When to use it: any friendly ranking: chores, reading challenges, step counts, quiz nights.
import { LeagueTable, type LeagueRow } from "march/sports"
import { Button } from "march/ui"

const START: LeagueRow[] = [
  { team: "Annem", played: 6, won: 5, drawn: 0, lost: 1, goalsFor: 40, goalsAgainst: 6, form: ["W", "W", "L", "W", "W"] },
  { team: "Babam", played: 6, won: 3, drawn: 1, lost: 2, goalsFor: 25, goalsAgainst: 14, form: ["W", "D", "L", "W", "L"] },
  { team: "Ablam", played: 6, won: 2, drawn: 2, lost: 2, goalsFor: 18, goalsAgainst: 15, form: ["D", "W", "L", "D", "W"] },
  { team: "Ben", played: 6, won: 1, drawn: 1, lost: 4, goalsFor: 9, goalsAgainst: 30, form: ["L", "L", "D", "L", "W"] },
]

// A new evening: `name` washed (a win, 8 plates) or dodged (a loss, 8 plates left); the form keeps the last five.
const play = (rows: LeagueRow[], name: string, washed: boolean): LeagueRow[] => rows.map((r) => (r.team !== name ? r : {
  ...r, played: r.played + 1, won: r.won + (washed ? 1 : 0), lost: r.lost + (washed ? 0 : 1),
  goalsFor: r.goalsFor + (washed ? 8 : 0), goalsAgainst: r.goalsAgainst + (washed ? 0 : 8),
  form: [...(r.form ?? []), washed ? "W" : "L"].slice(-5) as LeagueRow["form"],
}))

export function DishwasherLeague() {
  let $rows: LeagueRow[] = START
  return <div sx={{ flex: "col", gap: 3 }} style={{ maxWidth: "36rem" }}>
    {/* labels: our caption (visible when set) and the column names; goals = plates here. */}
    <LeagueTable rows={() => $rows} highlight="Ben"
      labels={{ caption: "🍽️ Bulaşık ligi", team: "Kim", goals: "Tabaklar (yıkanan:kalan)", diff: "Tabak farkı" }} />
    {/* One "washed" and one "dodged" button per player, as a small local list. */}
    <div sx={{ flex: ["row", "wrap"], gap: 2 }}>
      {START.map((r) => <Button size="sm" variant="ghost" on:click={() => { $rows = play($rows, String(r.team), true) }}>{`🧽 ${r.team} yıkadı`}</Button>)}
    </div>
    <div sx={{ flex: ["row", "wrap"], gap: 2 }}>
      {START.map((r) => <Button size="sm" variant="ghost" on:click={() => { $rows = play($rows, String(r.team), false) }}>{`🙈 ${r.team} kaçtı`}</Button>)}
    </div>
  </div>
}
