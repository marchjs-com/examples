// SchoolCupBracket: a realistic tournament page. The inter-school football cup is in its semi-finals: the quarter
// results are in, one semi-final is live, the final has a kick-off time. Pick a school to light its road through the
// rounds; press a match to read its details.
//
// What it shows:
// - Teams as objects { id, name, short, color }: the crest is the short name on the team's colour (no images needed).
// - Match data: a / b with scores, winner ("a" / "b"), status ("done", "live", "upcoming") and a time for later ones.
//   The live match gets a pulsing "Canlı" badge (still with reduced motion).
// - bind:highlight: the school whose road is lit; our chips set it, and pointing at or focusing a team does too.
// - onMatch(match, round): our detail card under the bracket.
// - On a phone the bracket scrolls sideways and keeps its shape.
// When to use it: school and company tournaments, e-sports cups, quiz nights.
import { TournamentBracket, matchWinner, teamOf, type BracketRound, type BracketMatch, type Team } from "march/sports"
import { Button, Card } from "march/ui"

const T: Record<string, Team> = {
  ata: { id: "ata", name: "Atatepe Lisesi", short: "ATA", color: "brand-blue" },
  den: { id: "den", name: "Denizli Koleji", short: "DEN", color: "brand-orange" },
  kar: { id: "kar", name: "Karaçam Lisesi", short: "KAR", color: "brand-green" },
  yil: { id: "yil", name: "Yıldız Fen", short: "YIL", color: "brand-purple" },
  mer: { id: "mer", name: "Merkez Anadolu", short: "MER", color: "brand-pink" },
  gol: { id: "gol", name: "Gölbaşı Lisesi", short: "GÖL", color: "brand-gold" },
  ser: { id: "ser", name: "Serince Koleji", short: "SER", color: "brand-blue" },
  ova: { id: "ova", name: "Ovacık Lisesi", short: "OVA", color: "brand-orange" },
}

// Quarter-finals are done; one semi is finished, the other is live; the final waits.
const ROUNDS: BracketRound[] = [
  { matches: [
    { id: "q1", a: { team: T.ata, score: 3 }, b: { team: T.den, score: 1 }, winner: "a", status: "done" },
    { id: "q2", a: { team: T.kar, score: 0 }, b: { team: T.yil, score: 2 }, winner: "b", status: "done" },
    { id: "q3", a: { team: T.mer, score: 2 }, b: { team: T.gol, score: 2 }, winner: "a", status: "done" },
    { id: "q4", a: { team: T.ser, score: 1 }, b: { team: T.ova, score: 4 }, winner: "b", status: "done" },
  ] },
  { matches: [
    { id: "s1", a: { team: T.ata, score: 1 }, b: { team: T.yil, score: 0 }, winner: "a", status: "done" },
    { id: "s2", a: { team: T.mer, score: 1 }, b: { team: T.ova, score: 1 }, status: "live" },
  ] },
  { matches: [{ id: "f", a: { team: T.ata }, b: { team: null }, status: "upcoming", time: "Cmt 14:00" }] },
]

const STATUS: Record<string, string> = { done: "Bitti", live: "Oynanıyor", upcoming: "Oynanacak" }

export function SchoolCupBracket() {
  let $school: string | null = "ata"
  let $match: BracketMatch | null = null
  // The detail line of a match: "Atatepe Lisesi 3 – 1 Denizli Koleji · Bitti · kazanan Atatepe Lisesi".
  const detail = (m: BracketMatch) => {
    const a = teamOf(m.a.team)?.name ?? "?", b = teamOf(m.b.team)?.name ?? "?"
    const w = matchWinner(m)
    return `${a} ${m.a.score ?? "-"} – ${m.b.score ?? "-"} ${b} · ${STATUS[m.status ?? "upcoming"]}${m.time ? ` · ${m.time}` : ""}${w ? ` · kazanan ${w.name}` : ""}`
  }
  return <div sx={{ flex: "col", gap: 3 }}>
    {/* The school chips: each sets bind:highlight to that school's id. */}
    <div sx={{ flex: ["row", "wrap"], gap: 1 }}>
      {Object.values(T).map((t) => <Button size="sm" variant="ghost" on:click={() => { $school = t.id }}>{t.short ?? t.name}</Button>)}
      <Button size="sm" variant="ghost" on:click={() => { $school = null }}>Hiçbiri</Button>
    </div>
    <TournamentBracket rounds={ROUNDS} bind:highlight={$school} onMatch={(m: BracketMatch) => { $match = m }}
      labels={{ label: "Liseler arası futbol kupası", live: "Canlı", tbd: "Yarı final kazananı" }} />
    {/* Our detail card for the pressed match. */}
    {() => ($match ? <Card title="Maç ayrıntısı"><p>{detail($match)}</p></Card>
      : <p sx={{ text: "sm", color: "muted" }}>Ayrıntı için bir maça basın.</p>)}
  </div>
}
