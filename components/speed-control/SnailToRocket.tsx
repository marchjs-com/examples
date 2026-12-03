import { SpeedControl } from "march/player"

// SnailToRocket: pick a speed and a matching racer appears.
// From a snail at 0.25x to a rocket at 3x, the emoji and its name change with the chosen rate. This shows
// SpeedControl as a plain number input (no player at all) whose value you turn into something else.
// Use this pattern when a speed selector drives your own UI instead of a media player.
// racers is sorted by the speed at which each racer takes over.
const racers = [
  { at: 0, who: "🐌", name: "Salyangoz" },
  { at: 0.75, who: "🐢", name: "Kaplumbağa" },
  { at: 1, who: "🚶", name: "Yürüyüş" },
  { at: 1.5, who: "🐇", name: "Tavşan" },
  { at: 2, who: "🐆", name: "Çita" },
  { at: 3, who: "🚀", name: "Roket" },
]

export function SnailToRocket() {
  // The chosen rate; the control writes it, the racer below reads it.
  let $rate = 1
  // The last racer whose threshold the rate has reached.
  const racer = () => [...racers].reverse().find((r) => $rate >= r.at)!
  return <div sx={{ flex: ["col", "center"], gap: 3, p: 4 }}>
    <span sx={{ text: "2xl" }}>{() => racer().who}</span>
    <strong>{() => `${racer().name} · ${$rate}×`}</strong>
    {/* No player: bind:value is the rate. presets sets the six quick buttons, and pitchToggle / smartToggle are hidden
        because there is no audio to keep in tune or to skip through. */}
    <SpeedControl bind:value={$rate} presets={[0.25, 0.75, 1, 1.5, 2, 3]} pitchToggle={false} smartToggle={false} />
  </div>
}
