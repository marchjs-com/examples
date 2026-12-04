import { Tuner, TUNER_INSTRUMENTS, type NoteInfo, type TunerInstrument } from "march/studio"

// TunerLab: every Tuner prop in one place, so you can see what each one changes and copy the line you need.
// Tuner listens to a sound, finds its pitch (march/av/pitch, YIN) and shows the note, the cents off on a Gauge needle
// with a green zone, and a strobe band that drifts sharp or flat and stands still in tune.
// No microphone here: every tuner listens to a number source (march/audio turns a number 0–1 into a synthetic
// 220 Hz tone of that loudness, no Web Audio needed). In your app, leave `source` out for the microphone, or pass a
// media element, a MediaStream, an AudioNode or an audioSource().
//
// Props shown below: source, a4, instrument, instruments, names, tolerance, display, autoStart, detect, onNote,
// onInTune, parts, labels, motion, celebrate and class.
// Row: a layout helper for this page only; a small caption above each demonstration.
const Row = (props: { title: string; children?: unknown }) => <div sx={{ flex: "col", gap: 1 }}>
  <span sx={{ text: "xs", color: "muted" }}>{props.title}</span>
  {props.children}
</div>

// Own presets for the picker: { name, strings } with the open strings as MIDI notes, low to high.
const SAZ: Record<string, TunerInstrument> = {
  cura: { name: "Cura", strings: [62, 69, 74] },
  divan: { name: "Divan sazı", strings: [45, 50, 55] },
}

export function TunerLab() {
  let $heard = "—"
  let $tuned = 0
  return <div sx={{ flex: "col", gap: 4 }}>
    <Row title="source (a number), autoStart, onNote, onInTune, names en, labels">
      {/* A loud synthetic A3. autoStart listens at once; the Start / Stop toggle (aria-pressed) is renamed by labels.
          onNote gets each new note (null when the sound stops); onInTune when it has stayed in tune for a moment. */}
      <span class="lab-num"><Tuner source={() => 0.8} autoStart names="en"
        onNote={(n: NoteInfo | null) => { $heard = n ? `${n.name}${n.octave} ${n.freq.toFixed(1)} Hz` : "—" }} onInTune={() => $tuned++}
        labels={{ start: "Dinle", stop: "Bırak", idle: "Dinle'ye bas", inTune: "Tam akort", off: (c: number) => `${Math.round(Math.abs(c))} sent ${c < 0 ? "düşük" : "yüksek"}` }} /></span>
      <span class="lab-num-state">{() => `${$heard} · ${$tuned} kez akort`}</span>
    </Row>
    <Row title="instrument guitar, a4 432, display needle, tolerance">
      {/* instrument picks the nearest open string; the strings are listed under the needle. a4 moves the reference
          (430–450 Hz). display="needle": no strobe band. tolerance={2}: in tune within ±2 cents. */}
      <span class="lab-guitar"><Tuner source={() => 0} instrument="guitar" names="en" a4={432} display="needle" tolerance={2} /></span>
    </Row>
    <Row title="instruments, own instrument, display strobe, detect, motion, celebrate, class">
      {/* instruments replaces the presets in the picker. instrument may also be your own { name, strings }.
          display="strobe": the band only. detect tunes march/av/pitch (here only 60–1000 Hz).
          motion={false}: the strobe stands still; celebrate={false}: no pop on the note when in tune. */}
      <span class="lab-own"><Tuner source={() => 0} instruments={SAZ} instrument="cura" names="solfege" display="strobe"
        detect={{ minHz: 60, maxHz: 1000 }} motion={false} celebrate={false} class="my-tuner" /></span>
    </Row>
    <Row title="parts">
      {/* parts turns pieces off: here the frequency, the instrument picker, the reference field and Start. The
          built-in presets are in TUNER_INSTRUMENTS (chromatic, guitar, bass, ukulele, violin, baglama). */}
      <span class="lab-parts"><Tuner source={() => 0} instrument={TUNER_INSTRUMENTS["violin"]} names="en"
        parts={{ frequency: false, instruments: false, reference: false, start: false }} /></span>
    </Row>
  </div>
}
