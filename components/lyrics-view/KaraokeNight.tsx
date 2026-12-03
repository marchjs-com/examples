import { LyricsView } from "march/player"
import { Button } from "march/ui"
import { onFrame } from "march/motion"
import { onCleanup } from "march"

// The song, as LRC text: one `[minutes:seconds.hundredths]` stamp per line, and the last empty stamp closes the final
// line. There are no word times, so LyricsView spreads each line's duration over its Turkish syllables on its own.
const LRC = `[00:00.50]Mikrofon sende, sahne senin
[00:04.50]Bir nota tut, bırakma hemen
[00:08.50]Işıklar yanar, salon susar
[00:12.50]Şarkı biter, alkış kalır
[00:16.50]`

// KaraokeNight: a karaoke screen. One big line shows at a time and a bouncing ball hops from syllable to syllable as
// the line is sung. The user presses the button to start or pause the song, and can click a line to jump there.
// Use this pattern for a sing-along view where the lyrics are plain LRC text and you have no audio player to read from.
export function KaraokeNight() {
  // Reactive state: $t is the song clock in seconds (LyricsView reads it through `time`), $on says whether it runs.
  let $t = 0
  let $on = false
  // A frame loop stands in for a real player: while $on, add the frame time (ms to s) and loop after 17 seconds.
  // onCleanup stops the loop when this component is removed.
  onCleanup(onFrame((_now, dt) => { if ($on) $t = ($t + dt / 1000) % 17 }))
  // The dark gradient is plain inline style: karaoke looks best on a stage-like background.
  return <div sx={{ flex: "col", gap: 3, p: 4, radius: "lg" }} style={{ background: "linear-gradient(135deg, #1c1036, #3b1366 55%, #0e2a4a)", color: "#fff" }}>
    {/* text: raw LRC, parsed for you. time is an accessor (a function) that returns the current second, and onSeek
        gets the second of a line the user clicks, so the clock jumps there. look="single" shows only the current line
        and cross-fades to the next; animation="ball" is the bouncing-ball karaoke effect; size="lg" makes the text big. */}
    <LyricsView text={LRC} time={() => $t} onSeek={(s: number) => { $t = s }} look="single" animation="ball" size="lg" />
    {/* Start / pause: flips $on. The label is a function so it re-renders when $on changes (the two labels mean "Pause" and "Start"
        in Turkish). */}
    <Button on:click={() => { $on = !$on }}>{() => ($on ? "⏸ Ara ver" : "🎤 Başla")}</Button>
  </div>
}
