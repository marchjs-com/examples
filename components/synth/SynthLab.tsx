import { Synth } from "march/studio"
import { synth, PRESETS, normalizePatch } from "march/studio/synth"
import { Badge } from "march/ui"

// SynthLab: every Synth prop in one place, so you can see what each one changes and copy the line you need.
// Synth is the instrument panel over the march/studio/synth engine: presets, up to three oscillators, the filter, the
// amp and filter envelopes (drag their handles), the LFO, the master and a PianoKeys to play it. The patch is plain
// JSON. Without `engine` the panel makes its own synth on the first note (browsers start sound only after a gesture).
//
// Props shown below: patch / bind:patch, onPatchChange, engine, presets (a map, or false), parts, keys, scope,
// onNoteOn, onNoteOff, labels, motion, color, readonly, disabled and class. midi is described, not turned on: it
// makes the browser ask for MIDI access.
const Row = (props: { title: string; children?: unknown }) => <div sx={{ flex: "col", gap: 1 }}>
  <span sx={{ text: "xs", color: "muted" }}>{props.title}</span>
  {props.children}
</div>
// engine: your own synth(ctx, patch, { destination }) for routing or recording. This one renders into an
// OfflineAudioContext that is never started, so the lab (and its tests) stay silent. Without Web Audio: null, and
// the panel still works, just without sound.
const silent = typeof OfflineAudioContext === "undefined" ? null : synth(new OfflineAudioContext(1, 48000, 48000), PRESETS["Pluck"])

export function SynthLab() {
  let $patch = normalizePatch({ ...PRESETS["Bright Lead"], name: "Bright Lead" })
  let $edits = 0
  let $on = 0
  let $off = 0
  return <div sx={{ flex: "col", gap: 4 }}>
    <Row title="bind:patch, onPatchChange, keys, scope, color, motion false (midi: tarayıcı izin ister)">
      {/* The whole panel. keys: props for its PianoKeys (here one octave and a half, short keys). scope: a slot
          beside the presets, a node or a function given the engine's output (null before the first note).
          midi (not set here): play from MIDI keyboards; CC 1 is the LFO depth, CC 74 the cutoff. */}
      <span class="lab-full"><Synth bind:patch={$patch} onPatchChange={() => $edits++} color="brand-purple" motion={false}
        keys={{ from: "C4", to: "G5", size: "sm" }} scope={<Badge>canlı</Badge>} /></span>
      <span class="lab-full-state">{() => `${$patch.name ?? "özel"} · kesim ${Math.round($patch.filter.cutoff)} Hz · ${$edits} değişiklik`}</span>
    </Row>
    <Row title="engine, parts, presets false, onNoteOn, onNoteOff, labels, class">
      {/* parts: only these sections (presets, oscillators, filter, envelopes, lfo, master, keys). presets={false}
          drops the picker. labels: any text of the panel. engine: the silent synth above; with your own engine
          the panel starts from its patch. */}
      <span class="lab-parts"><Synth engine={silent} parts={["filter", "keys"]} presets={false} class="my-synth"
        keys={{ from: "C4", to: "C5" }} labels={{ synth: "Filtre çalıcı", filter: "Süzgeç", cutoff: "Kesim" }}
        onNoteOn={() => $on++} onNoteOff={() => $off++} /></span>
      <span class="lab-parts-state">{() => `${$on} nota başladı · ${$off} bitti`}</span>
    </Row>
    <Row title="presets (kendi listen), readonly">
      {/* presets: your own sounds by name (partial patches are filled in). readonly: shown and playable, not
          editable (every knob locked). */}
      <span class="lab-own"><Synth readonly keys={false} parts={["presets", "oscillators"]}
        presets={{ "Organ": { oscillators: [{ wave: "sine" }, { wave: "sine", octave: 1, level: 0.4 }] }, "Buzz": { oscillators: [{ wave: "square" }] } }} /></span>
    </Row>
    <Row title="disabled">
      {/* disabled: no editing and no playing. */}
      <span class="lab-disabled"><Synth disabled parts={["master", "keys"]} keys={{ from: "C4", to: "E4" }} /></span>
    </Row>
  </div>
}
