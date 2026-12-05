// PathDrawLab: the full-featured PathDraw example; it uses every prop at least once.
//
// Props shown here: paths (plain strings and { d, stroke, width, fill } objects), viewBox, stroke, width, fill, trigger
// ("manual", "mount", "hover", and the default "visible" in the other examples), play, duration, stagger, easing, loop,
// label, onDone, motion, children and class.
// Use it as a reference when you need one specific option: find the prop below, copy the line.
// PathDrawLab.test.tsx (next to this file) checks this example; it runs in MarchIDE's Tests tab when you save.
import { PathDraw } from "march/animation"
import { Button, Toggle } from "march/ui"

// A signature: two strokes as plain strings, then a dot over the "i" with its own colour and width.
const SIGNATURE = [
  "M10 60 C 25 20, 45 20, 50 55 S 75 85, 90 45",
  "M95 50 q 10 -25 20 0 t 20 0 t 20 0",
  { d: "M150 30 l 0.1 0", stroke: "cat-2", width: 6 },
]
// A hexagon badge: a closed shape whose `fill` fades in after its outline is drawn.
const HEXAGON = "M50 8 L86 29 L86 71 L50 92 L14 71 L14 29 Z"

export function PathDrawLab() {
  let $round = 0      // play: raise it to draw again
  let $motion = true  // motion: false shows the drawing complete at once
  let $loop = false
  let $slow = false
  let $done = 0       // how many times onDone ran
  return <div class="lab-draw" sx={{ flex: "col", gap: 3 }}>
    <div sx={{ flex: ["row", "wrap"], gap: 2 }} style={{ alignItems: "center" }}>
      <Button size="sm" on:click={() => { $round = $round + 1 }}>Yeniden çiz</Button>
      <Button size="sm" variant="ghost" on:click={() => { $motion = !$motion }}>{() => ($motion ? "Hareketi kapat" : "Hareketi aç")}</Button>
      <Toggle bind:value={$loop} label="Döngü" />
      <Toggle bind:value={$slow} label="Yavaş" />
    </div>
    {/* The props, group by group:
        - paths: the strokes in order; a string, or { d, stroke, width, fill } for one stroke's own look.
        - viewBox: the coordinate box (default "0 0 100 100"); stroke / width: the default look (tokens or colours).
        - trigger="manual" + play: it draws only when `play` changes to a new value (our counter); it starts hidden.
        - duration: ms per stroke; stagger: ms between strokes; easing: the motion engine's easing name.
        - loop: draw, hold, erase, again, while on screen (a press of "Stop all" pauses it).
        - label: the accessible name (role="img"); onDone: the drawing is complete (also when motion is off).
        - motion={false}: drawn at once, no animation (reduced motion does the same by itself).
        - class: our class on the wrapper (the tests find each drawing by it). */}
    <div sx={{ p: 3, radius: 3 }} style={{ background: "var(--m-surface-2)", maxWidth: "26rem" }}>
      <PathDraw class="lab-sign" paths={SIGNATURE} viewBox="0 0 170 90" stroke="accent" width={3}
        trigger="manual" play={$round} duration={$slow ? 2400 : 900} stagger={200} easing="out" loop={$loop}
        label="İmza" onDone={() => { $done = $done + 1 }} motion={$motion} />
    </div>
    <p sx={{ text: "sm", color: "muted" }} aria-live="polite">{() => `Bitti: ${$done}`}</p>
    <div sx={{ flex: ["row", "wrap"], gap: 4 }} style={{ alignItems: "center" }}>
      {/* fill + trigger="hover": the hexagon draws when the pointer comes over it, then its fill fades in. */}
      <div style={{ width: "6rem" }}>
        <PathDraw class="lab-hex" paths={[HEXAGON]} fill="cat-5" stroke="cat-5" trigger="hover" motion={$motion} />
      </div>
      {/* children + trigger="mount": our own <svg>; every shape in it draws in on mount. No label: decoration. */}
      <div style={{ width: "6rem" }}>
        <PathDraw class="lab-own" trigger="mount" motion={$motion}>
          <svg viewBox="0 0 100 100">
            <circle cx="50" cy="50" r="40" style={{ fill: "none", stroke: "var(--m-cat-3)", strokeWidth: "4" }} />
            <line x1="30" y1="50" x2="70" y2="50" style={{ stroke: "var(--m-cat-3)", strokeWidth: "4", strokeLinecap: "round" }} />
            <line x1="50" y1="30" x2="50" y2="70" style={{ stroke: "var(--m-cat-3)", strokeWidth: "4", strokeLinecap: "round" }} />
          </svg>
        </PathDraw>
      </div>
    </div>
  </div>
}
