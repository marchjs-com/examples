import { AdjustSlider, formatAdjust } from "march/photo"
import { Button, Card } from "march/ui"

// LightPanel: the "Light" panel of a photo editor, four sliders with a cheap preview and a full render.
// While you drag, the value changes live (that is where a real editor would redraw a small preview). When you let go,
// onCommit runs once and the "full render" counter goes up (that is where it would render at full resolution).
// "Hepsini sıfırla" (reset all) sends every slider to its neutral point and counts as one full render.
// Use this pattern when a change is expensive to apply: do the cheap thing on every move and the expensive thing once,
// on commit.
export function LightPanel() {
  // One reactive value per slider; `bind:value` below keeps each of them equal to its thumb.
  let $exposure = 0
  let $contrast = 0
  let $highlights = 0
  let $shadows = 0
  // The status line: what the last full render was ("henüz yok" means "none yet") and how many there have been.
  let $last = "henüz yok"
  let $renders = 0
  // The "full render" stand-in: count it and remember what it was for. A real app would render the photo here.
  const full = (name: string, text: string) => { $renders++; $last = `${name} ${text}` }
  // Reset: assigning the neutral value moves every thumb, and the whole reset is reported as one full render.
  const resetAll = () => { $exposure = 0; $contrast = 0; $highlights = 0; $shadows = 0; full("Hepsi", "sıfır") }
  return <Card>
    <div sx={{ flex: "col", gap: 3 }}>
      {/* Exposure: a finer scale in EV (stops of light). min / max / step={0.01} give two decimals, and unit adds "EV".
          onCommit receives the final value once the pointer is released or the key comes up; formatAdjust turns it into
          the same signed text the slider shows ("+0.50 EV"), so the log matches what the user saw. */}
      <AdjustSlider label="Pozlama" bind:value={$exposure} min={-5} max={5} step={0.01} unit="EV" onCommit={(v: number) => full("Pozlama", formatAdjust(v, { step: 0.01, unit: "EV", signed: true }))} />
      {/* The other three use the default scale (-100 to 100, step 1, neutral 0), so only the label and the handler
          differ. signed: true makes the text "+12" or "-8" instead of a bare number. */}
      <AdjustSlider label="Kontrast" bind:value={$contrast} onCommit={(v: number) => full("Kontrast", formatAdjust(v, { signed: true }))} />
      <AdjustSlider label="Parlak alanlar" bind:value={$highlights} onCommit={(v: number) => full("Parlak alanlar", formatAdjust(v, { signed: true }))} />
      <AdjustSlider label="Gölgeler" bind:value={$shadows} onCommit={(v: number) => full("Gölgeler", formatAdjust(v, { signed: true }))} />
      <div sx={{ flex: ["row", "center", "between"], gap: 2 }}>
        <small>Tam çizim: {$renders} · son: {$last}</small>
        <Button size="sm" variant="ghost" on:click={resetAll}>Hepsini sıfırla</Button>
      </div>
    </div>
  </Card>
}
