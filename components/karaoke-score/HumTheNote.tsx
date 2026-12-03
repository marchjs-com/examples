import { KaraokeScore } from "march/player"
import { Button } from "march/ui"
import { demoSinger, parseNoteTrack } from "march/av/pitch"
import { onFrame } from "march/motion"
import { onCleanup } from "march"

// HumTheNote: "hold that note". Four long notes of two seconds each; hum, and let your line sit on the bar. There is no
// song and there are no lyrics, only the note lane and the streak flame. If you have no microphone, the "Bana göster"
// (show me) button lets an imaginary singer sing for you.
// Use this pattern for a singing exercise or a tuner game: KaraokeScore needs only notes, a clock and a pitch source.

// A note track written as text: "bpm 60" sets one beat per second, "@1" starts at beat 1, "C4:2" is the note C4 held
// for 2 beats and "r:1" is a one beat rest.
const NOTES = parseNoteTrack("bpm 60\n@1 C4:2 E4:2 G4:2 C5:2 r:1 G4:2 E4:2 C4:3")

export function HumTheNote() {
  // Reactive state: our own clock in seconds, and whether it is running.
  let $t = 0
  let $on = false
  // demoSinger is a pretend singer: it follows the notes with a 12 cent error and no misses, and works as a pitch source.
  const singer = demoSinger({ notes: NOTES, time: () => $t, cents: 12, miss: 0 })
  // onFrame runs on every animation frame with the milliseconds since the last one; while running, advance the clock,
  // and stop after 19 seconds (the end of the track). onCleanup removes the frame hook when this component goes away.
  onCleanup(onFrame((_now, dt) => { if ($on) $t += dt / 1000; if ($t > 19) { $on = false } }))
  // Start from the beginning; with demo=true the pretend singer sings, otherwise it is stopped and the real
  // microphone (asked for by the component itself) is used.
  const start = (demo: boolean) => { $t = 0; $on = true; if (demo) singer.start?.(); else singer.stop?.() }
  return <div sx={{ flex: "col", gap: 3, p: 4, radius: "lg" }} style={{ background: "linear-gradient(160deg, #0f172a, #312e81)", color: "#fff", "--m-ks-lane-h": "14rem" }}>
    {/* - notes + time: the track and our clock (a function, so it is read again on every change).
        - source: where the pitch comes from; here the pretend singer. window={5}: show 5 seconds of notes at once.
        - difficulty="easy": a wide tolerance around each note.
        - lyrics, counter, summary, startButton set to false: switch those parts off, leaving the lane and the streak. */}
    <KaraokeScore notes={NOTES} time={() => $t} source={singer} window={5} difficulty="easy" lyrics={false}
      counter={false} summary={false} startButton={false} />
    <div sx={{ flex: ["row", "wrap"], gap: 2 }}>
      <Button variant="primary" on:click={() => start(false)}>Başla</Button>
      <Button variant="ghost" on:click={() => start(true)}>Bana göster</Button>
    </div>
  </div>
}
