import { JogWheel, PlayButton, Seekbar } from "march/player"
import { mediaPlayer } from "march/av"
import { Card } from "march/ui"

// FrameScrubber: frame-by-frame scrubbing for a video editor.
// One full turn of the wheel is one second and each detent is one frame (25 frames per second), so an arrow key steps
// exactly one frame. While the wheel is held the video pauses, and the time is shown as a timecode (minutes:seconds:frames).
// Use this pattern when the precision of a seekbar is not enough and the user needs to land on an exact frame.
const FPS = 25
const timecode = (s: number) => `${String(Math.floor(s / 60)).padStart(2, "0")}:${String(Math.floor(s % 60)).padStart(2, "0")}:${String(Math.floor((s % 1) * FPS + 1e-6)).padStart(2, "0")}`

export function FrameScrubber() {
  // A headless 12 second player standing in for the video; in your app pass the real media player.
  const player = mediaPlayer(null, { duration: 12, manager: false })
  // Counts how many times the user grabbed the wheel (onScrubStart).
  let $starts = 0
  return <Card title="Kurgu: sahne 2" subtitle={() => `Zaman kodu ${timecode(player.time())} · ${$starts} sarma`}>
    <div sx={{ flex: ["row", "wrap", "center"], gap: 4 }}>
      {/* The wheel: secondsPerTurn={1} with detents={FPS} makes one tick per frame. spin={false} keeps it still during
          playback (a frame scrubber should only move when you move it), size="sm" fits the toolbar, and format prints
          the timecode in the middle. */}
      <JogWheel player={player} secondsPerTurn={1} detents={FPS} spin={false} size="sm" label="Kare" format={timecode} onScrubStart={() => $starts++} />
      {/* The coarse controls beside the wheel: the Seekbar jumps around the clip, PlayButton plays and pauses. All three
          share the same player, so they stay in sync. */}
      <div sx={{ flex: ["col", "grow"], gap: 2 }}>
        <Seekbar player={player} />
        <PlayButton player={player} />
      </div>
    </div>
  </Card>
}
