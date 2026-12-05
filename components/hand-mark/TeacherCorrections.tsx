// TeacherCorrections: a creative, simple HandMark. A student's sentence corrected in red pen, one mark after another.
//
// What it shows and why: hand-drawn marks feel personal, like a teacher's pen. Each HandMark draws itself the first
// time it scrolls into view; `delay` chains them so the corrections appear one by one. A strike-through crosses out
// the misspelling, a circle rings the wrong word, a wavy line flags the grammar. Because a mark is only decoration,
// `label` tells screen readers what it means ("yanlış"), said after the word.
import { Button } from "march/ui"
import { HandMark } from "march/text"

export function TeacherCorrections() {
  // A counter used as a key: rebuilding the paragraph makes every mark draw itself again.
  let $round = 0
  return <div sx={{ flex: "col", gap: 3, p: 4 }}>
    {() => {
      // Reading the counter here makes this block rebuild (and the marks redraw) on each click. It also feeds the
      // circle's `seed`: the same seed always gives the same wobble, a new seed a slightly different hand.
      const round = $round
      // Every mark uses the "danger" colour token (the red pen) and a shaky `roughness`; `delay` orders them.
      // - kind="strike": a line through the word; kind="circle": a ring around it (two passes by default);
      //   kind="wavy": a wavy underline. strokeWidth makes the pen thicker.
      // - label: what the mark means, read after the word (the drawing itself is aria-hidden).
      // With reduced motion the marks are simply there, no drawing.
      return <p sx={{ text: "lg" }}>
        {"Dün okulda "}
        <HandMark kind="strike" color="danger" roughness={0.7} label="yanlış yazım">herkez</HandMark>
        {" (herkes) çok "}
        <HandMark kind="circle" color="danger" roughness={0.8} delay={900} seed={round + 1} label="yanlış kelime">eğlendirdi</HandMark>
        {" ve "}
        <HandMark kind="wavy" color="danger" strokeWidth={2} delay={1800} label="dil bilgisi">biz gittik eve</HandMark>
        {"."}
      </p>
    }}
    <p sx={{ text: "sm", color: "muted" }}>Not: <HandMark kind="underline" color="success" delay={2600}>Aferin, güzel bir deneme!</HandMark></p>
    <Button size="sm" variant="ghost" on:click={() => $round++}>Yeniden düzelt</Button>
  </div>
}
