import { Metronome } from "march/studio"

// AksakDance: a metronome for a Turkish folk dance in "aksak" (limping) time.
// 9/8 is counted 2+2+2+3: three short steps and one long one. The dots light on each beat; the strong downbeat and
// the start of every group are accented, so you hear (and see) the limp. A dancer's step name follows onBeat.
// Use this pattern when the beat itself is the content: a dance, a drill, a rhythm game.
const STEPS = ["sol", "sağ", "sol", "sağ — uzun!"]

export function AksakDance() {
  // The step the dancer is on (index into STEPS), written by onBeat below.
  let $step = -1
  return <div sx={{ flex: "col", gap: 3, p: 3 }} style={{ maxWidth: "24rem" }}>
    <span sx={{ text: ["lg", "bold"] }}>{() => ($step < 0 ? "Karşılama · 9/8" : `Adım: ${STEPS[$step]}`)}</span>
    {/* signature="9/8" with grouping [2, 2, 2, 3]: the accents fall on beats 1, 3, 5 and 7.
        bpm counts eighth notes here (the lower number of 9/8), so 240 is a lively dance.
        onBeat(beat, bar, time) runs on every beat: beat is 0-8 inside the bar; we turn it into the group we are in.
        visual="dots": no pendulum, only the nine beat dots (they pop on each beat).
        parts hides the controls a dancer does not need: the grouping and subdivision pickers. */}
    <Metronome bpm={240} signature="9/8" grouping={[2, 2, 2, 3]} visual="dots" clickSound="beep"
      parts={{ grouping: false, subdivision: false, signature: false }}
      onBeat={(beat: number) => { $step = beat < 2 ? 0 : beat < 4 ? 1 : beat < 6 ? 2 : 3 }}
      onPlay={(on: boolean) => { if (!on) $step = -1 }} />
  </div>
}
