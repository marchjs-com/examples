import { PianoKeys } from "march/studio"
import { synth, PRESETS, type Synth } from "march/studio/synth"
import { audioContext } from "march/audio"
import { Button, Card, ChoicePicker } from "march/ui"
import { onCleanup } from "march"

// ChordTrainer: one lesson of a music-school app. The chord to learn is marked on the keys (highlight); "Dinle" plays
// it and shows the keys pressed from outside (active); the student then plays it, and the card says when every note
// of the chord is held at once. Use this pattern for lessons, tuners and anything that shows notes the user did not
// press: highlight marks, active presses, onNoteOn / onNoteOff tell you what the user does.
const CHORDS: Record<string, number[]> = { "Do majör": [60, 64, 67], "La minör": [57, 60, 64], "Sol majör": [55, 59, 62] }

export function ChordTrainer() {
  let $chord = "Do majör"
  let $held: number[] = []   // what the student holds now
  let $demo: number[] = []   // the notes "Dinle" is playing
  let piano: Synth | null = null
  const engine = (): Synth | null => {
    const ctx = audioContext()
    if (!ctx) return null
    if (ctx.state === "suspended") void ctx.resume()
    return (piano ??= synth(ctx, PRESETS["Glass Keys"]))
  }
  onCleanup(() => piano?.dispose())
  const listen = () => {
    const notes = CHORDS[$chord] ?? []
    notes.forEach((n) => engine()?.noteOn(n, 0.7))
    $demo = notes
    setTimeout(() => { notes.forEach((n) => piano?.noteOff(n)); $demo = [] }, 1200)
  }
  const done = () => (CHORDS[$chord] ?? []).every((n) => $held.includes(n))
  return <Card sx={{ p: 4 }}>
    <div sx={{ flex: "col", gap: 3 }}>
      <div sx={{ flex: ["row", "center", "wrap"], gap: 2 }}>
        <ChoicePicker aria-label="Akor" options={Object.keys(CHORDS)} bind:value={$chord} />
        <Button variant="primary" on:click={listen}>Dinle</Button>
      </div>
      {/* highlight: a map of note → colour (true = the accent); the root note stands out in green.
          active: notes shown pressed from outside (the demo playing), next to what the student presses. */}
      <PianoKeys from="G3" to="C5" computerKeys
        highlight={() => Object.fromEntries((CHORDS[$chord] ?? []).map((n, i) => [n, i === 0 ? "brand-green" : true]))}
        active={() => $demo}
        onNoteOn={(n, v) => { engine()?.noteOn(n, v); $held = [...$held, n] }}
        onNoteOff={(n) => { piano?.noteOff(n); $held = $held.filter((x) => x !== n) }} />
      <span role="status" sx={{ weight: "bold" }}>{() => (done() ? `Harika: ${$chord} tamam!` : "İşaretli tuşları birlikte bas.")}</span>
    </div>
  </Card>
}
