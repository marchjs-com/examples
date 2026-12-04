import { Tuner, type NoteInfo } from "march/studio"
import { Knob } from "march/ui"
import { audioContext } from "march/audio"
import { midiToHz } from "march/av/pitch"
import { onCleanup } from "march"

// TuningPeg: tune a bağlama string by turning its peg, no instrument and no microphone needed.
// The "string" is a test tone made in code (an oscillator on march/audio's shared context) a little flat of La3. The
// Knob is the peg: turning it bends the tone up or down, and the Tuner hears it, moves its needle and lets the strobe
// stand still once the string is in tune.
// Use this pattern to feed Tuner any sound you make yourself: an AudioNode is a valid `source`.
export function TuningPeg() {
  // The peg position in cents: how far the string is from La3 (A3, 220 Hz). It starts 30 cents flat.
  let $peg = -30
  let $done = false
  const ctx = audioContext()
  // The string: a triangle wave at La3, detuned by the peg, quietly to the speakers so you hear what you tune.
  const osc = ctx?.createOscillator()
  const ear = ctx?.createGain()
  if (ctx && osc && ear) {
    osc.type = "triangle"
    osc.frequency.value = midiToHz(57)
    osc.detune.value = $peg
    ear.gain.value = 0.05
    osc.connect(ear).connect(ctx.destination)
    osc.start()
    onCleanup(() => { osc.stop(); osc.disconnect(); ear.disconnect() })
  }
  return <div sx={{ flex: "col", gap: 3, p: 3 }} style={{ maxWidth: "26rem" }}>
    {/* source: the oscillator node (march/audio reads it silently; it starts on the page's first click or key).
        Without Web Audio, a number source gives march/audio's own synthetic tone instead.
        instrument="baglama": the open strings La–Re–Sol; the nearest one is the target.
        onInTune runs once when the note has stayed within ±5 cents for a moment. parts hides the pickers. */}
    <Tuner source={osc ?? (() => 0.6)} instrument="baglama" names="solfege" parts={{ instruments: false, reference: false }}
      onInTune={(_n: NoteInfo) => { $done = true }} />
    <div sx={{ flex: ["row", "center"], gap: 3 }}>
      {/* The peg: bind:value keeps $peg; onChange glides the oscillator to the new detune (no clicks). */}
      <Knob bind:value={$peg} min={-60} max={60} bipolar label="Burgu" format={(v: number) => `${v > 0 ? "+" : ""}${v}¢`}
        onChange={(v: number) => { if (ctx && osc) osc.detune.setTargetAtTime(v, ctx.currentTime, 0.05); $done = false }} />
      <span>{() => ($done ? "Tel akortta, şimdi çal!" : "Burguyu çevir, ibreyi ortaya getir.")}</span>
    </div>
  </div>
}
