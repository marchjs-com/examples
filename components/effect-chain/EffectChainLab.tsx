import { EffectChain } from "march/studio"
import { compressor } from "march/afx/effects/compressor"
import { delay } from "march/afx/effects/delay"
import "march/afx/effects/reverb"
import { vhs } from "march/vfx/filters/vhs"
import { crt } from "march/vfx/filters/crt"
import { strobe } from "march/vfx/filters/strobe"

// EffectChainLab: every EffectChain prop in one place, so you can see what each one changes and copy the line you need.
// EffectChain edits an ordered chain of audio effects (march/afx) or video filters (march/vfx). Its value is the chain
// itself, plain JSON: [{ type, params, id?, on?, mix? }]. Hand the same value to effectChain() (sound) or videoFx() /
// VideoFx (picture) and they follow every edit.
//
// Props shown below: value / bind:value, onChange, kind, types, chain, presets, storageKey, ab, onAb, add, mix,
// bypass, meters, panel, open, onOpen, motion, labels, readonly, disabled and class.
// Row: a layout helper for this page only; a small caption above each demonstration.
const Row = (props: { title: string; children?: unknown }) => <div sx={{ flex: "col", gap: 1 }}>
  <span sx={{ text: "xs", color: "muted" }}>{props.title}</span>
  {props.children}
</div>

// A stand-in for a running effectChain(): EffectChain only calls chain.reduction(id) to draw its meters (dB, negative
// while a compressor turns the sound down). Here the compressor always reads -9 dB, so the meter is visible at once.
const fakeChain = { reduction: (id: string) => (id === "comp" ? -9 : 0) }

export function EffectChainLab() {
  // 1. Audio chain state: the steps, how many edits happened, which row is open and which A / B side is shown.
  let $fx = [compressor({ threshold: -26, ratio: 4 }, { id: "comp" }), delay({ time: 250 }, { id: "echo", mix: 0.4 })]
  let $edits = 0
  let $open: string | null = "comp"
  let $side = "a"
  // 2. Video chain state: a flashing filter (strobe) is marked with ⚡ on its row.
  let $filters = [vhs(), crt(), strobe()]
  return <div sx={{ flex: "col", gap: 4 }}>
    <Row title="bind:value, onChange, kind audio, chain (meters), open / onOpen, ab / onAb, presets, storageKey">
      {/* chain: anything with reduction(id); meters draw on rows of the "dynamics" family (compressor, limiter…).
          open: the id of the row open at first; onOpen reports every open / close. presets: ready chains in the
          shape { label, desc?, chain }. storageKey: "Save as preset" keeps your chains on this device. */}
      <span class="lab-audio"><EffectChain kind="audio" bind:value={$fx} onChange={() => $edits++} chain={fakeChain}
        open="comp" onOpen={(id: string | null) => { $open = id }} onAb={(s: "a" | "b") => { $side = s }}
        presets={[{ label: "Sadece yankı", desc: "Bir gecikme", chain: [delay({ time: 400 })] }]} storageKey="effect-chain-lab" /></span>
      <span class="lab-audio-state">{() => `${$fx.map((s) => s.type).join(" → ")} · ${$edits} değişiklik · açık: ${$open ?? "yok"} · taraf ${$side}`}</span>
    </Row>
    <Row title="kind video, types, labels, motion false">
      {/* types: the add menu offers only these (default: every loaded filter of the kind). labels: every text.
          motion={false}: rows and panels appear without movement (reduced motion does this too). */}
      <span class="lab-video"><EffectChain kind="video" bind:value={$filters} types={["vhs", "crt", "strobe"]} motion={false}
        labels={{ title: "Süzgeçler", add: "Süzgeç ekle", mix: "Kuru / ıslak", bypass: "Açık", a: "Önce", b: "Sonra", effect: (t: string) => t.toUpperCase() }} /></span>
    </Row>
    <Row title="ab false, mix false, bypass false, panel false, add false, meters false (a plain ordered list)">
      {/* Every part can be switched off: what is left is a list you reorder (drag or arrows) and remove from. */}
      <span class="lab-plain"><EffectChain bind:value={$fx} ab={false} mix={false} bypass={false} panel={false} add={false} meters={false} /></span>
    </Row>
    <Row title="readonly, class">
      {/* readonly: nothing can change (rows, switches, panels are locked). class: your own class on the root. */}
      <span class="lab-locked"><EffectChain value={$fx} readonly class="my-rack" panel={false} /></span>
    </Row>
  </div>
}
