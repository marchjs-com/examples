import { StepSequencer, SEQUENCER_PRESETS, type SeqHit, type SeqTrack } from "march/studio"
import { kitVoice, type KitVoice } from "march/studio/synth"
import { audioContext } from "march/audio"
import { Card, ChoicePicker } from "march/ui"

// RhythmLesson: a page of a music-school app about Anatolian rhythms. Pick a usul (Halay 2/4, Çiftetelli 8/8, Aksak
// 9/8, Karşılama 9/8: built-in presets, rows named Düm / Tek / Ka), press Play, and the big line says what to strike
// on each step, read from onStep. Students can edit the steps to try variations. Use this pattern when the page
// around the sequencer reacts to the beat: onStep gives the step, its audio time and the hits of every step.
const USULS = ["Halay 2/4", "Çiftetelli 8/8", "Aksak 9/8", "Karşılama 9/8"]

export function RhythmLesson() {
  let $usul = USULS[2]!
  let $say = "Çal'a basın"
  let kit: KitVoice | null = null
  // The row names of the chosen preset (kick → Düm, rim → Tek, tom → Ka), to say the hits of a step.
  const names = (): Record<string, string> => Object.fromEntries((SEQUENCER_PRESETS.find((p) => p.name === $usul)?.make().tracks ?? []).map((t) => [t.id, t.name]))
  const say = (step: number, hits: SeqHit[]) => { const n = names(); $say = `${step + 1}. adım: ${hits.map((h) => n[h.row] ?? h.row).join(" + ") || "es"}` }
  return <Card sx={{ p: 4 }}>
    <div sx={{ flex: "col", gap: 3 }}>
      <ChoicePicker aria-label="Usul" options={USULS} bind:value={$usul} />
      <span role="status" sx={{ text: "xl", weight: "bold" }}>{() => $say}</span>
      {/* preset: start from a built-in pattern (its name). The machine is rebuilt when $usul changes.
          onStep: each played step with its hits ([{ row, velocity }]); onPlay: started (true) or stopped (false). */}
      {() => <StepSequencer preset={$usul}
        voice={(row: SeqTrack, time: number, v: number) => kit?.(row, time, v)}
        onPlay={(on: boolean) => { if (on) kit ??= kitVoice(audioContext()); else $say = "Durdu" }}
        onStep={(step: number, _time: number, hits: SeqHit[]) => say(step, hits)}
        parts={{ presets: false, patterns: false, chain: false, random: false }} />}
    </div>
  </Card>
}
