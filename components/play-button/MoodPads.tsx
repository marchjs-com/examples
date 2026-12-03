import { PlayButton } from "march/player"

// Four ambient sounds. `ad` is the name (Rain, Forest, Sea, Fireplace) and `renk` a theme color token.
const PADS = [
  { ad: "Yağmur", renk: "brand-blue" },
  { ad: "Orman", renk: "success" },
  { ad: "Deniz", renk: "cat-3" },
  { ad: "Şömine", renk: "brand-orange" },
] as const

// MoodPads: four ambient-sound pads. The pad you touch plays and the others stop; the icon of the playing pad morphs
// from play to pause. Use this pattern for an exclusive choice among several play buttons that share no player:
// you hold the "who is playing" state yourself.
export function MoodPads() {
  // Reactive state: the name of the pad that is playing, or "" when none is.
  let $playing = ""
  return <div sx={{ flex: ["row", "wrap", "center"], gap: 4 }}>
    {PADS.map((p) => <div sx={{ flex: ["col", "center"], gap: 1 }}>
      {/* size="xl" soft square pads in each sound's own color. `playing` is an accessor, so a pad shows "pause" only
          while it is the chosen one; starting another pad changes $playing and this one goes back to "play" without
          any code of its own. onToggle receives the new state: on selects this pad, off clears the choice. labels
          give a distinct accessible name per pad ("Yağmur sesini çal" = play the rain sound). */}
      <PlayButton size="xl" variant="soft" shape="square" color={p.renk}
        playing={() => $playing === p.ad} onToggle={(on: boolean) => { $playing = on ? p.ad : "" }}
        labels={{ play: `${p.ad} sesini çal`, pause: `${p.ad} sesini durdur` }} />
      <small>{p.ad}</small>
    </div>)}
  </div>
}
