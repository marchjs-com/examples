// HandMarkLab: the full-featured HandMark example; it uses every prop at least once.
//
// Props shown here: kind, color, strokeWidth, roughness, passes, padding, trigger, show, duration, delay, seed, draw,
// motion, label, onDrawn, class and content (children).
// Use it as a reference when you need one specific option: find the prop below, copy the line.
// HandMarkLab.test.tsx (next to this file) checks this example; it runs in MarchIDE's Tests tab when you save.
import { Button } from "march/ui"
import { HandMark } from "march/text"
import { animate } from "march/motion"

// The eight kinds of mark the Lab cycles through.
const KINDS = ["underline", "wavy", "circle", "box", "marker", "strike", "cross", "bracket"] as const

export function HandMarkLab() {
  // One signal per control: whether the mark is shown (manual trigger), its kind, how shaky the hand is, whether
  // motion is on, and whether onDrawn has run.
  let $show = false
  let $kind = 0
  let $shaky = false
  let $motion = true
  let $drawn = false
  return <div sx={{ flex: "col", gap: 2 }}>
    <div sx={{ flex: ["row", "wrap"], gap: 2 }}>
      <Button size="sm" on:click={() => $show = !$show}>{() => ($show ? "Sil" : "Çiz")}</Button>
      <Button size="sm" on:click={() => $kind = ($kind + 1) % KINDS.length}>{() => `Tür: ${KINDS[$kind]}`}</Button>
      <Button size="sm" on:click={() => $shaky = !$shaky}>{() => ($shaky ? "Sakin el" : "Titrek el")}</Button>
      <Button size="sm" on:click={() => $motion = !$motion}>{() => ($motion ? "Hareketi kapat" : "Hareketi aç")}</Button>
    </div>
    {/* The visible output: the manual state and onDrawn's flag. */}
    <p sx={{ text: "sm", color: "muted" }}>{() => `Tür: ${KINDS[$kind]} · görünür: ${$show ? "evet" : "hayır"} · çizildi: ${$drawn ? "evet" : "hayır"}`}</p>
    {/* The main mark, prop group by prop group:
        - class: our class (used by the tests); children: the marked text (it stays plain, selectable text).
        - kind: an accessor, so the button switches the shape; color: a theme colour token.
        - strokeWidth / roughness / passes / padding: pen width in px, how shaky the hand is (0 ruler, 1 shaky), how
          many strokes on top of each other, and the space around the text.
        - trigger="manual" + show: only `show` draws (true) and erases (false). Other triggers: "visible" (default,
          first time in view), "mount", "hover" (also follows keyboard focus).
        - duration / delay: the pen's drawing time and the wait before it, ms.
        - seed: the wobble; the same seed always draws the same mark (default: derived from the text).
        - motion: false (or reduced motion) makes the mark appear at once, without the pen.
        - label: said after the text to screen readers, because the drawing itself is hidden from them.
        - onDrawn: runs once, after the mark is first drawn. */}
    <p sx={{ text: "lg", p: 3 }}>
      {"Bu cümlede "}
      <HandMark class="lab-hm" kind={() => KINDS[$kind]} color="brand-blue" strokeWidth={3}
        roughness={() => ($shaky ? 0.95 : 0.3)} passes={2} padding={5}
        trigger="manual" show={() => $show} duration={700} delay={100} seed={7}
        motion={() => $motion} label="önemli" onDrawn={() => $drawn = true}>en önemli kısım</HandMark>
      {" burası."}
    </p>
    {/* `draw`: your own drawing instead of the pen. It gets the stroke paths and { on, duration, delay } and may return
        a playback; here each stroke simply fades in with march/motion's animate. draw={false} would show the mark at
        once, like motion={false}. trigger="mount" draws it as soon as it is on the page. */}
    <p sx={{ text: "sm", color: "muted" }}>
      {"Kendi çizimim: "}
      <HandMark kind="marker" trigger="mount" duration={600}
        draw={(paths, { on, duration, delay }) => { paths.forEach((p) => animate(p, { opacity: on ? [0, 1] : [1, 0] }, { duration, delay })) }}>
        solarak beliren vurgu
      </HandMark>
    </p>
  </div>
}
