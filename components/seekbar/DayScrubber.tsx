import { Seekbar } from "march/player"
import { Card } from "march/ui"

// The phases of a day, as Seekbar chapters: `start` is in seconds since midnight, `title` is shown in the bubble.
const PHASES = [
  { start: 0, title: "🌙 Gece" },
  { start: 6 * 3600, title: "🌅 Sabah" },
  { start: 12 * 3600, title: "☀️ Öğle" },
  { start: 18 * 3600, title: "🌇 Akşam" },
  { start: 21 * 3600, title: "🌙 Gece" },
]
// Formats seconds since midnight as HH:MM.
const clock = (s: number) => `${String(Math.floor(s / 3600)).padStart(2, "0")}:${String(Math.floor((s % 3600) / 60)).padStart(2, "0")}`
// The phase of the day for a time: the last phase that has already started.
const phase = (s: number) => [...PHASES].reverse().find((p) => s >= p.start)!.title

// DayScrubber: drag through a day. The bar is 24 hours long, the chapters are the phases of the day, the bubble tells
// the time, and above it the current phase is shown. Use this pattern when a Seekbar is a plain slider over any
// range of seconds, not only over media: it needs no player.
export function DayScrubber() {
  // Reactive state: the chosen time of day in seconds (starts at 08:00).
  let $t = 8 * 3600
  return <Card>
    <div sx={{ flex: "col", gap: 3 }}>
      {/* The big readout: the time and its phase, both recomputed whenever $t changes. */}
      <div sx={{ flex: ["row", "center", "between"], gap: 2 }}>
        <strong sx={{ text: "3xl" }}>{() => clock($t)}</strong>
        <span sx={{ text: "xl" }}>{() => phase($t)}</span>
      </div>
      {/* bind:value + duration make it a standalone slider over 0–86400 seconds. chapters splits the track into the
          phases. format writes times as HH:MM in the bubble and the spoken value. keyStep={15 * 60}: an arrow key moves
          15 minutes; fineStep={60}: with Shift it moves one minute. heat draws a 12-value intensity strip along the
          track (here "busy hours") and heatShow="always" keeps it visible, not only on hover. labels.seek is the
          accessible name ("Günün saati" = time of day). */}
      <Seekbar bind:value={$t} duration={24 * 3600} chapters={PHASES} format={clock} keyStep={15 * 60} fineStep={60}
        heat={[0.1, 0.05, 0.1, 0.6, 0.9, 0.7, 0.8, 0.6, 0.7, 0.95, 0.5, 0.2]} heatShow="always" labels={{ seek: "Günün saati" }} />
    </div>
  </Card>
}
