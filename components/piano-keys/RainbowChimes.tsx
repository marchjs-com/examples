import { PianoKeys } from "march/studio"
import { synth, PRESETS, type Synth } from "march/studio/synth"
import { audioContext } from "march/audio"
import { onCleanup } from "march"

// RainbowChimes: a toy glockenspiel for kids. Every key lights up in a HADİ colour (two semitones per colour), the
// notes are named Do Re Mi, and the sound is the "Glass Keys" preset of the march/studio synth, a bell-like tone.
// PianoKeys plays nothing itself: its onNoteOn / onNoteOff go to the synth. Use this pattern for any playful
// keyboard: a music game, a sound toy, a children's app.
export function RainbowChimes() {
  // The synth is made on the first key, inside that press: browsers only start sound after a gesture, and before it
  // there is nothing to make (no AudioContext). audioContext() is March's shared context (null without Web Audio).
  let bells: Synth | null = null
  const ring = (): Synth | null => {
    const ctx = audioContext()
    if (!ctx) return null
    if (ctx.state === "suspended") void ctx.resume()
    return (bells ??= synth(ctx, PRESETS["Glass Keys"]))
  }
  // Stop every note and let the audio nodes go when the example goes away.
  onCleanup(() => bells?.dispose())
  return <div sx={{ flex: "col", gap: 3, p: 4 }}>
    <span sx={{ text: "lg", weight: "bold" }}>Gökkuşağı çanları</span>
    {/* from / to: one octave and a half from middle C (notes as names or MIDI numbers).
        colors="rainbow": a pressed key glows in its own colour instead of the accent.
        noteLabels: a name on every white key; nameStyle="solfege" writes them Do Re Mi.
        size="lg": long keys that small fingers hit easily.
        computerKeys: A S D F… play while the keyboard has focus (Z / X change the octave). */}
    <PianoKeys from="C4" to="G5" colors="rainbow" noteLabels nameStyle="solfege" size="lg" computerKeys
      labels={{ keyboard: "Çan klavyesi" }}
      onNoteOn={(note, velocity) => ring()?.noteOn(note, velocity)}
      onNoteOff={(note) => bells?.noteOff(note)} />
    <span sx={{ text: "sm", color: "muted" }}>Tuşa bas ya da sürükle: her nota kendi rengiyle parlar.</span>
  </div>
}
