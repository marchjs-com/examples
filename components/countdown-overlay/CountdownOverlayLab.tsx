import { CountdownOverlay } from "march/capture"

// CountdownOverlayLab: every CountdownOverlay prop in one place, so you can see what each one changes and copy the
// line you need. CountdownOverlay has no other component inside.
//
// Props shown below: count, label, animation, ring, flash, interval, veil, motion and class.
export function CountdownOverlayLab() {
  let $own = 0
  return <div sx={{ flex: "col", gap: 3 }}>
    <div class="lab-main" style={{ position: "relative", height: "10rem", background: "#222", borderRadius: "1rem" }}>
      {/* count: a number shows it (null hides). animation: a function plays our own entrance. interval: a step's ms. */}
      <CountdownOverlay count={3} label="Get ready" animation={() => { $own++ }} ring flash={false} interval={800} veil class="lab-count" />
    </div>
    <span class="lab-state" sx={{ text: "sm", color: "muted" }}>{() => `own animation ran: ${$own > 0}`}</span>
    <div class="lab-bare" style={{ position: "relative", height: "6rem" }}>
      {/* count={null}: hidden; motion={false}: no animation at all. */}
      <CountdownOverlay count={null} motion={false} />
    </div>
  </div>
}
