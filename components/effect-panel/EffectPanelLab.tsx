import { EffectPanel } from "march/studio"
import { compressor } from "march/afx/effects/compressor"
import { chromaKey } from "march/vfx/filters/chroma-key"
import { vhs } from "march/vfx/filters/vhs"
import { Button } from "march/ui"

// EffectPanelLab: every EffectPanel prop in one place, so you can see what each one changes and copy the line you need.
// EffectPanel draws the controls of one audio effect (march/afx) or video filter (march/vfx) from its definition: a
// slider per number (with its unit), a choice picker per choice, a switch per on / off, a colour field per colour, two
// sliders per point and a text field per text. Its value is one step of a chain: { type, params }.
//
// Props shown below: value / bind:value, onChange, kind, only, custom, layout, reset, description, labels, motion,
// readonly, disabled and class.
// Row: a layout helper for this page only; a small caption above each demonstration.
const Row = (props: { title: string; children?: unknown }) => <div sx={{ flex: "col", gap: 1 }}>
  <span sx={{ text: "xs", color: "muted" }}>{props.title}</span>
  {props.children}
</div>

export function EffectPanelLab() {
  // 1. An audio step and a counter of its changes.
  let $comp = compressor({ threshold: -20 })
  let $edits = 0
  // 2. A video step whose params are of every kind: a colour, a choice, a text and numbers.
  let $key = chromaKey()
  // 3. A video step edited with a control of our own for one param.
  let $tape = vhs()
  return <div sx={{ flex: "col", gap: 4 }}>
    <Row title="bind:value, onChange, kind audio, motion false">
      {/* kind="audio" (the default) reads the definition from march/afx. motion={false}: rows appear without rising
          in, and a reset jumps instead of gliding (reduced motion does this too). */}
      <span class="lab-audio"><EffectPanel kind="audio" bind:value={$comp} onChange={() => $edits++} motion={false} /></span>
      <span class="lab-audio-state">{() => `eşik ${$comp.params.threshold} dB · oran ${$comp.params.ratio} · ${$edits} değişiklik`}</span>
    </Row>
    <Row title="kind video, layout list, description false">
      {/* Every control kind from one filter: the key colour (ColorInput), the background (ChoicePicker), the input
          name (TextInput) and the sliders. layout="list" puts one control per row; description={false} hides the
          filter's description. */}
      <span class="lab-video"><EffectPanel kind="video" bind:value={$key} layout="list" description={false} motion={false} /></span>
    </Row>
    <Row title="only, custom, labels">
      {/* only: these params, in this order. custom: your own control for a param ({ key, spec, value(), set(v),
          label, def }), or false to hide it. labels: the reset text, a param's name and its value text. */}
      <span class="lab-own"><EffectPanel kind="video" bind:value={$tape} only={["noise", "tracking", "scanlines"]} motion={false}
        custom={{
          tracking: (c) => <Button size="sm" class="lab-wobble" on:click={() => c.set(Number(c.value()) > 0.5 ? 0 : 1)}>{() => (Number(c.value()) > 0.5 ? "Bant dalgalı" : "Bant düz")}</Button>,
          scanlines: false,
        }}
        labels={{ reset: "Sıfırla", param: (k: string) => (k === "noise" ? "Karıncalanma" : undefined), value: (v: number) => `%${Math.round(v * 100)}` }} /></span>
    </Row>
    <Row title="readonly, reset false, class">
      {/* readonly: the controls show the values but cannot change them. reset={false} drops the "Reset all" button.
          class: your own class on the root. */}
      <span class="lab-locked"><EffectPanel value={compressor()} readonly reset={false} class="my-panel" motion={false} /></span>
    </Row>
  </div>
}
