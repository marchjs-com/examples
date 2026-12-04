import { Countdown } from "march/time"
import { Button, Badge } from "march/ui"
import { animate } from "march/motion"

// CountdownLab: every Countdown prop in one place, the full-featured reference example.
// Props used: to (an ISO time with its offset, epoch ms and a Date), variant (flip, roll, ring, plain), units, collapse,
// size, showLabels, labels (unit words as text or a function, name, ended), separator (a text and false), format, end
// (your own node), onEnd, now (a test clock that reads a signal), motion (false and { digits, duration, end }), class.
// Use it to look up a prop, to compare the four looks side by side, and as the fixture CountdownLab.test.tsx checks.
//
// The clock is fake on purpose: `now={() => $clock}` makes every countdown read our signal instead of Date.now(). A
// clock that reads a signal moves the countdown at once when the signal changes, so the buttons can jump a minute or
// straight to the start, and the tests never depend on the real date or the machine's time zone.

// The start of a HADİ event in İzmir, with its offset (+03:00), so it is the same instant everywhere.
const START = "2026-12-05T18:30:00+03:00"
// The fake "now": 2 days, 3 hours, 4 minutes and 5 seconds before the start.
const T0 = Date.parse(START) - (2 * 864e5 + 3 * 36e5 + 4 * 6e4 + 5e3)

export function CountdownLab() {
  let $clock = T0
  let $ended = 0
  return <div sx={{ flex: "col", gap: 3 }}>
    <div sx={{ flex: ["row", "wrap"], gap: 2 }}>
      {/* The lab-… classes are hooks for CountdownLab.test.tsx. */}
      <Button class="lab-minute" size="sm" on:click={() => { $clock = $clock + 60e3 }}>1 dk ileri</Button>
      <Button class="lab-end" size="sm" variant="primary" on:click={() => { $clock = Date.parse(START) }}>Başlangıca atla</Button>
      <Button class="lab-back" size="sm" variant="ghost" on:click={() => { $clock = T0 }}>Geri al</Button>
      <Badge class="lab-ended">{`Bitti: ${$ended}`}</Badge>
    </div>

    {/* .lab-flip: the default look (split-flap cards) with all four units.
        - to: an ISO string with its offset.
        - onEnd: counts how often the end fired; it fires once per target.
        - motion={{ duration, end }}: one card change takes 800 ms, and `end` replaces the default celebration (spring
          and glow) with our own entrance, a short rise played on the motion engine with animate().
          motion={{ end: false }} would show the end state without any motion. */}
    <Countdown class="lab-flip" to={START} now={() => $clock} onEnd={() => { $ended = $ended + 1 }}
      motion={{ duration: 800, end: (el: HTMLElement) => animate(el, { opacity: [0, 1], transform: ["translateY(8px)", "none"] }, { duration: 400 }) }} />

    {/* .lab-roll: rolling digits without days. The missing unit's time moves into hours (2 days 3 hours = 51 hours).
        separator="·" replaces the default ":"; motion={{ digits: false }} keeps the end celebration but swaps the
        digits without rolling. */}
    <Countdown class="lab-roll" to={START} now={() => $clock} variant="roll" size="lg" units={["hours", "minutes", "seconds"]}
      separator="·" motion={{ digits: false }} />

    {/* .lab-ring: one ProgressRing per unit, `to` as epoch ms. labels gives our own unit words: a fixed text ("gün",
        "dk") or a function of the number (for languages with plural forms), and `name`, the accessible name
        ("Kapılara: …"). Without seconds the count is rounded up to the minute, so 0 shows only when the time has come. */}
    <Countdown class="lab-ring" to={Date.parse(START)} now={() => $clock} variant="ring" size="sm" units={["days", "hours", "minutes"]}
      labels={{ days: "gün", hours: (n: number) => (n === 1 ? "saatçik" : "saat"), minutes: "dk", name: "Kapılara" }} />

    {/* .lab-plain: plain text with `to` as a Date.
        - collapse={false}: leading zero units stay (by default "00:05" would hide the zero days and hours).
        - showLabels={false} + separator={false}: no unit words and nothing between the units.
        - format: our own text per number ("2d 3h 4m 5s").
        - end: our own end node instead of the default text; end={false} would keep the zeros on screen.
        - motion={false}: no motion at all, the right choice for a dense dashboard. */}
    <Countdown class="lab-plain" to={new Date(START)} now={() => $clock} variant="plain" collapse={false} showLabels={false} separator={false}
      format={(n: number, unit: string) => `${n}${unit[0]}`} end={<Badge tone="success">Kapılar açık</Badge>} motion={false} />
  </div>
}
