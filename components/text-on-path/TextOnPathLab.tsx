// TextOnPathLab: the full-featured TextOnPath example; it uses every prop at least once.
//
// Props shown here: text, shape (the four built-in shapes and your own path data), bend, width, height, fontSize,
// align, repeat, separator, animation, duration, reverse, showPath, label, motion and class.
// Use it as a reference when you need one specific option: find the prop below, copy the line.
// TextOnPathLab.test.tsx (next to this file) checks this example; it runs in MarchIDE's Tests tab when you save.
import { Button } from "march/ui"
import { TextOnPath } from "march/text"

// The shapes the Lab cycles through. The last one is your own SVG path data, written in the drawing box's units
// (here a 400 x 180 box): a gentle S curve.
const SHAPES = ["arc", "wave", "circle", "line", "M 10 150 C 120 20 280 180 390 40"]
const SHAPE_NAMES = ["yay", "dalga", "daire", "çizgi", "kendi yolum"]
const ANIMATIONS = ["enter", "flow", "spin", "none"]

export function TextOnPathLab() {
  // One signal per control: the shape, which way it bends, the animation, the direction, the guide line, motion.
  let $shape = 0
  let $flip = false
  let $anim = 0
  let $reverse = false
  let $guide = false
  let $motion = true
  return <div sx={{ flex: "col", gap: 2 }}>
    <div sx={{ flex: ["row", "wrap"], gap: 2 }}>
      <Button size="sm" on:click={() => $shape = ($shape + 1) % SHAPES.length}>{() => `Şekil: ${SHAPE_NAMES[$shape]}`}</Button>
      <Button size="sm" on:click={() => $flip = !$flip}>Ters bük</Button>
      <Button size="sm" on:click={() => $anim = ($anim + 1) % ANIMATIONS.length}>{() => `Hareket: ${ANIMATIONS[$anim]}`}</Button>
      <Button size="sm" on:click={() => $reverse = !$reverse}>Yönü çevir</Button>
      <Button size="sm" on:click={() => $guide = !$guide}>{() => ($guide ? "Yolu gizle" : "Yolu göster")}</Button>
      <Button size="sm" on:click={() => $motion = !$motion}>{() => ($motion ? "Hareketi kapat" : "Hareketi aç")}</Button>
    </div>
    {/* The visible state of the controls. */}
    <p sx={{ text: "sm", color: "muted" }}>{() => `Şekil: ${SHAPE_NAMES[$shape]} · hareket: ${ANIMATIONS[$anim]} · yön: ${$reverse ? "ters" : "düz"}`}</p>
    {() => {
      // `width` and `height` are plain numbers read once, so the drawing is rebuilt when the shape changes: a circle
      // wants a square box, the other shapes a wide one.
      const circle = SHAPES[$shape] === "circle"
      // The props, group by group:
      // - class: our class (used by the tests). label: the accessible name of the whole image.
      // - text / repeat / separator: the words; on the circle they are repeated three times joined by " ✦ ".
      // - shape / bend: the path and how much an arc or a wave bends (-1 to 1; negative bends the other way).
      // - width / height / fontSize: the drawing box and the letter size, both in SVG units (the drawing scales to the
      //   page). align: where the text sits on the path (start, middle, end).
      // - animation / duration / reverse: "enter" slides in once (duration 1.2 s), "flow" moves along the path,
      //   "spin" turns (best on a circle), "none" stays still; reverse goes the other way. An accessor each.
      // - showPath: draws the path as a faint dashed guide.
      // - motion: false (or the reader's reduced-motion setting) keeps it still at its place.
      return <TextOnPath class="lab-tp" label="Laboratuvar yazısı yol üzerinde"
        text="March ile yol üstünde yazı" repeat={() => (circle ? 3 : 1)} separator=" ✦ "
        shape={() => SHAPES[$shape]} bend={() => ($flip ? -0.6 : 0.6)}
        width={400} height={circle ? 400 : 180} fontSize={() => (circle ? 26 : 30)}
        align={() => (circle ? "start" : "middle")}
        animation={() => ANIMATIONS[$anim] as "enter"} duration={() => (ANIMATIONS[$anim] === "enter" ? 1200 : 12000)}
        reverse={() => $reverse} showPath={() => $guide} motion={() => $motion} />
    }}
  </div>
}
