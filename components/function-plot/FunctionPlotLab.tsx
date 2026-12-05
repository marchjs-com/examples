// FunctionPlotLab: the full-featured FunctionPlot example; it uses every prop at least once.
//
// Props shown here: functions + setFunctions (through bind:functions), domain + setDomain (through bind:domain), range,
// params, onParams, samples, editable, axes, controls, height, colors, onError, labels (title, add, remove, formula,
// placeholder, invalid, zoomIn, zoomOut, reset, play, stop), motion and class.
// Use it as a reference when you need one specific option: find the prop below, copy the line.
// FunctionPlotLab.test.tsx (next to this file) checks this example; it runs in MarchIDE's Tests tab when you save.
import { FunctionPlot, type PlotFunction } from "march/calc"
import { Segmented, Toggle, Slider, Button } from "march/ui"

// The starting formulas: a plain string, and objects with their own label / colour. "a" and "b" are parameters.
const START: PlotFunction[] = ["a sin(b x)", "x^2/10 - 2", { expr: "a cos(x)", label: "Kosinüs", color: "brand-pink" }]

type YRange = "auto" | "fixed"

export function FunctionPlotLab() {
  // Everything the panel changes, as signals.
  let $functions: PlotFunction[] = [...START]
  let $domain: [number, number] = [-5, 5]
  let $range: YRange = "auto"
  let $samples = 240
  let $height = 300
  let $editable = true
  let $axes = true
  let $controls = true
  let $still = false
  // What the component reports back: the parameter values (onParams) and the formulas it cannot read (onError).
  let $params = "a = 1 · b = 1"
  let $errors: number[] = []
  return <div class="lab-fplot-root" sx={{ flex: "col", gap: 3 }}>
    <div sx={{ flex: ["row", "wrap"], gap: 2 }} style={{ alignItems: "center" }}>
      <Segmented size="sm" aria-label="y aralığı" bind:value={$range}
        options={[{ value: "auto", label: "Otomatik y" }, { value: "fixed", label: "Sabit y" }]} />
      <Toggle label="Düzenlenebilir" bind:value={$editable} />
      <Toggle label="Eksenler" bind:value={$axes} />
      <Toggle label="Yakınlaştırma düğmeleri" bind:value={$controls} />
      <Toggle label="Hareketsiz" bind:value={$still} />
    </div>
    <div sx={{ flex: ["row", "wrap"], gap: 3 }}>
      <div style={{ minWidth: "14rem" }}>
        <Slider aria-label="Örnek sayısı" min={40} max={800} step={40} bind:value={$samples} format={(v: number) => `${v} nokta`} />
      </div>
      <div style={{ minWidth: "14rem" }}>
        <Slider aria-label="Grafik yüksekliği" min={200} max={420} step={20} bind:value={$height} format={(v: number) => `${v} px`} />
      </div>
    </div>
    <p sx={{ text: "sm", color: "muted" }}>
      {() => `Formül sayısı: ${$functions.length} · x aralığı: ${$domain[0]} … ${$domain[1]} · ${$params}`}
    </p>
    <p sx={{ text: "sm", color: "warn" }} role="status">
      {() => ($errors.length ? `Okunamayan: ${$errors.map((i) => i + 1).join(", ")}. formül` : "Bütün formüller okunuyor")}
    </p>
    {/* The props, group by group:
        - functions / bind:functions: the list beside the chart writes every edit, addition and removal back.
        - domain / bind:domain: the visible x range; the zoom buttons (and "reset", back to the first range) write it.
        - range: "auto" fits the curves and cuts asymptotes; a fixed [from, to] keeps the y axis still.
        - params: our own sliders for a and b (range, step, start, label); onParams reports every move.
        - samples: points per formula (more = smoother, slower). height: the chart's height in px.
        - editable: false draws only the chart (no inputs, no sliders). axes: the x = 0 and y = 0 lines.
        - controls: the zoom in / out / reset buttons. colors: the colour tokens in order (an object's color wins).
        - onError(index, message | null): a formula cannot be read / reads again; the message also shows under it.
        - labels: every text, in our words. motion: false / "none" makes curves jump and rows appear at once
          (reduced motion in the OS does the same by itself).
        - class: our class on the root (the tests find the Lab by it).
        Keyboard: every input, slider and button is reachable with Tab; the chart's points take the arrow keys. */}
    <FunctionPlot class="lab-fplot" bind:functions={$functions} bind:domain={$domain}
      range={() => ($range === "auto" ? "auto" : [-4, 4])}
      params={[{ name: "a", min: -3, max: 3, step: 0.1, value: 1, label: "Genlik a" }, { name: "b", min: 0.2, max: 4, step: 0.1, value: 1, label: "Sıklık b" }]}
      onParams={(v: Record<string, number>) => { $params = Object.entries(v).map(([k, n]) => `${k} = ${n}`).join(" · ") }}
      samples={() => $samples} height={() => $height}
      editable={() => $editable} axes={() => $axes} controls={() => $controls}
      colors={["brand-blue", "brand-orange", "brand-green", "brand-purple"]}
      onError={(i: number, message: string | null) => { $errors = message ? [...$errors.filter((k) => k !== i), i] : $errors.filter((k) => k !== i) }}
      motion={() => ($still ? "none" : true)}
      labels={{
        title: "Laboratuvar grafiği", add: "Formül ekle", remove: (n: number) => `${n}. formülü kaldır`, formula: (n: number) => `${n}. formül`,
        placeholder: "ör. x^2 - 1", invalid: (msg: string) => `Bu formül okunamadı: ${msg}`,
        zoomIn: "Yakınlaştır", zoomOut: "Uzaklaştır", reset: "Görünümü sıfırla",
        play: (name: string) => `${name} oynat`, stop: (name: string) => `${name} durdur`,
      }} />
    <div sx={{ flex: ["row", "wrap"], gap: 2 }}>
      {/* Our own buttons write the bound signals; the plot follows. */}
      <Button size="sm" variant="ghost" on:click={() => { $functions = [...$functions, "2 +"] }}>Hatalı formül ekle</Button>
      <Button size="sm" variant="ghost" on:click={() => { $functions = [...START]; $domain = [-5, 5] }}>Laboratuvarı sıfırla</Button>
    </div>
  </div>
}
