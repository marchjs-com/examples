import { CountdownOverlay, countdown } from "march/capture"
import { Button } from "march/ui"

// SelfTimer: the classic 3-2-1 before a photo. countdown() runs the numbers (it resolves true at the end, false when
// cancelled) and CountdownOverlay draws them over a positioned box.
export function SelfTimer() {
  let $n: number | null = null
  let $done = false
  const go = async () => { $done = false; if (await countdown(3, { onTick: (n) => { $n = n } })) $done = true; setTimeout(() => { $n = null }, 400) }
  return <div sx={{ flex: "col", gap: 2 }}>
    <div style={{ position: "relative", height: "12rem", background: "#223", borderRadius: "1rem" }}>
      <CountdownOverlay count={() => $n} label="Smile!" ring flash />
    </div>
    <Button on:click={go}>{() => ($done ? "Again" : "Start the timer")}</Button>
  </div>
}
