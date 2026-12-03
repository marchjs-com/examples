import { TimedComments, PlayButton } from "march/player"
import { mediaPlayer } from "march/av"

// A smooth hill of heights (0–1) used as a stand-in waveform behind the pins.
const SKY = Array.from({ length: 80 }, (_, i) => 0.15 + 0.8 * Math.sin((i / 80) * Math.PI) ** 2)

// SunsetTimelapse: a sunset time-lapse where someone said something at every colour change. While it plays the
// comments pop up on their own when the video reaches them. Use this pattern for a read-only, story-like track of
// remarks along a timeline (no input field, since `me` is not given).
export function SunsetTimelapse() {
  // A 60-second demo player; manager: false keeps it independent of other players on the page.
  const player = mediaPlayer({ src: "demo:gunbatimi", title: "Gün batımı" }, { duration: 60, manager: false })
  // Four comments with a time in seconds, text and author. `as const` keeps each colour a literal theme token.
  const comments = [
    { time: 8, text: "Altın saat başlıyor ☀️", name: "Işık" },
    { time: 24, text: "Bu turuncu!", name: "Deniz", color: "brand-orange" as const },
    { time: 38, text: "Pembe bulutlar 🌸", name: "Bulut", color: "brand-pink" as const },
    { time: 52, text: "Ve gece mavisi", name: "Gece", color: "brand-blue" as const },
  ]
  return <div sx={{ flex: "col", gap: 2 }}>
    {/* A soft play button bound to the player. */}
    <PlayButton player={player} size="sm" variant="soft" />
    {/* peaks draw the waveform band under the pins; size="lg" makes the track and pins bigger. The player drives
        the playhead, and each comment pops up while playback passes its time. */}
    <TimedComments player={player} comments={comments} peaks={SKY} size="lg" />
  </div>
}
