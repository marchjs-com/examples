// ThemeSwitchLab: the full-featured ThemeSwitch example; it uses every prop at least once.
//
// Props shown here: value, onChange, variant ("switch" / "icon"), shape (circle, drip, spray, sweep, splat, none),
// duration, labels (label, toDark, toLight), motion and class.
// The Lab keeps its own light / dark (value + onChange), so playing with it never changes the page's theme; drop
// value and onChange to drive the page instead.
// Use it as a reference when you need one specific option: find the prop below, copy the line.
// ThemeSwitchLab.test.tsx (next to this file) checks this example; it runs in MarchIDE's Tests tab when you save.
import { ThemeSwitch } from "march/animation"
import { Card, Segmented, Slider, Toggle } from "march/ui"

type Mode = "light" | "dark"
type Shape = "circle" | "drip" | "spray" | "sweep" | "splat" | "none"

export function ThemeSwitchLab() {
  let $mode: Mode = "light"
  let $variant: "switch" | "icon" = "switch"
  let $shape: Shape = "circle"
  let $duration = 700
  let $motion = true
  let $log = "—"
  // onChange gets the new value; we store it and log it. Because onChange is given, the page's theme is left alone.
  const change = (m: Mode) => { $mode = m; $log = m }
  return <div class="lab-tswitch" sx={{ flex: "col", gap: 3 }}>
    <div sx={{ flex: ["row", "wrap"], gap: 2 }} style={{ alignItems: "center" }}>
      <Segmented size="sm" aria-label="Görünüm" bind:value={$variant}
        options={[{ value: "switch", label: "Anahtar" }, { value: "icon", label: "İkon" }]} />
      <Segmented size="sm" aria-label="Geliş şekli" bind:value={$shape}
        options={[{ value: "circle", label: "Daire" }, { value: "drip", label: "Damla" }, { value: "spray", label: "Sprey" },
          { value: "sweep", label: "Süpürme" }, { value: "splat", label: "Leke" }, { value: "none", label: "Yok" }]} />
      <Toggle label="Hareket" bind:value={$motion} />
    </div>
    <Slider aria-label="Dalga süresi" min={200} max={2000} step={100} bind:value={$duration} format={(v: number) => `${v} ms`} />

    {/* The switch, prop by prop:
        - value / onChange: our own light / dark (see change above).
        - variant: "switch" (sky and sun / moon) or "icon" (an IconButton); live, the control is redrawn.
        - shape: how the new look arrives; "none" lands it at once. duration: the wave's ms.
        - labels: label names the switch; toDark / toLight name the icon button by what it will do.
        - motion: false = no wave and no sun / moon animation (reduced motion does the same).
        - class: our class on the wrapper (the tests find it by it). */}
    <div sx={{ flex: "row", gap: 3 }} style={{ alignItems: "center" }}>
      <ThemeSwitch class="lab-main" value={() => $mode} onChange={change} variant={() => $variant}
        shape={() => $shape} duration={() => $duration} motion={() => $motion}
        labels={{ label: "Gece modu", toDark: "Geceye geç", toLight: "Gündüze geç" }} />
      <span sx={{ text: "sm", color: "muted" }} aria-live="polite">{() => `Mod: ${$mode} · Son: ${$log}`}</span>
    </div>

    {/* What our value controls: a preview card coloured by it (a real app would pass $mode to m:theme or its own
        styles). */}
    <Card title="Önizleme">
      <div sx={{ p: 4, radius: 2 }} style={() => ($mode === "dark" ? { background: "#101626", color: "#e6e9f2" } : { background: "#f4f6fb", color: "#1a2030" })}>
        {() => ($mode === "dark" ? "Koyu görünüm" : "Açık görünüm")}
      </div>
    </Card>
  </div>
}
