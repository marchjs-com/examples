// TournamentBracketLab: the full-featured TournamentBracket example; it uses every prop at least once.
//
// Props shown here: rounds, onMatch, highlight + setHighlight (through bind:highlight), labels (label, live, tbd, bye,
// final, semi, quarter, roundOf, match), motion and class. Also the helpers bracketFrom and matchWinner.
// Use it as a reference when you need one specific option: find the prop below, copy the line.
// TournamentBracketLab.test.tsx (next to this file) checks this example; it runs in MarchIDE's Tests tab when you save.
import { TournamentBracket, bracketFrom, matchWinner, teamOf, type BracketRound, type BracketMatch, type Team } from "march/sports"
import { Segmented, Toggle, Button } from "march/ui"

const ASL: Team = { id: "asl", name: "Aslanlar", short: "ASL", color: "brand-gold" }
const KAR: Team = { id: "kar", name: "Kartallar", short: "KRT", color: "brand-blue" }
const KUR: Team = { id: "kur", name: "Kurtlar", color: "brand-purple" }
const YUN: Team = { id: "yun", name: "Yunuslar", color: "brand-green" }
const AYI: Team = { id: "ayi", name: "Ayılar", color: "brand-orange" }
const SAH: Team = { id: "sah", name: "Şahinler", color: "brand-pink" }
const TIL: Team = { id: "til", name: "Tilkiler" }
const BOG: Team = { id: "bog", name: "Boğalar" }

// A played-out bracket: Kartallar reach the final, which is live.
const PLAYED: BracketRound[] = [
  { matches: [
    { id: "c1", a: { team: ASL, score: 2 }, b: { team: KAR, score: 3 }, winner: "b", status: "done" },
    { id: "c2", a: { team: KUR, score: 1 }, b: { team: YUN, score: 0 }, winner: "a", status: "done" },
    { id: "c3", a: { team: AYI, score: 2 }, b: { team: SAH, score: 1 }, winner: "a", status: "done" },
    { id: "c4", a: { team: TIL, score: 0 }, b: { team: BOG, score: 2 }, winner: "b", status: "done" },
  ] },
  { matches: [
    { id: "y1", a: { team: KAR, score: 2 }, b: { team: KUR, score: 1 }, winner: "a", status: "done" },
    { id: "y2", a: { team: AYI, score: 1 }, b: { team: BOG, score: 3 }, winner: "b", status: "done" },
  ] },
  { matches: [{ id: "f", a: { team: KAR, score: 1 }, b: { team: BOG, score: 1 }, status: "live" }] },
]

// Twelve names: bracketFrom makes a Round of 16 with byes for the four top seeds.
const TWELVE = ["Aslanlar", "Kartallar", "Kurtlar", "Yunuslar", "Ayılar", "Şahinler", "Tilkiler", "Boğalar", "Atmacalar", "Ceylanlar", "Kunduzlar", "Martılar"]

type Data = "played" | "twelve"

export function TournamentBracketLab() {
  // Everything the panel changes, as signals.
  let $data: Data = "played"
  let $highlight: string | null = null
  let $still = false
  let $picked = "henüz yok"
  const rounds = (): BracketRound[] => ($data === "played" ? PLAYED : bracketFrom(TWELVE))
  return <div class="lab-brk" sx={{ flex: "col", gap: 3 }}>
    <div sx={{ flex: ["row", "wrap"], gap: 2 }} style={{ alignItems: "center" }}>
      <Segmented size="sm" aria-label="Veri" bind:value={$data}
        options={[{ value: "played", label: "Oynanmış turnuva" }, { value: "twelve", label: "12 takım (bay)" }]} />
      <Button size="sm" variant="ghost" on:click={() => { $highlight = "kar" }}>Kartallar'ın yolu</Button>
      <Button size="sm" variant="ghost" on:click={() => { $highlight = null }}>Yolu temizle</Button>
      <Toggle label="Hareketsiz" bind:value={$still} />
    </div>
    <p sx={{ text: "sm", color: "muted" }}>{() => `yol: ${$highlight ?? "yok"} · seçilen: ${$picked}`}</p>
    {/* The props, group by group:
        - rounds: first round to final; a team is a name or { id, name, short, color, logo }; a match has a / b
          ({ team, score }), winner, status ("upcoming" | "live" | "done") and time.
        - onMatch(match, round): a press on a match card (every card is a button, named by labels.match).
        - highlight / bind:highlight: the team id whose road is lit; pointing at or focusing a team writes it too.
        - labels: label (the group), live, tbd (an empty slot), bye (a free pass), final / semi / quarter and
          roundOf(n) (round titles, unless a round has its own name), match(a, b) (each card's accessible name).
        - motion: false / "none": a decided slot appears without the pop, the live badge does not pulse.
        - class: our class on the root. */}
    <TournamentBracket class="lab-brk-tree" rounds={rounds} bind:highlight={$highlight} motion={() => ($still ? "none" : true)}
      onMatch={(m: BracketMatch, r: number) => {
        const a = teamOf(m.a.team)?.name ?? "?", b = teamOf(m.b.team)?.name ?? "?"
        $picked = `${a} ${m.a.score ?? "-"}–${m.b.score ?? "-"} ${b} · tur ${r + 1}${matchWinner(m) ? ` · kazanan ${matchWinner(m)?.name}` : ""}`
      }}
      labels={{
        label: "Lab turnuvası", live: "Canlı", tbd: "Belli değil", bye: "Bay geçer",
        final: "Büyük final", semi: "Yarı final", quarter: "Çeyrek final", roundOf: (n: number) => `Son ${n} turu`,
        match: (a: string, b: string) => `${a} – ${b} maçı`,
      }} />
  </div>
}
