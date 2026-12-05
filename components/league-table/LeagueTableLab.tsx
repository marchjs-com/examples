// LeagueTableLab: the full-featured LeagueTable example; it uses every prop at least once.
//
// Props shown here: rows, points, sort, zones, highlight, previous, form, compact, onTeam, labels (caption, rank, team,
// played, won, drawn, lost, goals, diff, points, form, up, down, result), motion and class. Also the standings helper.
// Use it as a reference when you need one specific option: find the prop below, copy the line.
// LeagueTableLab.test.tsx (next to this file) checks this example; it runs in MarchIDE's Tests tab when you save.
import { LeagueTable, standings, type LeagueRow, type Standing } from "march/sports"
import { Segmented, Toggle, Button } from "march/ui"

// Chosen so the points system matters: Aslanlar win or lose (5-0-5), Kartallar draw a lot (3-5-2).
// With 3 / 1 / 0 Aslanlar lead (15 to 14); with 2 / 1 / 0 Kartallar do (11 to 10).
const ROWS: LeagueRow[] = [
  { team: { id: "asl", name: "Aslanlar", color: "brand-gold" }, played: 10, won: 5, drawn: 0, lost: 5, goalsFor: 14, goalsAgainst: 12, form: ["W", "L", "W", "L", "W"] },
  { team: { id: "kar", name: "Kartallar", color: "brand-blue" }, played: 10, won: 3, drawn: 5, lost: 2, goalsFor: 11, goalsAgainst: 9, form: ["D", "D", "W", "D", "L"] },
  { team: { id: "kur", name: "Kurtlar", color: "brand-purple" }, played: 10, won: 3, drawn: 3, lost: 4, goalsFor: 10, goalsAgainst: 12, form: ["L", "W", "D", "W", "L"] },
  { team: { id: "yun", name: "Yunuslar", color: "brand-green" }, played: 10, won: 2, drawn: 3, lost: 5, goalsFor: 8, goalsAgainst: 13, form: ["L", "D", "L", "W", "D"] },
  { team: { id: "ayi", name: "Ayılar", color: "brand-orange" }, played: 10, won: 2, drawn: 2, lost: 6, goalsFor: 7, goalsAgainst: 14, form: ["L", "L", "D", "W", "L"] },
]

// Last week's ranks: Aslanlar and Yunuslar went up one, Kartallar and Ayılar down one.
const PREVIOUS = { asl: 2, kar: 1, kur: 3, yun: 5, ayi: 4 }

// One more round: Ayılar win big, Yunuslar lose; the rows glide to their new places.
const nextRound = (rows: LeagueRow[]): LeagueRow[] => rows.map((r) => {
  const id = typeof r.team === "string" ? r.team : r.team.id
  if (id === "ayi") return { ...r, played: r.played + 1, won: r.won + 1, goalsFor: r.goalsFor + 4, form: [...(r.form ?? []), "W"].slice(-5) as LeagueRow["form"] }
  if (id === "yun") return { ...r, played: r.played + 1, lost: r.lost + 1, goalsAgainst: r.goalsAgainst + 4, form: [...(r.form ?? []), "L"].slice(-5) as LeagueRow["form"] }
  return r
})

type Pts = "310" | "210"

export function LeagueTableLab() {
  // Everything the panel changes, as signals.
  let $rows: LeagueRow[] = ROWS
  let $pts: Pts = "310"
  let $byName = false
  let $form = true
  let $compact = false
  let $still = false
  let $picked = "henüz yok"
  const points = (): [number, number, number] => ($pts === "310" ? [3, 1, 0] : [2, 1, 0])
  // standings(): the same sorted rows the table draws, for our own line (the leader).
  const leader = () => standings($rows, points())[0]?.teamInfo.name ?? "-"
  return <div class="lab-league" sx={{ flex: "col", gap: 3 }}>
    <div sx={{ flex: ["row", "wrap"], gap: 2 }} style={{ alignItems: "center" }}>
      <Segmented size="sm" aria-label="Puan sistemi" bind:value={$pts} options={[{ value: "310", label: "3-1-0" }, { value: "210", label: "2-1-0" }]} />
      <Toggle label="Ada göre" bind:value={$byName} />
      <Toggle label="Form" bind:value={$form} />
      <Toggle label="Sade" bind:value={$compact} />
      <Toggle label="Hareketsiz" bind:value={$still} />
      <Button size="sm" variant="ghost" on:click={() => { $rows = nextRound($rows) }}>Sonraki hafta</Button>
      <Button size="sm" variant="ghost" on:click={() => { $rows = ROWS }}>Sıfırla</Button>
    </div>
    <p sx={{ text: "sm", color: "muted" }}>{() => `lider: ${leader()} · seçilen: ${$picked}`}</p>
    {/* The props, group by group:
        - rows: { team, played, won, drawn, lost, goalsFor, goalsAgainst, points?, form? }; team is a name or
          { id, name, short, color, logo }. points: [win, draw, loss] (default 3 / 1 / 0).
        - sort(a, b): your own order of two standings (default: points, difference, goals for, name).
        - zones: { from, to, label, color } bands with a legend. highlight: a team id or name (aria-current).
        - previous: last ranks by team id; arrows show moves, named by labels.up / labels.down.
        - form: the last-five column (default: on when rows have form). compact: rank, team, played, diff, points.
        - onTeam(standing): makes each team a button.
        - labels: caption (shown when set) and every column name; result(r) says W / D / L as words.
        - motion: false / "none": rows jump instead of gliding; reduced motion does the same.
        - class: our class on the root. */}
    <LeagueTable class="lab-league-table" rows={() => $rows} points={points}
      sort={(a: Standing, b: Standing) => ($byName ? a.teamInfo.name.localeCompare(b.teamInfo.name, "tr") : b.points - a.points || b.diff - a.diff || b.goalsFor - a.goalsFor)}
      zones={[{ from: 1, to: 1, label: "Şampiyon", color: "brand-gold" }, { from: 5, to: 5, label: "Düşme hattı", color: "danger" }]}
      highlight="kar" previous={PREVIOUS} form={() => $form} compact={() => $compact} motion={() => ($still ? "none" : true)}
      onTeam={(s: Standing) => { $picked = `${s.teamInfo.name} · ${s.rank}. sıra · ${s.points} puan` }}
      labels={{
        caption: "Lab ligi", rank: "Sıra", team: "Takım", played: "Oynanan", won: "Galibiyet", drawn: "Beraberlik",
        lost: "Yenilgi", goals: "Goller", diff: "Averaj", points: "Puan", form: "Son 5",
        up: (n: number) => `${n} sıra yükseldi`, down: (n: number) => `${n} sıra düştü`,
        result: (r: "W" | "D" | "L") => (r === "W" ? "Galibiyet" : r === "D" ? "Beraberlik" : "Yenilgi"),
      }} />
  </div>
}
