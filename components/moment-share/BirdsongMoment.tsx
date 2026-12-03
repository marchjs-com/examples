import { MomentShare, PlayButton, TimeDisplay } from "march/player"
import { mediaPlayer } from "march/av"

// BirdsongMoment: a recording of morning birds. While it plays, the listener presses one button to send a friend the
// exact moment of that chirp: the shared link opens the recording at the current time.
// Use this pattern for the smallest possible share flow: a trigger button and nothing else (no time picker).
export function BirdsongMoment() {
  // A virtual 5-minute player (no audio file; the demo: source just runs the clock).
  const player = mediaPlayer({ src: "demo:birds", title: "Sabah kuşları" }, { duration: 300 })
  return <div sx={{ flex: ["row", "wrap", "center"], gap: 3, p: 3, radius: 3, shadow: 1 }}>
    {/* The usual play button and clock, so the listener can find the moment they want to share. */}
    <PlayButton player={player} variant="soft" />
    <TimeDisplay player={player} />
    {/* MomentShare opens a small share panel for the player's current time. url is the page the link points to (the
        time is appended as #t=...). trigger is the button's text ("Bu ötüşü paylaş" = "share this chirp").
        pick={false} removes the time field, so the shared moment is always exactly "now". */}
    <MomentShare player={player} url="https://ornek.test/kuslar" trigger="🐦 Bu ötüşü paylaş" pick={false} />
  </div>
}
