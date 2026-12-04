import { StepSequencer, euclid, emptySequence, type SeqTrack } from "march/studio"
import { kitVoice, type KitVoice } from "march/studio/synth"
import { audioContext } from "march/audio"
import { Button } from "march/ui"

// EuclidMachine: a drum machine that writes its own grooves. euclid(pulses, steps, rotate) spreads a number of hits
// as evenly as possible over the steps, which is how many of the world's rhythms are built (3 in 8 is the tresillo,
// 5 in 8 the cinquillo). "Zar at" rolls new pulses and rotations for every row and writes the pattern (bind:pattern);
// you can still click any step. The kit is march/studio/synth's built-in one (rendered in code), made on the first Play.
// Use this pattern to generate a pattern from code and hand it to the user to edit.
const ROWS = ["kick", "snare", "hat", "rim"]

export function EuclidMachine() {
  let $beat = emptySequence(undefined, 16, 112)
  let kit: KitVoice | null = null
  const roll = () => {
    const d = JSON.parse(JSON.stringify($beat))
    for (const id of ROWS) {
      const pulses = 2 + Math.floor(Math.random() * (id === "hat" ? 9 : 5))
      // euclid gives booleans; a step's value is its velocity (0 off, 1 accent, 0.75 a normal hit)
      d.patterns.A.steps[id] = euclid(pulses, 16, Math.floor(Math.random() * 4)).map((on: boolean, i: number) => (on ? (i % 4 === 0 ? 1 : 0.75) : 0))
    }
    $beat = d
  }
  roll()
  return <div sx={{ flex: "col", gap: 3, p: 3 }}>
    <Button variant="primary" on:click={roll}>Zar at</Button>
    {/* voice: called for every hit with its row, its exact audio time and velocity; the kit voice is made on the
        first Play (onPlay), when the sequencer has just started the shared AudioContext from that press.
        parts: a small machine, no pattern slots, copy or presets: the dice are the preset here. */}
    <StepSequencer bind:pattern={$beat}
      voice={(row: SeqTrack, time: number, v: number) => kit?.(row, time, v)}
      onPlay={(on: boolean) => { if (on) kit ??= kitVoice(audioContext()) }}
      parts={{ patterns: false, chain: false, copy: false, presets: false, random: false, lane: false }} />
  </div>
}
