// BackyardDerby: the smallest fun Scoreboard. The cats and the dogs of the street play in the back garden; you are
// the referee: press "Gol!" for a side and the digits roll, the scoring side flashes and the scorer is listed.
//
// What it shows:
// - home / away: teams as { id, name, short, color } so the crests are coloured letters (no images).
// - score: [home, away]; a higher number rolls in (CountRoll) and flashes that side.
// - minute: the match minute ("23'"); status="live" adds the pulsing "Canlı" badge.
// - scorers: { side, player, minute } under each side.
// - With reduced motion the digits change at once and nothing flashes or pulses (no setting needed).
// When to use it: any playful two-sided score: a board game night, a class quiz, a ping-pong table.
import { Scoreboard, type Scorer } from "march/sports"
import { Button } from "march/ui"

const CATS = { id: "kedi", name: "Kediler", short: "🐱", color: "brand-orange" }
const DOGS = { id: "kopek", name: "Köpekler", short: "🐶", color: "brand-blue" }

// Who scores: a random player from each side's squad.
const PLAYERS = { home: ["Pamuk", "Tekir", "Duman"], away: ["Karabaş", "Fındık", "Zeytin"] }

export function BackyardDerby() {
  let $score: [number, number] = [0, 0]
  let $minute = 1
  let $scorers: Scorer[] = []
  // A goal: one more for that side, a scorer with the current minute, and the clock moves on.
  const goal = (side: "home" | "away") => {
    const list = PLAYERS[side]
    const player = list[Math.floor(Math.random() * list.length)] ?? "?"
    $score = side === "home" ? [$score[0] + 1, $score[1]] : [$score[0], $score[1] + 1]
    $scorers = [...$scorers, { side, player, minute: $minute }]
    $minute = Math.min(90, $minute + 7)
  }
  return <div sx={{ flex: "col", gap: 3 }} style={{ maxWidth: "34rem" }}>
    <Scoreboard home={CATS} away={DOGS} score={() => $score} minute={() => $minute} status="live"
      period="Bahçe kupası" scorers={() => $scorers} labels={{ live: "Canlı" }} />
    <div sx={{ flex: ["row", "wrap", "center"], gap: 2 }}>
      <Button on:click={() => goal("home")}>🐱 Gol!</Button>
      <Button on:click={() => goal("away")}>🐶 Gol!</Button>
      <Button variant="ghost" on:click={() => { $score = [0, 0]; $scorers = []; $minute = 1 }}>Yeni maç</Button>
    </div>
  </div>
}
