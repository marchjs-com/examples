// PaymentDone: VectorPlayer on a real checkout screen — after paying, a ring draws itself, a check mark pops in and the
// order summary waits underneath. The animation plays once; when it ends, a "Siparişi takip et" button appears.
//
// What it shows:
// - A small march.vector/v1 document with named `markers`: "ring" (0–900 ms) and "check" (900–1400 ms).
// - onComplete runs at the end (not with a loop): here it reveals the next step. onMarker runs when the time enters a
//   marker: here it fills a polite live region, so a screen reader hears the steps.
// - bind:playing and bind:time let our own "Tekrar oynat" button start it again: time back to 0, then playing.
// - Under reduced motion it never starts by itself and shows its poster frame: the end, with the check drawn. Nothing
//   important hides behind the animation: the summary is always shown, and the button also appears then (see below).
// When to use it: a success, an error or a "saved" moment that deserves a short, branded illustration.
import { VectorPlayer, type VectorDoc } from "march/animation"
import { Button, Card, Badge } from "march/ui"
import { reducedMotion } from "march/motion"

const DONE: VectorDoc = {
  format: "march.vector/v1", width: 120, height: 120, duration: 1400,
  markers: [{ name: "ring", start: 0, end: 900 }, { name: "check", start: 900, end: 1400 }],
  layers: [
    // The soft disc behind fades in and grows a little: scale and opacity on the same layer.
    { shape: "circle", cx: 60, cy: 60, r: 50, fill: "surface-2", keys: { scale: [[0, 0.6, "out"], [600, 1]], opacity: [[0, 0], [300, 1]] } },
    { shape: "circle", cx: 60, cy: 60, r: 44, fill: "none", stroke: "success", strokeWidth: 8, keys: { draw: [[0, 0], [900, 1, "out"]] } },
    // The check draws after the ring has mostly closed, then bounces once (scale up and back).
    { shape: "path", d: "M40 62l14 14 28-30", fill: "none", stroke: "success", strokeWidth: 9,
      keys: { draw: [[600, 0], [1100, 1, "out"]], scale: [[1100, 1], [1250, 1.15, "out"], [1400, 1, "in-out"]] } },
  ],
}

const STEP_TEXT: Record<string, string> = { ring: "Ödeme onaylanıyor", check: "Ödeme tamamlandı" }

export function PaymentDone() {
  let $playing = false
  let $time = 0
  // Shown when the animation ends; under reduced motion there is no "end" to wait for, so it starts true.
  let $finished = reducedMotion()
  let $step = ""
  return <Card title="Teşekkürler!" subtitle="Sipariş #48213" class="pay-done">
    <div sx={{ flex: "col", gap: 3 }} style={{ alignItems: "center", textAlign: "center" }}>
      <div style={{ width: "120px" }}>
        <VectorPlayer src={DONE} label="Ödeme tamamlandı" bind:playing={$playing} bind:time={$time}
          onComplete={() => { $finished = true }} onMarker={(name: string) => { $step = STEP_TEXT[name] ?? "" }} />
      </div>
      {/* The live region: the marker steps are spoken, not only drawn. */}
      <span sx={{ text: "sm", color: "muted" }} aria-live="polite">{() => $step}</span>
      {/* The summary never waits for the animation. */}
      <div sx={{ flex: "col", gap: 1 }}>
        <span>Seramik kupa seti × 2</span>
        <strong>₺ 640,00</strong>
        <Badge color="success">Kartla ödendi</Badge>
      </div>
      <div sx={{ flex: ["row", "wrap"], gap: 2 }} style={{ justifyContent: "center" }}>
        {() => $finished && <Button icon="lucide:truck">Siparişi takip et</Button>}
        <Button variant="ghost" on:click={() => { $finished = reducedMotion(); $time = 0; $playing = true }}>Tekrar oynat</Button>
      </div>
    </div>
  </Card>
}
