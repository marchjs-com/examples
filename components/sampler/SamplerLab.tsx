import { Sampler, DEFAULT_PADS, type SamplerPad } from "march/studio"
import { sampler } from "march/studio/synth"

// SamplerLab: every Sampler prop in one place, so you can see what each one changes and copy the line you need.
// Sampler is a 4×4 pad instrument: each pad holds a built-in kit sound (rendered in code once on screen) or a file
// dropped on it; the selected pad is edited below (trim, gain, pitch, play mode, choke group); in keys mode it plays
// chromatically on a PianoKeys. Without `engine` it makes its own sampler on the first hit (after a gesture).
//
// Props shown below: pads / bind:pads, onPadsChange, onHit, engine, buffers (described), kit, mode, parts,
// computerKeys, global (described), keyHints, labels, motion, hitMotion, color, readonly, disabled and class.
const Row = (props: { title: string; children?: unknown }) => <div sx={{ flex: "col", gap: 1 }}>
  <span sx={{ text: "xs", color: "muted" }}>{props.title}</span>
  {props.children}
</div>
// engine: your own sampler(ctx, { destination }) for routing or recording. This one lives on an OfflineAudioContext
// that is never started, so the lab (and its tests) stay silent; without Web Audio it is null and the pads still work.
const silent = typeof OfflineAudioContext === "undefined" ? null : sampler(new OfflineAudioContext(1, 48000, 48000))
const FOUR: SamplerPad[] = DEFAULT_PADS.slice(0, 4).map((p) => ({ ...p }))

export function SamplerLab() {
  let $pads = DEFAULT_PADS.map((p) => ({ ...p }))
  let $edits = 0
  let $last = "—"
  return <div sx={{ flex: "col", gap: 4 }}>
    <Row title="bind:pads, onPadsChange, onHit, engine, motion false">
      {/* The full sampler on the silent engine: pads, the editor of the selected pad, the pads / keys switch.
          motion={false}: no hit animation, knobs jump. buffers (not used here): { padId: AudioBuffer } for sounds
          you already decoded; they win over the kit. */}
      <span class="lab-main"><Sampler bind:pads={$pads} engine={silent} motion={false}
        onPadsChange={() => $edits++} onHit={(i: number, v: number) => { $last = `${i + 1} @ ${v}` }} /></span>
      <span class="lab-main-state">{() => `son vuruş ${$last} · ${$edits} düzenleme · ped 1 kazanç %${Math.round(($pads[0]?.gain ?? 1) * 100)}`}</span>
    </Row>
    <Row title="pads, kit false, labels, keyHints false, hitMotion, color, class">
      {/* Four pads, no kit (kit={false}: the pads stay empty until a file is dropped). labels.pad names each pad
          for screen readers; keyHints={false} hides the key letters; hitMotion: your own hit effect (or false). */}
      <span class="lab-own"><Sampler pads={FOUR} kit={false} parts={false} keyHints={false} color="brand-pink" class="my-sampler" engine={silent}
        labels={{ pads: "Dört ped", pad: (name: string, i: number) => `Ped ${i + 1}: ${name}`, empty: "Boş" }}
        hitMotion={(pad: HTMLElement) => { pad.style.outline = "2px solid currentColor"; setTimeout(() => { pad.style.outline = "" }, 150) }} /></span>
    </Row>
    <Row title="mode keys, parts keys, computerKeys false">
      {/* mode="keys": the selected pad (here the first, the kick) on a keyboard; parts: only the keyboard.
          computerKeys={false}: no 1–4 / Q–R keys (global would make them work anywhere on the page). */}
      <span class="lab-keys"><Sampler mode="keys" parts={["keys"]} computerKeys={false} engine={silent} /></span>
    </Row>
    <Row title="readonly, disabled">
      {/* readonly: playable, nothing editable. disabled: neither. */}
      <span class="lab-locked"><Sampler pads={FOUR} readonly parts={["editor"]} engine={silent} /></span>
      <span class="lab-disabled"><Sampler pads={FOUR} disabled parts={false} engine={silent} /></span>
    </Row>
  </div>
}
