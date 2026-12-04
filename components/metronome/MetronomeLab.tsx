import { Metronome, countIn, type ClickLevel } from "march/studio"
import { audioContext } from "march/audio"
import { Button } from "march/ui"

// MetronomeLab: every Metronome prop in one place, so you can see what each one changes and copy the line you need.
// Metronome keeps time on the audio clock (march/studio/clock): a Knob and nudge buttons for the tempo, tap tempo,
// time signatures with their groupings, accents, subdivisions, a pendulum and beat dots, a speed trainer and a
// count-in. The countIn() helper gives a recorder the exact audio time of the downbeat.
//
// Props shown below: bpm / bind:bpm, onChange, min, max, signature, grouping, accents, subdivision, sound, clickSound,
// voice, context, visual, countIn, trainer, onBeat, onPlay, parts, labels, motion, pop and class.
// Row: a layout helper for this page only; a small caption above each demonstration.
const Row = (props: { title: string; children?: unknown }) => <div sx={{ flex: "col", gap: 1 }}>
  <span sx={{ text: "xs", color: "muted" }}>{props.title}</span>
  {props.children}
</div>

export function MetronomeLab() {
  let $bpm = 100
  let $changes = 0
  let $log = "durdu"
  let $beats = 0
  let $clicks = 0
  let $rec = "—"
  return <div sx={{ flex: "col", gap: 4 }}>
    <Row title="bind:bpm, onChange, min, max, clickSound, labels">
      {/* bind:bpm keeps $bpm in sync; onChange runs on every tempo change (knob, nudge, tap, trainer). min / max clamp
          the tempo. clickSound picks the built-in click. labels: our own texts (the nudge buttons, tap, the unit). */}
      <span class="lab-bind"><Metronome bind:bpm={$bpm} onChange={() => $changes++} min={60} max={180} clickSound="click"
        labels={{ slower: "Yavaşla", faster: "Hızlan", tap: "Dokun", bpm: "vuruş/dk" }} /></span>
      <span class="lab-bind-state">{() => `${$bpm} BPM · ${$changes} değişiklik`}</span>
    </Row>
    <Row title="context null, sound false, visual dots, motion false, onPlay, onBeat">
      {/* context={null}: a silent wall clock, no Web Audio at all; sound={false} starts muted (the bell toggles it).
          visual="dots" and motion={false}: no pendulum, no pop. onPlay / onBeat report what happens. */}
      <span class="lab-silent"><Metronome context={null} sound={false} visual="dots" motion={false}
        onPlay={(on: boolean) => { $log = on ? "çalıyor" : "durdu" }} onBeat={() => $beats++} /></span>
      <span class="lab-silent-state">{() => `${$log} · ${$beats} vuruş`}</span>
    </Row>
    <Row title="signature, grouping, accents, subdivision, parts, pop false, class">
      {/* 7/8 counted 3+2+2. accents overrides the grouping's accents per beat (2 strong, 1 medium, 0 none).
          subdivision={3}: triplets. parts turns pieces off (here the knob, tap and the signature picker).
          pop={false}: the dots light without the pop. class: your own class on the root. */}
      <span class="lab-own"><Metronome signature="7/8" grouping={[3, 2, 2]} accents={[2, 0, 0, 1, 0, 2, 0]} subdivision={3}
        parts={{ knob: false, tap: false, signature: false }} pop={false} class="my-metronome" context={null} /></span>
    </Row>
    <Row title="voice, countIn, trainer + the countIn() helper">
      {/* voice(level, time): your own click instead of the built-in one (level 2 downbeat, 1 group, 0 beat, "sub").
          Here it only counts. countIn={1} and the trainer (+10 BPM every 2 bars, up to 160) start with its play button. */}
      <span class="lab-voice"><Metronome voice={(_l: ClickLevel) => { $clicks++ }} countIn={1} trainer={{ every: 2, step: 10, max: 160 }} /></span>
      <span class="lab-voice-state">{() => `${$clicks} tık`}</span>
      {/* countIn(ctx, options) without a metronome: a bar of clicks; done resolves with the audio time of bar 1. */}
      <Button size="sm" on:click={() => { $rec = "sayılıyor…"; void countIn(audioContext(), { bars: 1, bpm: 120 }).done.then((t) => { $rec = `kayıt ${t.toFixed(2)} sn'de başlar` }) }}>Sayıp kayda gir</Button>
      <span>{() => $rec}</span>
    </Row>
  </div>
}
