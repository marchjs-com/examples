// DimmerLab: the full-featured Dimmer example; it uses every prop at least once.
//
// Props shown here: value + setValue (bind:value), on + setOn (bind:on), warmth + setWarmth (bind:warmth),
// warmthControl, label, room, min, step, size, disabled, onCommit, labels (label, off, warmth, warm, cool, value),
// motion and class.
// Use it as a reference when you need one specific option: find the prop below, copy the line.
// DimmerLab.test.tsx (next to this file) checks this example; it runs in MarchIDE's Tests tab when you save.
import { Dimmer } from "march/home"
import { Segmented, Toggle, Button } from "march/ui"

type Size = "md" | "lg"

export function DimmerLab() {
  // Everything the panel changes, as signals.
  let $value = 60
  let $on = true
  let $warmth = 30
  let $size: Size = "md"
  let $warmthControl = true
  let $disabled = false
  let $still = false
  let $commits = 0
  let $last = "—"
  return <div class="lab-dim" sx={{ flex: "col", gap: 3 }}>
    <div sx={{ flex: ["row", "wrap"], gap: 2 }} style={{ alignItems: "center" }}>
      <Segmented size="sm" aria-label="Boyut" bind:value={$size} options={[{ value: "md", label: "Orta" }, { value: "lg", label: "Büyük" }]} />
      <Toggle label="Sıcaklık kaydırıcısı" bind:value={$warmthControl} />
      <Toggle label="Kilitli" bind:value={$disabled} />
      <Toggle label="Hareketsiz" bind:value={$still} />
      {/* Buttons that write the bound signals: the Dimmer follows (the fill glides unless motion is off). */}
      <Button size="sm" variant="ghost" on:click={() => { $on = true; $value = 100 }}>Tam parlak</Button>
      <Button size="sm" variant="ghost" on:click={() => { $on = false }}>Söndür</Button>
    </div>
    {/* The props, group by group:
        - bind:value / bind:on / bind:warmth: brightness 0–100, on / off and colour temperature 0 (warm) – 100 (cool).
          A press (or Enter / Space) toggles; turning on again brings back the last level.
        - min: the lowest level while on (a drag to the very bottom turns the light off instead). step: the arrow
          keys' step (PageUp / PageDown move 25, Home / End go to off / full).
        - warmthControl: the Slider under the pill; its words come from labels.warm / labels.cool.
        - size: "md" or "lg". disabled: no drag, no keys, out of the tab order.
        - onCommit({ on, value, warmth }): a change is finished; send it to the lamp here.
        - labels: every text; value(percent) is what a screen reader hears as the slider's value.
        - motion: false / "none" makes the fill jump; reduced motion does the same by itself.
        - class: our class on the Dimmer's root. */}
    <Dimmer class="lab-dim-pill" bind:value={$value} bind:on={$on} bind:warmth={$warmth}
      warmthControl={() => $warmthControl} label="Laboratuvar lambası" room="Atölye" min={10} step={10}
      size={() => $size} disabled={() => $disabled} motion={() => ($still ? "none" : true)}
      onCommit={(s: { on: boolean; value: number; warmth: number }) => { $commits++; $last = s.on ? `%${s.value}` : "kapalı" }}
      labels={{ label: "Lamba", off: "Kapalı", warmth: "Işık sıcaklığı", warm: "Sıcak", cool: "Soğuk", value: (p: number) => `Parlaklık yüzde ${p}` }} />
    <p sx={{ text: "sm", color: "muted" }}>{() => `Değer: ${$value} · ${$on ? "açık" : "kapalı"} · sıcaklık: ${$warmth} · onCommit: ${$commits} (son: ${$last})`}</p>
  </div>
}
