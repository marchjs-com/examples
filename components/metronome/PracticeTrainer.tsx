import { Metronome } from "march/studio"
import { Card, Progress, Button } from "march/ui"

// PracticeTrainer: the speed trainer of a music practice app.
// A hard passage is practised slowly first; every four bars the metronome gets a little faster, until it reaches the
// goal tempo. One bar of count-in before the first bar lets you lift your hands. The bar under it shows how close you
// are to the goal; "Baştan" sets the tempo back.
// Use this pattern for a practice or workout screen where the tempo should climb by itself.
const START = 80, GOAL = 120

export function PracticeTrainer() {
  // bind:bpm keeps $bpm and the metronome in sync both ways: the trainer writes it, and so does "Baştan".
  let $bpm = START
  return <Card sx={{ p: 4 }} style={{ maxWidth: "28rem" }}>
    <div sx={{ flex: "col", gap: 3 }}>
      <span sx={{ text: "bold" }}>Etüt 12 · ölçü 9–16</span>
      {/* trainer: { every, step, max }: raise the tempo by `step` BPM every `every` bars, never above `max`.
          countIn={1}: one bar of clicks before bar 1 (the dots show it in a different colour).
          subdivision={2}: an eighth-note click between the beats, which helps at slow tempos.
          labels: our own words for the play button. */}
      <Metronome bind:bpm={$bpm} min={40} max={200} trainer={{ every: 4, step: 4, max: GOAL }} countIn={1} subdivision={2}
        labels={{ play: "Çalışmaya başla", stop: "Ara ver" }} />
      {/* Progress from the start tempo to the goal: 0 % at 80 BPM, 100 % at 120 BPM. */}
      <Progress value={() => Math.max(0, $bpm - START)} max={GOAL - START} label={() => `Hedef ${GOAL} BPM · şimdi ${$bpm}`} tone={() => ($bpm >= GOAL ? "success" : "primary")} />
      <Button variant="ghost" on:click={() => { $bpm = START }}>Baştan</Button>
    </div>
  </Card>
}
