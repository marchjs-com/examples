import { ListenTogether, PlayButton } from "march/player"
import { mediaPlayer } from "march/av"

// BreatheTogether: a shared breathing exercise. Open this example in two tabs: the circle grows and shrinks at the
// same moment in both (4 seconds in, 4 seconds out), because both tabs follow one shared player clock.
// The user presses play once, and everyone in the "nefes" room breathes in step with the host's timeline.
// Use this pattern when the shared thing is not media at all but a clock: any animation derived from player.time()
// stays in sync across listeners for free, with no extra networking code of your own.
export function BreatheTogether() {
  // A virtual player: duration 600 s and manager: false (it does not register with the global player manager, so it
  // never pauses or ducks other players on the page). There is no real audio; only its time() runs.
  const player = mediaPlayer({ src: "demo:nefes", title: "Birlikte nefes" }, { duration: 600, manager: false })
  // A pure function of the clock: an 8-second cycle mapped to a 0.6-1.0 scale with a sine curve. Because it depends
  // only on player.time(), two synced players always draw the same frame.
  const scale = () => { const p = (player.time() % 8) / 8; return 0.6 + 0.4 * Math.sin(p * Math.PI) }
  return <div sx={{ flex: ["col", "center"], gap: 3 }}>
    {/* The circle: functions as attribute values (r, fill-opacity) are re-evaluated whenever player.time() ticks, so
        only these two attributes update. aria-hidden because the text below carries the meaning for screen readers. */}
    <svg viewBox="0 0 100 100" width="144" height="144" aria-hidden="true">
      <circle cx="50" cy="50" r={() => 20 + scale() * 28} fill="var(--m-primary)" fill-opacity={() => 0.4 + scale() * 0.5} />
    </svg>
    {/* The first half of each 8-second cycle says "breathe in", the second half "breathe out"
        ("Nefes al…" / "Nefes ver…"). */}
    <small>{() => ((player.time() % 8) < 4 ? "Nefes al…" : "Nefes ver…")}</small>
    {/* Play / pause for the shared clock. */}
    <PlayButton player={player} />
    {/* The sync panel. room="nefes" joins every tab that uses the same room name (the default transport is the browser
        itself, so two tabs of one browser are enough to try it). name is what the other listener sees. reactions are
        the emoji buttons. invite={false} hides the invite link and hostControls={false} hides the "only the host
        controls" switch: in this exercise nobody is in charge, everyone just breathes. */}
    <ListenTogether player={player} room="nefes" name="Nefes arkadaşı" reactions={["🌿", "💙"]} invite={false} hostControls={false} />
  </div>
}
