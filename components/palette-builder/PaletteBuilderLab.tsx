// PaletteBuilderLab: the full-featured PaletteBuilder example; it uses every prop at least once.
//
// Props shown here: value / onChange, base / onBaseChange, mode / onModeChange, modes (a subset), count, locked /
// onLockChange, shuffle with a seeded random (the same order on every press), editor, contrast + textColors,
// export + formats + prefix + names, hex, motion, icons, labels, aria-label and class; plus a readonly and a disabled
// copy at the bottom.
// Use it as a reference when you need one specific option: find the prop below, copy the line.
// PaletteBuilderLab.test.tsx (next to this file) checks this example; it runs in MarchIDE's Tests tab when you save.
import { Card } from "march/ui"
import { PaletteBuilder, type Harmony } from "march/entry"
import { star, starFilled, sparkles } from "march/icons"

// A tiny seeded random number generator (Lehmer). `random` expects a function that returns a number from 0 to 1 like
// Math.random; with a fixed seed every press of Shuffle gives the same sequence, which makes the tests repeatable.
const seeded = (seed: number) => () => { seed = (seed * 16807) % 2147483647; return (seed - 1) / 2147483646 }

export function PaletteBuilderLab() {
  // The values the page shows: the palette, the base color, the harmony and the locked indexes. The builder reports each
  // one through its on... callback; we keep them in signals and print them under the builder.
  let $colors: string[] = []
  let $base = "#3a7bd5"
  let $mode: Harmony = "triadic"
  let $locked: number[] = [2]
  return <div sx={{ flex: "col", gap: 3 }}>
    {/* The main builder, prop group by prop group:
        - value / onChange: the palette as "#rrggbb" strings. Here it starts empty, so the builder generates colors.
        - base / onBaseChange: the color the harmony starts from; editing the first swatch or pressing Shuffle changes it.
        - mode / onModeChange / modes: the harmony rule ("triadic", "split"...) and which harmonies the switcher offers
          (a list shows only those; `false` would hide the switcher).
        - count: how many colors (2 to 12). locked / onLockChange: swatch indexes that Shuffle keeps (index 2 here);
          the lock button on a swatch toggles it.
        - shuffle / random: the Shuffle button, and a seeded random so each press is repeatable.
        - editor: what opens when a swatch is clicked ("picker", "input" or false).
        - contrast / textColors: the table that rates every swatch against these three text colors.
        - export / formats / prefix / names: the export panel, its tabs, and the names it writes ("--lab-a: ...").
        - hex: writes the code on each swatch. motion: how a changed swatch shows its new color ("flip" here).
        - icons: replaces the lock, unlock and shuffle glyphs. labels: every text, including harmony names.
        - class / aria-label: our own class (used by the tests) and the accessible name. */}
    <PaletteBuilder value={$colors} onChange={(c: string[]) => $colors = c}
      base={$base} onBaseChange={(b: string) => $base = b}
      mode={$mode} onModeChange={(m: Harmony) => $mode = m} modes={["triadic", "split", "tetradic", "shades"]}
      count={6} locked={[2]} onLockChange={(l: number[]) => $locked = l}
      shuffle random={seeded(7)} editor="picker" contrast textColors={["#ffffff", "#1b1f24", "#f5e9d0"]}
      export formats={["css", "json", "tokens"]} prefix="lab" names={["a", "b", "c", "d", "e", "f"]} hex motion="flip"
      icons={{ lock: starFilled, unlock: star, shuffle: sparkles }}
      labels={{ shuffle: "Zar at", lock: "Sabitle", unlock: "Bırak", colour: "Renk", contrast: "Okunurluk", export: "Paylaş", text: "Yazı", fail: "Zayıf", modes: { triadic: "Üçgen" } }}
      class="lab-main" aria-label="Laboratuvar paleti" />
    {/* Visible output of everything the callbacks reported. */}
    <span class="lab-state">Temel: {$base} · uyum: {$mode} · kilitli: {$locked.join(", ") || "yok"} · {$colors.length} renk</span>
    {/* Two copies on a dark background: `readonly` lets you look and copy but not change anything; `disabled` greys
        the whole control out. Both turn off extras (editor, export, contrast, motion) to stay small. */}
    <Card m:theme="night">
      <div sx={{ flex: "col", gap: 2 }}>
        <PaletteBuilder value={["#0b132b", "#1c2541", "#3a506b", "#5bc0be"]} count={4} readonly editor={false} export={false} class="lab-readonly" aria-label="Salt okunur palet" />
        <PaletteBuilder value={["#ffadad", "#ffd6a5", "#fdffb6"]} count={3} disabled contrast={false} export={false} motion={false} class="lab-disabled" aria-label="Kapalı palet" />
      </div>
    </Card>
  </div>
}
