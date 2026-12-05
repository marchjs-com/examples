// RocketLaunch: the smallest fun HoldButton — hold the round button to launch a rocket. The ring around the button
// fills while you hold; let go early and it springs back.
//
// What it shows:
// - variant="ring" draws a round icon button with a progress ring around it (the label becomes its accessible name,
//   so give one through `labels.label`).
// - duration sets how long to hold (ms). The ring is information, not decoration: it still fills when the system asks
//   for reduced motion.
// - onConfirm runs when the ring is full. It may return nothing (done at once) or a promise (busy, then done).
// - resetAfter brings the button back after a success, so it can be held again.
// When to use it: any action that should feel deliberate but is not dangerous (launch, send, start a timer).
import { HoldButton } from "march/confirm"

export function RocketLaunch() {
  // How many rockets have flown: a signal, the text below follows it.
  let $launched = 0
  return <div sx={{ flex: "col", gap: 3 }} style={{ alignItems: "center", padding: "24px" }}>
    {/* The rocket emoji climbs a little with every launch: plain reactive style, no animation code needed. */}
    <span aria-hidden="true" style={() => ({ fontSize: "3rem", transform: `translateY(${-Math.min($launched, 5) * 6}px)`, transition: "transform var(--m-dur-slow) var(--m-ease)" })}>🚀</span>
    {/* The button:
        - variant="ring" + icon: a round button with the icon, the ring fills around it;
        - tone="success": the ring and the done state use the theme's success colour;
        - labels.label names the button for screen readers ("Hold to launch"); labels.done is said and shown when it worked;
        - resetAfter={1200}: ready again 1.2 s after a launch. */}
    <HoldButton variant="ring" size="lg" icon="lucide:rocket" tone="success" duration={900} resetAfter={1200}
      labels={{ label: "Fırlatmak için basılı tut", done: "Fırlatıldı!" }}
      onConfirm={() => { $launched++ }} />
    <p sx={{ text: "sm", color: "muted" }}>{() => ($launched ? `${$launched} roket fırlatıldı` : "Basılı tut, halka dolunca roket kalkar")}</p>
  </div>
}
