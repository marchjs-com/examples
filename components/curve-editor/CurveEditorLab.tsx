import { CurveEditor, identityCurves, type CurvesParams, type CurveChannel } from "march/photo"
import { Button, Toggle } from "march/ui"
import { rasterFrom, histogram } from "march/image"
import { samplePhoto } from "march/image/samples"

// CurveEditorLab: every CurveEditor prop in one place, so you can see what each one changes and copy the line you need.
// CurveEditor draws tone curves for the `curves` op: press the plot to add a point, drag it to bend the curve, double-click
// a point to remove it. On a focused point the arrows move it, Delete removes it and + adds one. Use it for tone work
// (contrast, fades, colour grading per channel).
//
// Props shown below: value (bind:value) and channel (bind:channel), the offered channels, the histogram behind the plot,
// the grid, the ghost traces of the other channels, the input / output readout, the reset button, onChange and onCommit,
// motion, your own texts (labels), readonly, disabled, the accessible name and class.

// The histogram of a small copy of a photo (long side 300 px), drawn behind the curve. It is counted once, outside the
// component.
const HIST = histogram(rasterFrom(samplePhoto("landscape", 600), { maxSide: 300 }))
// Your own texts: the Turkish values are the UI text, so they stay. editor / channel name the control and the picker,
// rgb / r / g / b name the channels, curve / point / pointValue / readout are functions that build the spoken and written
// strings, reset is the button, and hint is the help line under the plot.
const LABELS = {
  editor: "Ton eğrileri", channel: "Renk kanalı", rgb: "Hepsi", r: "Kırmızı", g: "Yeşil", b: "Mavi",
  curve: (c: string) => `${c} eğrisi`, point: (n: number, k: number) => `${k} noktanın ${n}. noktası`,
  pointValue: (a: number, b: number) => `${a} girer, ${b} çıkar`, readout: (a: number, b: number) => `giriş ${a} → çıkış ${b}`,
  reset: "Eğriyi düzle", hint: "Basınca nokta eklenir; oklar taşır, Delete siler.",
}

export function CurveEditorLab() {
  // Reactive state. $c holds the curves (the master "rgb" curve starts with a gentle lift at the middle), $channel is the
  // channel being edited. The counters are filled by onChange / onCommit so you can watch the difference.
  let $c: CurvesParams = { ...identityCurves(), rgb: [[0, 0], [0.5, 0.62], [1, 1]] }
  let $channel: CurveChannel = "rgb"
  let $changes = 0
  let $commits = 0
  // Two switches: $locked makes the editor read-only, $off disables it completely.
  let $locked = false
  let $off = false
  return <div sx={{ flex: "col", gap: 2 }}>
    <div sx={{ flex: ["row", "wrap", "center"], gap: 2 }}>
      {/* Straighten every channel at once by assigning fresh identity curves from outside (the curve glides to it). */}
      <Button size="sm" variant="ghost" on:click={() => $c = identityCurves()}>Hepsini düzle</Button>
      <Toggle label="Kilitle" bind:value={$locked} />
      <Toggle label="Kapat" bind:value={$off} />
      {/* The readout: "kanal" = channel, "nokta" = number of points on the current channel, "değişiklik" = onChange
          calls (every move), "kayıt" = onCommit calls (once per finished move). */}
      <span sx={{ text: "sm" }}>kanal: {$channel} · nokta: {$c[$channel].length} · değişiklik: {$changes} · kayıt: {$commits}</span>
    </div>
    {/* The editor, one line per prop:
        - bind:value / bind:channel: two-way links to the curves and to the picker.
        - channels: which channels the picker offers (here all colours, the master, red and blue; green is left out).
        - histogram: the tones of the photo drawn behind the plot. grid={8}: eight grid divisions. ghosts: faint traces
          of the other channels' curves. readout: the "in → out" text for the point you touch. reset: the reset button.
        - onChange runs on every move, onCommit once when it is finished. motion: the curve glides on reset or when the
          channel changes.
        - labels: your own texts. readonly={$locked}: points can be seen but not moved. disabled={$off}: the whole control
          is off. aria-label and class: the accessible name and the hook the tests use. */}
    <CurveEditor
      bind:value={$c}
      bind:channel={$channel}
      channels={["rgb", "r", "b"]}
      histogram={HIST}
      grid={8}
      ghosts
      readout
      reset
      onChange={() => $changes++}
      onCommit={() => $commits++}
      motion
      labels={LABELS}
      readonly={$locked}
      disabled={$off}
      aria-label="Laboratuvar eğrisi"
      class="lab-curve"
    />
  </div>
}
