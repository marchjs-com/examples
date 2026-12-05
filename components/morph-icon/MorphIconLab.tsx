// MorphIconLab: the full-featured MorphIcon example; it uses every prop at least once.
//
// Props shown here: name (a built-in name, one of our own icons, and a raw path `d`), icons, size, label, motion
// (true, { duration, easing } and "none") and class.
// Use it as a reference when you need one specific option: find the prop below, copy the line.
// MorphIconLab.test.tsx (next to this file) checks this example; it runs in MarchIDE's Tests tab when you save.
import { MorphIcon, type MorphIconMotion } from "march/animation"
import { Button, Segmented } from "march/ui"

// Our own shapes (the `icons` prop). Every MorphIcon shape is THREE bars written "M x y L x y L x y L x y Z" in a
// 24 × 24 box, so any shape can morph into any other. A bar that should vanish is a dot: four times the same point.
const OWN_ICONS = {
  signal: "M4 16L7 16L7 20L4 20ZM10.5 11L13.5 11L13.5 20L10.5 20ZM17 5L20 5L20 20L17 20Z",
  equals: "M4 8.8L20 8.8L20 11L4 11ZM4 13L20 13L20 15.2L4 15.2ZM12 12L12 12L12 12L12 12Z",
}
// A raw path `d` with the same commands works as `name` too, without registering it (a flat "low signal").
const LOW_SIGNAL = "M4 16L7 16L7 20L4 20ZM10.5 19L13.5 19L13.5 20L10.5 20ZM17 19L20 19L20 20L17 20Z"

// The shapes the main icon walks through: built-in names, our own names and the raw path.
const STEPS = ["menu", "close", "play", "pause", "signal", "equals", LOW_SIGNAL]

export function MorphIconLab() {
  let $step = 0
  let $motion = "spring"   // "spring" | "slow" | "none"
  let $big = false
  // The motion prop from the Segmented: true (the default 380 ms spring), our own timing, or "none" (at once).
  const motion = (): MorphIconMotion => ($motion === "none" ? "none" : $motion === "slow" ? { duration: 900, easing: "bounce" } : true)
  const name = () => STEPS[$step % STEPS.length]!
  return <div class="lab-morph" sx={{ flex: "col", gap: 3 }}>
    <div sx={{ flex: ["row", "wrap"], gap: 2 }} style={{ alignItems: "center" }}>
      <Button size="sm" on:click={() => { $step = $step + 1 }}>Sonraki şekil</Button>
      <Button size="sm" variant="ghost" on:click={() => { $big = !$big }}>{() => ($big ? "Küçült" : "Büyüt")}</Button>
      <Segmented aria-label="Hareket" size="sm" bind:value={$motion}
        options={[{ value: "spring", label: "Yay" }, { value: "slow", label: "Yavaş zıplama" }, { value: "none", label: "Hareketsiz" }]} />
    </div>
    {/* The props, group by group:
        - name: a MORPH_ICONS name ("menu"), a key of `icons` ("signal") or a raw path d (LOW_SIGNAL).
        - icons: our own shapes by name; they are looked up before the built-in ones.
        - size: px (a number) or any CSS length; without it the icon is 1.25em and follows the text.
        - label: the accessible name when the icon stands alone (role="img"); inside a named button, leave it out.
        - motion: true, false / "none", or { duration, easing }. Reduced motion always changes the shape at once.
        - class: our class on the <svg> (the tests find the icon by it). */}
    <div sx={{ flex: "row", gap: 4, p: 4, radius: 3 }} style={{ alignItems: "center", background: "var(--m-surface-2)", color: "var(--m-accent, var(--m-primary))" }}>
      <MorphIcon class="lab-main" name={name} icons={OWN_ICONS} size={() => ($big ? 96 : "3rem")}
        label={() => `Şekil ${($step % STEPS.length) + 1}`} motion={motion} />
      {/* A second icon without a label: decoration (aria-hidden), at the default size, following the text. */}
      <span style={{ color: "var(--m-text)" }}><MorphIcon class="lab-small" name={() => ($step % 2 ? "check" : "plus")} motion={motion} /> metin boyunda</span>
    </div>
    <p sx={{ text: "sm", color: "muted" }}>{() => `Şimdi: ${STEPS[$step % STEPS.length] === LOW_SIGNAL ? "ham yol (d)" : name()}`}</p>
  </div>
}
