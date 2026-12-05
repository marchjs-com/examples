// PicnicSevens: the smallest fun LineupPitch: the family's seven-a-side picnic match. Grandma is in goal, the cousins
// are spread over three small formations, and pressing a player shows their very serious "scouting note".
//
// What it shows:
// - `players`: any number of players; the first one is the goalkeeper, the rest fill the formation's lines from the
//   back, each line from the start side. Seven players fit "2-3-1" (1 + 2 + 3 + 1).
// - `formations`: our own short list of small-sided formations; the picker above the pitch offers only these.
// - `bind:formation`: the picker writes our signal; the players glide to their new places.
// - `color`: the shirts' colour as a theme token ("brand-green").
// - `onPlayer`: called with the pressed player; we show a note for them.
// - `captain: true` puts a "C" on the shirt and says "Kaptan" in its accessible name.
// When to use it: a five- or seven-a-side league, a school team, a friends' weekly match.
import { LineupPitch, type LineupPlayer } from "march/sports"

const FAMILY: LineupPlayer[] = [
  { number: 1, name: "Nine" },
  { number: 4, name: "Dayı" },
  { number: 5, name: "Teyze" },
  { number: 6, name: "Elif" },
  { number: 8, name: "Baba", captain: true },
  { number: 7, name: "Can" },
  { number: 9, name: "Minik Ali" },
]
// A note per shirt number: the "scouting report" we show when a player is pressed.
const NOTES: Record<number, string> = {
  1: "Elleriyle her şeyi tutar; çay bardağı dahil.",
  4: "Topu taca atmayı strateji sanıyor.",
  5: "Kenarda börek dağıtırken bile pozisyon kollar.",
  6: "Hızlı; ama kelebek görünce duruyor.",
  8: "Kaptan. Kuralları her maç yeniden yazıyor.",
  7: "Çalım atmayı sever, pas vermeyi sevmez.",
  9: "5 yaşında, golü her zaman o atıyor (nedense).",
}

export function PicnicSevens() {
  let $formation = "2-3-1"
  let $note = "Bir oyuncuya bas, gözlemciyle tanış."
  return <div sx={{ flex: "col", gap: 2 }} style={{ maxWidth: "26rem" }}>
    <h3>Piknik Kupası kadrosu</h3>
    {/* formations: three seven-a-side shapes; an empty list ([]) would hide the picker.
        labels: Turkish names for the pitch (a named group) and the roles in each player's accessible name.
        Keyboard: Tab reaches one player; the arrow keys move between players; Enter or Space presses one.
        Motion: players glide to new places; motion="none" or reduced motion makes them jump. */}
    <LineupPitch players={FAMILY} bind:formation={$formation} formations={["2-3-1", "3-2-1", "3-3"]} color="brand-green"
      onPlayer={(p: LineupPlayer) => { $note = `${p.name}: ${NOTES[p.number] ?? "Notu yok."}` }}
      labels={{ label: "Piknik kadrosu", formation: "Diziliş", captain: "Kaptan", goalkeeper: "Kaleci", defender: "Defans", midfielder: "Orta saha", forward: "Forvet" }} />
    {/* role="status": the note is read out when it changes. */}
    <p sx={{ text: "sm", color: "muted" }} role="status">{() => $note}</p>
  </div>
}
