// CrookedFrame: the smallest fun SpiritLevel — a painting hangs crooked on the wall; nudge it until the tube level on
// its top edge says "Level". The level gets our own angle (no sensors), so it works on every screen.
//
// What it shows:
// - variant="bar": the tube level, for something held on its edge (a frame, a shelf, a phone on its side).
// - roll: our own tilt in degrees (+: the right side is lower). Without `source` the level simply shows it.
// - tolerance: how many degrees still count as level (here half a degree); within it the bubble snaps to the centre,
//   the rings take the accent colour and a glow passes once.
// - onLevel(level): called when it becomes level (true) and when it leaves it (false).
// When to use it: any place your own code knows an angle (a drawing, a game, a robot arm).
import { SpiritLevel } from "march/device"
import { Button } from "march/ui"

export function CrookedFrame() {
  // The painting starts 6° off. The buttons nudge it by 1° or ½°.
  let $tilt = 6
  let $done = false
  const nudge = (d: number) => { $tilt = Math.round(($tilt + d) * 10) / 10 }
  return <div sx={{ flex: "col", gap: 3 }} style={{ alignItems: "center", maxWidth: "24rem" }}>
    {/* The wall and the painting: plain SVG, rotated by the same angle the level shows. */}
    <svg viewBox="0 0 240 170" role="img" aria-label="Duvarda bir tablo" style={{ width: "100%", height: "auto" }}>
      <rect width="240" height="170" fill="var(--m-surface-2)" />
      <g transform={() => `rotate(${$tilt} 120 85)`}>
        <rect x="50" y="30" width="140" height="100" rx="4" fill="var(--m-brand-gold, #c9a227)" />
        <rect x="60" y="40" width="120" height="80" fill="#87c6ff" />
        <circle cx="150" cy="62" r="10" fill="#ffd34d" />
        <path d="M60 120 L100 78 L125 100 L148 84 L180 120 Z" fill="#3f8f5a" />
      </g>
      <circle cx="120" cy="22" r="3" fill="var(--m-text, #333)" />
    </svg>
    {/* The level on the frame's top edge. haptic gives a short buzz on phones when it becomes level. */}
    <div style={{ width: "100%" }}>
      <SpiritLevel variant="bar" roll={() => $tilt} tolerance={0.5} range={10} color="brand-green"
        onLevel={(level: boolean) => { $done = level }} />
    </div>
    <div sx={{ flex: "row", gap: 2 }}>
      <Button size="sm" icon="lucide:rotate-ccw" on:click={() => nudge(-1)}>1° sola</Button>
      <Button size="sm" on:click={() => nudge(-0.5)}>½°</Button>
      <Button size="sm" on:click={() => nudge(0.5)}>½°</Button>
      <Button size="sm" icon="lucide:rotate-cw" on:click={() => nudge(1)}>1° sağa</Button>
    </div>
    <p sx={{ text: "sm" }} aria-live="polite">{() => ($done ? "Mükemmel, tablo dümdüz! 🎉" : "Tablo eğri… düzeltin.")}</p>
  </div>
}
