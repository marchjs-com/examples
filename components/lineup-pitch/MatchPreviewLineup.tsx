// MatchPreviewLineup: a real "match preview" screen: the starting eleven announced an hour before kick-off, a tab for
// each team, and a player card under the pitch for the selected player (position, age, goals this season).
//
// What it shows:
// - Two LineupPitch instances side by side in a Segmented switch: each team has its own players, formation and shirt
//   colour (`color`), and the formation picker is hidden (formations={[]}) because the lineup is announced, not chosen.
// - `bind:selected`: the selected shirt number is ours; the card below reads it. Pressing the same player again
//   clears the selection (null) and the card goes away.
// - The default (not editable) behaviour: pressing a player selects it, it does not swap.
// - `labels.player(p, role)`: our own accessible name for every shirt ("9 numara Kerem Aksoy, Forvet").
// When to use it: match previews, a club's match day page, a fantasy-league team page.
import { LineupPitch, type LineupPlayer } from "march/sports"
import { Card, Segmented, Badge } from "march/ui"

// A player with the extra facts our card shows; LineupPitch only reads number, name and captain.
interface Pro extends LineupPlayer { pos: string; age: number; goals: number }

const HOME: Pro[] = [
  { number: 1, name: "Barış Ateş", pos: "Kaleci", age: 29, goals: 0 },
  { number: 2, name: "Onur Kılıç", pos: "Sağ bek", age: 24, goals: 1 },
  { number: 4, name: "Serkan Ilgaz", pos: "Stoper", age: 31, goals: 2, captain: true },
  { number: 5, name: "Emre Duru", pos: "Stoper", age: 27, goals: 0 },
  { number: 3, name: "Alper Gök", pos: "Sol bek", age: 22, goals: 1 },
  { number: 6, name: "Volkan Er", pos: "Ön libero", age: 28, goals: 1 },
  { number: 8, name: "Taner Uz", pos: "Orta saha", age: 25, goals: 3 },
  { number: 10, name: "Cem Arı", pos: "On numara", age: 23, goals: 6 },
  { number: 7, name: "Kaan Sel", pos: "Sağ kanat", age: 21, goals: 4 },
  { number: 9, name: "Kerem Aksoy", pos: "Santrfor", age: 26, goals: 11 },
  { number: 11, name: "Ozan Bey", pos: "Sol kanat", age: 24, goals: 5 },
]
const AWAY: Pro[] = [
  { number: 1, name: "Murat Kaya", pos: "Kaleci", age: 33, goals: 0, captain: true },
  { number: 2, name: "Deniz Ak", pos: "Sağ bek", age: 26, goals: 0 },
  { number: 5, name: "Hakan Toy", pos: "Stoper", age: 29, goals: 1 },
  { number: 4, name: "Sinan Oral", pos: "Stoper", age: 30, goals: 2 },
  { number: 3, name: "Umut Can", pos: "Sol bek", age: 23, goals: 0 },
  { number: 7, name: "Efe Kurt", pos: "Sağ orta", age: 22, goals: 3 },
  { number: 6, name: "Tolga Ün", pos: "Orta saha", age: 27, goals: 1 },
  { number: 8, name: "İlker Tan", pos: "Orta saha", age: 25, goals: 2 },
  { number: 11, name: "Berk Yalın", pos: "Sol orta", age: 21, goals: 4 },
  { number: 9, name: "Yusuf Ay", pos: "Forvet", age: 28, goals: 9 },
  { number: 10, name: "Arda Coşkun", pos: "Forvet", age: 24, goals: 7 },
]

// One team's pitch and its player card. A small local component, used twice.
function TeamLineup(props: { players: Pro[]; formation: string; color: string; name: string }) {
  let $selected: number | null = null
  const picked = (): Pro | undefined => props.players.find((p) => p.number === $selected)
  return <div sx={{ flex: "col", gap: 2 }}>
    {/* formations={[]}: no picker; the announced formation is shown in the pitch's accessible name.
        bind:selected: the shirt number of the pressed player, or null. */}
    <LineupPitch players={props.players} formation={props.formation} formations={[]} color={props.color} bind:selected={$selected}
      labels={{
        label: `${props.name} ilk 11`, captain: "Kaptan", goalkeeper: "Kaleci", defender: "Defans", midfielder: "Orta saha", forward: "Forvet",
        player: (p: LineupPlayer, role: string) => `${p.number} numara ${p.name}, ${role}${p.captain ? ", Kaptan" : ""}`,
      }} />
    {() => {
      const p = picked()
      return p
        ? <div sx={{ flex: ["row", "wrap"], gap: 2 }} style={{ alignItems: "center" }}>
            <strong>{`${p.number} · ${p.name}`}</strong>
            <Badge>{p.pos}</Badge>
            <Badge tone="info">{`${p.age} yaş`}</Badge>
            <Badge tone="success">{`${p.goals} gol`}</Badge>
          </div>
        : <p sx={{ text: "sm", color: "muted" }}>Ayrıntı için bir oyuncuya basın.</p>
    }}
  </div>
}

export function MatchPreviewLineup() {
  let $side = "home"
  return <div style={{ maxWidth: "30rem" }}>
    <Card title="Limanspor – Dağ Gücü · İlk 11'ler">
      <div sx={{ flex: "col", gap: 3 }}>
        <Segmented size="sm" aria-label="Takım" bind:value={$side}
          options={[{ value: "home", label: "Limanspor · 4-2-3-1" }, { value: "away", label: "Dağ Gücü · 4-4-2" }]} />
        {/* Each team is its own pitch, drawn when its tab is chosen (so each keeps its own selection state). */}
        {() => ($side === "home"
          ? <TeamLineup players={HOME} formation="4-2-3-1" color="brand-blue" name="Limanspor" />
          : <TeamLineup players={AWAY} formation="4-4-2" color="brand-orange" name="Dağ Gücü" />)}
      </div>
    </Card>
  </div>
}
