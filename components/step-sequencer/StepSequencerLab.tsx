import { StepSequencer, emptySequence, parseSteps, type SeqTrack } from "march/studio"
import { wallClock } from "march/studio/clock"

// StepSequencerLab: every StepSequencer prop in one place, so you can see what each one changes and copy the line.
// StepSequencer is a drum machine: rows are instruments (name, colour, mute, solo, volume), columns are steps (8–32,
// patterns A–D that can chain), each step has a velocity and optionally a chance and ratchets. It schedules on
// march/studio/clock and makes no sound itself: `voice(row, time, velocity)` plays (see EuclidMachine for the kit).
// This lab runs on wallClock() (a clock with no audio), so Play works silently and the tests need no sound.
//
// Props shown below: pattern / bind:pattern, onChange, preset, tracks, voice, context, engine (described), onStep,
// onPlay, lanes, parts, labels, motion, hit, random and class; helpers emptySequence and parseSteps.
const Row = (props: { title: string; children?: unknown }) => <div sx={{ flex: "col", gap: 1 }}>
  <span sx={{ text: "xs", color: "muted" }}>{props.title}</span>
  {props.children}
</div>
// tracks: the rows of an empty machine. The id is what `voice` gets; name and colour are shown.
const TRACKS: SeqTrack[] = [{ id: "bell", name: "Çan", color: "brand-gold" }, { id: "drum", name: "Davul", color: "brand-orange" }, { id: "shk", name: "Marakas", color: "brand-green" }]

export function StepSequencerLab() {
  // emptySequence(tracks?, length, bpm) makes the JSON; parseSteps writes a row from text (X accent, x hit, o ghost).
  const start = emptySequence(undefined, 16, 100)
  start.patterns.A!.steps["kick"] = parseSteps("X...x...X...x...")
  let $beat = start
  let $edits = 0
  let $hits = 0
  let $state = "durdu"
  return <div sx={{ flex: "col", gap: 4 }}>
    <Row title="bind:pattern, onChange, context, voice, onStep, onPlay, lanes, motion false">
      {/* context: the clock to schedule on (default: march/audio's shared AudioContext); wallClock() is silent.
          voice: here it only counts the hits. engine={{ context, voice }} gives both at once.
          lanes: velocity, chance and ratchet under the grid (Shift+↑ / ↓ edits the focused step's value). */}
      <span class="lab-main"><StepSequencer bind:pattern={$beat} onChange={() => $edits++} context={wallClock()} motion={false}
        voice={() => $hits++} onStep={() => {}} onPlay={(on: boolean) => { $state = on ? "çalıyor" : "durdu" }}
        lanes={["velocity", "chance", "ratchet"]} /></span>
      <span class="lab-main-state">{() => `${$edits} düzenleme · ${$hits} vuruş · ${$state} · ${$beat.bpm} BPM`}</span>
    </Row>
    <Row title="tracks, parts, labels, hit, random, class">
      {/* parts: turn toolbar pieces and row controls off. labels: every text, step(n) included. hit: your own
          effect on a played step (or false). random: the numbers for chance and "Random fill" (here fixed). */}
      <span class="lab-own"><StepSequencer tracks={TRACKS} context={wallClock()} class="my-seq" random={() => 0.5}
        parts={{ tap: false, swing: false, chain: false, copy: false, lane: false, volume: false, presets: false }}
        labels={{ play: "Başlat", stop: "Durdur", mute: "Sustur", solo: "Tek", step: (n: number) => `${n}. vuruş` }}
        hit={(el: HTMLElement) => { el.style.outline = "2px solid currentColor"; setTimeout(() => { el.style.outline = "" }, 120) }} /></span>
    </Row>
    <Row title="preset">
      {/* preset: start from a built-in pattern when no pattern is given (here 9 steps, two per beat). */}
      <span class="lab-preset"><StepSequencer preset="Aksak 9/8" context={wallClock()} parts={{ lane: false }} /></span>
    </Row>
  </div>
}
