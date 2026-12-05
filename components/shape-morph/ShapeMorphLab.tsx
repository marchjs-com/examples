// ShapeMorphLab: the full-featured ShapeMorph example; it uses every prop at least once.
//
// Props shown here: shape, shapes, interval, hover, size, color, duration, easing, label, onShape, motion, children and
// class.
// Use it as a reference when you need one specific option: find the prop below, copy the line.
// ShapeMorphLab.test.tsx (next to this file) checks this example; it runs in MarchIDE's Tests tab when you save.
import { ShapeMorph, SHAPES, type ShapeName } from "march/animation"
import { Button, Segmented, Toggle, Picture } from "march/ui"

// A small landscape as an SVG blob: address, to show that children (any picture) are shaped too.
const PICTURE = URL.createObjectURL(new Blob([`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 100 100">
  <rect width="100" height="100" fill="#8ecae6"/><circle cx="72" cy="30" r="12" fill="#ffb703"/>
  <path d="M0 80 L30 45 L55 75 L75 55 L100 80 L100 100 L0 100 Z" fill="#2a9d8f"/>
</svg>`], { type: "image/svg+xml" }))
// Turkish names for the shape buttons (the shape names themselves stay English: they are the API).
const SHAPE_TR: Record<ShapeName, string> = {
  circle: "Daire", blob: "Damla", flower: "Çiçek", star: "Yıldız", hexagon: "Altıgen", diamond: "Baklava", triangle: "Üçgen", square: "Kare",
}

export function ShapeMorphLab() {
  let $shape = "circle"   // the controlled shape of the picture
  let $motion = true
  let $fast = false
  let $last = "—"          // the last shape onShape reported
  // The Segmented writes a plain string; this typed reader hands ShapeMorph a ShapeName.
  const shapeNow = (): ShapeName => $shape as ShapeName
  return <div class="lab-shape" sx={{ flex: "col", gap: 3 }}>
    <div sx={{ flex: ["row", "wrap"], gap: 2 }} style={{ alignItems: "center" }}>
      {/* Every built-in shape name comes from SHAPES; the options are built from it. */}
      <Segmented aria-label="Şekil" size="sm" bind:value={$shape} options={SHAPES.map((s) => ({ value: s, label: SHAPE_TR[s] }))} />
      <Button size="sm" variant="ghost" on:click={() => { $motion = !$motion }}>{() => ($motion ? "Hareketi kapat" : "Hareketi aç")}</Button>
      <Toggle bind:value={$fast} label="Hızlı döngü" />
    </div>
    {/* The props, group by group:
        - shape: controlled; a change morphs to it. shapes + interval: without `shape`, cycle through the list.
        - hover: the shape while the pointer is over it.
        - size: px or a CSS length (default 10rem; with children, their own size).
        - color: a theme colour token for the field (without children).
        - duration (ms) and easing: one morph's timing.
        - label: the accessible name (role="img"); without it, decoration.
        - onShape: called with every new shape.
        - motion={false}: the shape changes at once and the cycle stops (reduced motion does the same).
        - children: what is shaped (a Picture here); class: our class on the box (the tests find each by it). */}
    <div sx={{ flex: ["row", "wrap"], gap: 4 }} style={{ alignItems: "center" }}>
      <ShapeMorph class="lab-cycle" shapes={["circle", "blob", "star"]} interval={$fast ? 900 : 2200}
        duration={500} easing="bounce" color="brand-purple" size={120} label="Dönen şekil" motion={$motion} />
      <ShapeMorph class="lab-pic" shape={shapeNow} hover="flower" size="7rem" duration={800}
        easing="spring" motion={$motion} onShape={(s: ShapeName) => { $last = s }}>
        <Picture src={PICTURE} alt="Dağlar ve güneş" />
      </ShapeMorph>
    </div>
    <p sx={{ text: "sm", color: "muted" }} aria-live="polite">{() => `Son şekil: ${$last}`}</p>
  </div>
}
