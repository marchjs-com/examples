// DessertCup: the smallest fun TournamentBracket. Eight Turkish desserts fight for the crown: press a match, pick the
// tastier one, and the winner pops into the next round until one dessert is champion.
//
// What it shows:
// - bracketFrom(names): builds the empty rounds of a single elimination from a plain list (teams may be just names).
// - onMatch(match, round): a press on a match card; here it opens a tiny "which one?" choice under the bracket.
// - Rounds are plain data: we copy them with the chosen winner and the winner placed in the next round's slot. A slot
//   that gets a team pops in; with reduced motion it simply appears (no setting needed).
// - Round names (Quarter-finals, Semi-finals, Final) come translated; every match card is a button for the keyboard.
// When to use it: any "this or that" vote: desserts, movies, team names, office snacks.
import { TournamentBracket, bracketFrom, type BracketRound, type BracketMatch } from "march/sports"
import { Button } from "march/ui"

const DESSERTS = ["Baklava", "Künefe", "Sütlaç", "Kazandibi", "Revani", "Aşure", "Lokum", "Tulumba"]

// Copy the rounds, mark the winner of match k in round r and put that dessert into the next round's slot.
function choose(rounds: readonly BracketRound[], r: number, k: number, side: "a" | "b"): BracketRound[] {
  const next = rounds.map((x) => ({ ...x, matches: x.matches.map((m) => ({ ...m })) }))
  const m = next[r]?.matches[k]
  if (!m) return next
  m.winner = side
  m.status = "done"
  const team = side === "a" ? m.a.team : m.b.team
  const after = next[r + 1]?.matches[Math.floor(k / 2)]
  // Match k feeds the upper slot (a) of the next match when k is even, the lower slot (b) when it is odd.
  if (after) { if (k % 2 === 0) after.a = { team }; else after.b = { team } }
  return next
}

export function DessertCup() {
  let $rounds: BracketRound[] = bracketFrom(DESSERTS)
  // The match being decided: its round and its index in that round.
  let $open: { r: number; k: number; m: BracketMatch } | null = null
  const decide = (side: "a" | "b") => {
    if (!$open) return
    $rounds = choose($rounds, $open.r, $open.k, side)
    $open = null
  }
  const champion = () => {
    const last = $rounds[$rounds.length - 1]?.matches[0]
    return last?.winner ? String(last.winner === "a" ? last.a.team : last.b.team) : null
  }
  return <div sx={{ flex: "col", gap: 3 }}>
    {/* onMatch: remember which match was pressed, if both desserts are known and it is not decided yet. */}
    <TournamentBracket rounds={() => $rounds} labels={{ label: "Tatlı kupası", tbd: "Bekleniyor" }}
      onMatch={(m: BracketMatch, r: number) => {
        const k = $rounds[r]?.matches.findIndex((x) => x.id === m.id) ?? -1
        $open = m.a.team && m.b.team && !m.winner && k >= 0 ? { r, k, m } : null
      }} />
    {/* The choice: two Buttons named after the desserts. */}
    {() => ($open ? <div sx={{ flex: ["row", "wrap", "center"], gap: 2 }}>
      <span>Hangisi daha lezzetli?</span>
      <Button on:click={() => decide("a")}>{String($open.m.a.team)}</Button>
      <Button on:click={() => decide("b")}>{String($open.m.b.team)}</Button>
    </div> : null)}
    <p sx={{ text: "lg" }} aria-live="polite">{() => (champion() ? `🏆 Şampiyon: ${champion()}!` : "Bir maça bas, kazananı seç.")}</p>
    <Button size="sm" variant="ghost" on:click={() => { $rounds = bracketFrom(DESSERTS); $open = null }}>Baştan başla</Button>
  </div>
}
