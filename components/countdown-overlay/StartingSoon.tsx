import { CountdownOverlay } from "march/capture"
import { onFrame } from "march/motion"

// StartingSoon: the "starting in 10" screen before a live stream. The numbers flip instead of popping, there is no
// dark veil (the stream's own art is behind), and the count is driven by the motion clock.
// Real-life use: stream intros, quiz rounds, workout intervals.
export function StartingSoon() {
  let $n: number | null = 10
  let acc = 0
  onFrame((_t: number, dt: number) => { if ($n == null || $n <= 0) return; acc += dt; if (acc >= 1000) { acc = 0; $n = $n - 1 } })
  return <div style={{ position: "relative", height: "14rem", borderRadius: "1rem", background: "linear-gradient(135deg, #f2801f, #a3338c)" }}>
    <CountdownOverlay count={() => $n} animation="flip" veil={false} label={() => ($n ? "We start in" : "Live!")} />
  </div>
}
