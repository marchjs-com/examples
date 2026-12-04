// GestureHintLab: the full-featured GestureHint example; it uses every prop at least once.
//
// Props shown here: target, gesture (here an accessor), path, open (bind:open), onClose, onDone, delay, caption,
// placement, repeat, hand, size, ripple, trail, figure, layer, dismissOnInteract, closeButton, remember, store, labels,
// motion, class and content (children).
// Use it as a reference when you need one specific option: find the prop below, copy the line.
// GestureHintLab.test.tsx (next to this file) checks this example; it runs in MarchIDE's Tests tab when you save.
import { Card, Button } from "march/ui"
import { GestureHint } from "march/touch"

// Every gesture the hint can draw. The Lab steps through them with a button; the `gesture` prop reads the current one.
const GESTURE_KINDS = ["drag", "tap", "double-tap", "long-press", "swipe-up", "pinch-in", "scroll"] as const

export function GestureHintLab() {
  // Signals the page shows: whether the hint is open (two-way bound), which gesture is current, why the last hint
  // closed (onClose) and how many times it played to its end (onDone).
  let $open = true
  let $i = 0
  let $why = "-"
  let $done = 0
  // A tiny in-memory store for `remember`. By default the hint remembers in localStorage; any object with get(key) and
  // set(key, value) works instead (a user profile, IndexedDB...). Using memory keeps this Lab from changing your
  // browser, and "Yeniden göster" simply clears it.
  const saved = new Map<string, unknown>()
  const store = { get: (k: string) => saved.get(k), set: (k: string, v: unknown) => { saved.set(k, v) } }
  return <div sx={{ flex: "col", gap: 2 }}>
    {/* Two buttons: the first goes to the next gesture and reopens the hint; the second forgets what the store
        remembered, so a hint that was closed for good can show again. */}
    <div sx={{ flex: ["row", "wrap"], gap: 2 }}>
      <Button size="sm" on:click={() => { $i = ($i + 1) % GESTURE_KINDS.length; $open = true }}>Sonraki hareket</Button>
      <Button size="sm" on:click={() => { saved.clear(); $open = true }}>Yeniden göster</Button>
    </div>
    {/* The visible output: the current gesture, the reason the hint closed last time and the finished-loop count. */}
    <p sx={{ text: "sm", color: "muted" }}>{() => `Hareket: ${GESTURE_KINDS[$i]} · kapanma: ${$why} · bitti: ${$done}`}</p>
    {/* The target: a card with a class the hint finds by selector (`target=".lab-target"`). The padding around it leaves
        room for the caption, which sits beside the target. */}
    <div sx={{ p: 4 }}>
      <Card class="lab-target" title="Hedef kart" subtitle="İpucu bu kartın üstünde oynar">
        <p sx={{ p: 4 }}>Sürükle, dokun, kaydır…</p>
      </Card>
    </div>
    {/* The hint, prop group by prop group:
        - target / class: which element the finger plays on (a selector, an element or an accessor) and a class for
          our own styling and tests. Without `target`, the first element inside the hint would be the target.
        - gesture: the kind to draw; an accessor, so the buttons above can change it. path: for "drag", the points
          the finger follows as fractions [x, y] of the target's size.
        - bind:open / onClose / onDone: two-way open state; onClose gets the reason ("interact", "dismiss", "never",
          "escape" or "done"); onDone runs when the last loop finished.
        - delay / repeat: wait this many ms before showing; play this many loops, then close (Infinity waits for the user).
        - caption / placement / labels: the text beside the target (a function here), the side it sits on, and every
          built-in text; `captions` replaces the default caption of one gesture ("tap").
        - hand / size / ripple / trail / figure: a mirrored left hand, its width in px, the press ripple, the stroke
          trail, and our own drawing (its fingertip is the top-left area) instead of the default hand.
        - layer: "tooltip" draws below dialogs; the default "fx" is above everything.
        - dismissOnInteract / closeButton: close on the first real press, key or wheel on the target, and show the
          "Tamam" (got it) button.
        - remember / store: a key under which closing is kept, and the store that keeps it.
        - motion: { duration } is the length of one loop in ms; `false` would show a still pose.
        The empty <span /> is the required child; it is ignored because `target` is given. */}
    <GestureHint class="lab-gh" target=".lab-target" gesture={() => GESTURE_KINDS[$i]} path={[[0.15, 0.7], [0.5, 0.3], [0.85, 0.6]]}
      bind:open={$open} onClose={(why: string) => $why = why} onDone={() => $done++} delay={100}
      caption={() => `İpucu: ${GESTURE_KINDS[$i]}`} placement="top" repeat={4} hand="left" size={64} ripple trail
      figure={() => <span sx={{ text: "xl" }}>👆</span>} layer="tooltip" dismissOnInteract closeButton
      remember="lab" store={store} labels={{ gotIt: "Tamam", never: "Gösterme", captions: { tap: "Bir kez dokun" } }}
      motion={{ duration: 2000 }}>
      <span />
    </GestureHint>
  </div>
}
