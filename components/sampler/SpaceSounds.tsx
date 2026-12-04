import { Sampler, type SamplerPad } from "march/studio"

// SpaceSounds: eight pads of silly sci-fi noises for a kids' story app. Every sound comes from the built-in kit
// (rendered in code once the pads are on screen, no files), re-tuned per pad: the "zap" an octave down becomes a
// laser cannon, the cowbell up high a robot's beep. Tap the pads, or press 1 2 3 4 / Q W E R while they have focus.
// Use this pattern for a sound toy or a board of effects: the pads are JSON, so a story can ship its own board.
const PADS: SamplerPad[] = [
  { id: "laser", sound: "zap", label: "Lazer", pitch: -12, color: "brand-pink" },
  { id: "beep", sound: "cowbell", label: "Robot", pitch: 7, color: "brand-blue" },
  { id: "warp", sound: "zap", label: "Işınlan", pitch: 5, color: "brand-purple" },
  { id: "coin", sound: "blip", label: "Yıldız", pitch: 12, color: "brand-gold" },
  { id: "boom", sound: "kick", label: "Patlama", pitch: -7, gain: 1.4, color: "brand-orange" },
  { id: "meteor", sound: "crash", label: "Meteor", pitch: -5, color: "brand-orange" },
  // mode "loop": the engine hum repeats while the pad is held; "gate": the chord stops when you let go
  { id: "engine", sound: "bass", label: "Motor", mode: "loop", pitch: -12, color: "brand-green" },
  { id: "alien", sound: "stab", label: "Uzaylı", mode: "gate", pitch: 3, color: "brand-green" },
]

export function SpaceSounds() {
  return <div sx={{ flex: "col", gap: 3, p: 4 }}>
    <span sx={{ text: "lg", weight: "bold" }}>Uzay sesleri</span>
    {/* pads: our own eight pads (label, kit sound, pitch in semitones, gain, mode, colour).
        parts={false}: only the pads, no editor and no keys switch: a toy, not a workstation.
        The engine is made on the first hit, inside that press (browsers start sound only after a gesture). */}
    <Sampler pads={PADS} parts={false} labels={{ pads: "Uzay pedleri" }} />
  </div>
}
