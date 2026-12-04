import { Synth } from "march/studio"
import { synth, PRESETS, normalizePatch, type Synth as SynthEngine } from "march/studio/synth"
import { musicClock, type MusicClock } from "march/studio/clock"
import { audioContext } from "march/audio"
import { Button } from "march/ui"
import { onCleanup } from "march"

// ArpeggioToy: an arpeggiator that never stops, and a panel to sculpt its sound while it plays.
// The notes come from march/studio/clock (a sample-accurate scheduler: each note is handed to Web Audio slightly
// ahead with its exact time) and play on our own synth() from march/studio/synth. The Synth panel only edits the
// patch (bind:patch); onPatchChange sends each change to the engine, so turning the cutoff knob is heard at once.
// Use this pattern when the notes come from code (a sequencer, a game, a generator) and the user shapes the sound.
const NOTES = [48, 55, 60, 63, 67, 72, 67, 63]   // C minor, up and down

export function ArpeggioToy() {
  let $patch = normalizePatch({ ...PRESETS["Pluck"], name: "Pluck" })
  let $on = false
  let eng: SynthEngine | null = null
  let clock: MusicClock | null = null
  const toggle = () => {
    if (clock && $on) { clock.stop(); $on = false; return }
    // Made on the first press (the gesture that lets the browser start sound); kept for the next presses.
    const ctx = audioContext()
    if (!ctx) return
    void ctx.resume()
    eng ??= synth(ctx, $patch)
    if (!clock) {
      clock = musicClock(ctx, { bpm: 132 })
      // `time` is audio time: start each note AT it and end it a little before the next step.
      clock.onStep((step, time) => {
        const n = NOTES[step % NOTES.length]!
        eng?.noteOn(n, step % 4 === 0 ? 1 : 0.7, time)
        eng?.noteOff(n, time + clock!.stepDuration() * 0.8)
      })
    }
    clock.start()
    $on = true
  }
  onCleanup(() => { clock?.dispose(); eng?.dispose() })
  return <div sx={{ flex: "col", gap: 3, p: 3 }}>
    <Button variant="primary" on:click={toggle}>{() => ($on ? "Durdur" : "Arpeji başlat")}</Button>
    {/* parts: only the sections that shape this sound (no keyboard: the clock plays the notes).
        onPatchChange: every edit, as the full patch; the engine takes it live. */}
    <Synth bind:patch={$patch} parts={["presets", "filter", "envelopes", "lfo"]} keys={false}
      onPatchChange={(p) => eng?.set(p)} labels={{ synth: "Arpej sesi" }} />
  </div>
}
