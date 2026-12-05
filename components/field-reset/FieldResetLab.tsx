// FieldResetLab: the full-featured FieldReset example; it uses every prop at least once.
//
// Props shown here: value and setValue (through bind:value), onChange, defaultValue, onReset, label, options, format,
// equals, undo, target, reserve, size, disabled, icon, motion, labels and class.
// Use it as a reference when you need one specific option: find the prop below, copy the line.
// FieldResetLab.test.tsx (next to this file) checks this example; it runs in MarchIDE's Tests tab when you save.
import { Button, NumberInput, Select } from "march/ui"
import { FieldReset } from "march/settings"
import { animate } from "march/motion"

const ZOOMS = [{ value: 75, label: "%75" }, { value: 100, label: "%100" }, { value: 125, label: "%125" }, { value: 150, label: "%150" }]

export function FieldResetLab() {
  // The Lab's own state: a zoom level (with options), a margin in mm (a number with a tolerance), switches for the
  // button's look and behaviour, and a log of what the buttons reported.
  let $zoom = 150
  let $margin = 22.4
  let $locked = false
  let $own = false
  let $reserve = true
  let $log = "—"
  // Our own motion: the icon swells and settles (march/motion's animate honours reduced motion).
  const bounce = (el: Element) => animate(el, { transform: ["scale(1)", "scale(1.5)", "scale(1)"] }, { duration: 300 })
  return <div sx={{ flex: "col", gap: 2 }}>
    <div sx={{ flex: ["row", "wrap"], gap: 2 }}>
      <Button size="sm" on:click={() => $locked = !$locked}>{() => ($locked ? "Kilidi aç" : "Kilitle")}</Button>
      <Button size="sm" on:click={() => $own = !$own}>{() => ($own ? "Hazır dönüş" : "Kendi hareketim")}</Button>
      <Button size="sm" on:click={() => $reserve = !$reserve}>{() => ($reserve ? "Yer tutmasın" : "Yer tutsun")}</Button>
    </div>
    <div sx={{ flex: "row", gap: 1 }} style={{ alignItems: "center" }}>
      <Select id="lab-zoom" aria-label="Yakınlaştırma" options={ZOOMS} bind:value={$zoom} />
      {/* The props, group by group:
          - class: our class (the tests find the button by it).
          - bind:value: the value and setValue in one; onChange is called with every value the button writes.
          - defaultValue: what reset puts back; the button shows while the value differs from it.
          - label / options: the accessible name and the tip's text for the default ("%100", not 100).
          - onReset(value, previous): after a reset.
          - undo: a toast offers Undo after a reset.
          - target: where the focus goes after a reset (the field's id), because the button hides.
          - size: "xs" (default), "sm" or "md".
          - icon: our own icon (any icon name or node).
          - labels: every text: the tip, the name, the toast, its Undo button, the words for on / off / empty.
          - motion: "spin" (default), "none" / false, or a function (icon) => playback. */}
      <FieldReset class="lab-zoom-reset" bind:value={$zoom} onChange={(x: unknown) => { $log = `onChange ${String(x)}` }}
        defaultValue={100} label="Yakınlaştırma" options={ZOOMS} undo target="lab-zoom" size="sm" icon="lucide:undo-2"
        onReset={(x: unknown, prev: unknown) => { $log = `sıfırlandı: ${String(prev)} → ${String(x)}` }}
        labels={{ tip: (s: string) => `Varsayılan: ${s}`, name: (f?: string) => `${f} varsayılana dönsün`, done: (f?: string) => `${f} varsayılana döndü`, undo: "Geri al", on: "Açık", off: "Kapalı", empty: "Boş" }}
        motion={() => ($own ? bounce : "spin")} />
    </div>
    <div sx={{ flex: "row", gap: 1 }} style={{ alignItems: "center" }}>
      <NumberInput aria-label="Kenar boşluğu" suffix="mm" bind:value={$margin} />
      {/* equals: our own equality: margins within half a millimetre count as the default.
          format: how the default reads in the tip. reserve: keep the room while hidden (false: the `hidden` attribute).
          disabled: the button is locked with the field. motion={false}: no turn at all. */}
      <FieldReset class="lab-margin-reset" bind:value={$margin} defaultValue={20} label="Kenar boşluğu"
        equals={(a: unknown, b: unknown) => Math.abs(Number(a) - Number(b)) < 0.5} format={(x: unknown) => `${x} mm`}
        reserve={$reserve} disabled={() => $locked} motion={false} />
    </div>
    <p sx={{ text: "sm", color: "muted" }}>{() => `Yakınlaştırma: ${$zoom} · kenar: ${$margin} · son: ${$log}`}</p>
  </div>
}
