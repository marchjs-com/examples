// MoodPalette: a creative, simple PaletteBuilder. Pick a feeling and the palette follows.
//
// What it shows and why: the builder's `base` and `mode` can be driven from outside. Each mood is a base color plus a
// harmony rule, so changing the mood regenerates the palette with a soft fade. Everything extra (switcher, contrast
// table, export, editor) is switched off, so the builder becomes a plain generator that just reports its colors; we
// draw them ourselves as round swatches.
import { ChoicePicker, Swatch } from "march/ui"
import { PaletteBuilder } from "march/entry"

// The moods: a value, a label, the color the harmony starts from and the harmony rule ("analogous", "triadic",
// "monochrome", "split"...). `as const` keeps the exact strings, which the `mode` prop needs.
const moods = [
  { value: "calm", label: "Sakin", base: "#3a7bd5", mode: "analogous" },
  { value: "joy", label: "Neşeli", base: "#f2801f", mode: "triadic" },
  { value: "forest", label: "Orman", base: "#2bb673", mode: "monochrome" },
  { value: "night", label: "Gece", base: "#5b3fa8", mode: "split" },
] as const

export function MoodPalette() {
  // The chosen mood and the colors the builder generated.
  let $mood: string = "calm"
  let $colors: string[] = []
  // The current mood record (falls back to the first one).
  const mood = () => moods.find((m) => m.value === $mood) ?? moods[0]
  return <div sx={{ flex: "col", gap: 3 }}>
    {/* The mood chooser. */}
    <ChoicePicker bind:value={$mood} options={moods.map((m) => ({ value: m.value, label: m.label }))} aria-label="Ruh hâli" />
    {/* The generator: base and mode are read through the mood on every change. modes / contrast / export / editor are
        off for a minimal look, and motion="fade" cross-fades a swatch when its color changes. */}
    <PaletteBuilder bind:value={$colors} base={mood().base} mode={mood().mode} modes={false} contrast={false} export={false} editor={false} motion="fade" aria-label="Ruh hâli paleti" />
    {/* Our own display of the result: one round Swatch per generated color. */}
    <div sx={{ flex: ["row", "center"], gap: 1 }}>
      {$colors.map((c) => <Swatch color={c} label={c} shape="circle" size="lg" />)}
    </div>
  </div>
}
