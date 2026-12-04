import { StageTimer, type StagePhase, type StageLap } from "march/time"
import { Button, Badge } from "march/ui"

// StageTimerLab: every StageTimer prop in one place, the full-featured reference example.
// Props used: mode ("down", "up"), duration, warning, danger, running + setRunning (bind:running), onPhase, onLap,
// onReset, step, laps, controls, keys ("self", "global", false), layout ("card", "full"), title, format, labels,
// now (a test clock that reads a signal), motion (false and { pulse, phase, digits, laps }), class.
// Use it to look up a prop and as the fixture StageTimerLab.test.tsx checks.
//
// The clock is fake: `now={() => $clock}` makes the timers read our signal instead of Date.now(). The "1 dk geçsin"
// button moves it a minute, so you (and the tests) can walk through the phases without waiting.

export function StageTimerLab() {
  let $clock = 0
  let $on = false
  let $phase: StagePhase = "normal"
  let $laps = 0
  let $resets = 0
  return <div sx={{ flex: "col", gap: 3 }}>
    <div sx={{ flex: ["row", "wrap"], gap: 2 }}>
      {/* The lab-… classes are hooks for StageTimerLab.test.tsx. */}
      <Button class="lab-run" size="sm" on:click={() => { $on = !$on }}>{$on ? "Dışarıdan durdur" : "Dışarıdan başlat"}</Button>
      <Button class="lab-tick" size="sm" variant="ghost" on:click={() => { $clock = $clock + 60e3 }}>1 dk geçsin</Button>
      <Badge class="lab-phase">{$phase}</Badge>
      <Badge class="lab-count" tone="info">{`Tur ${$laps} · Sıfırlama ${$resets}`}</Badge>
    </div>

    {/* .lab-down: a three-minute countdown driven from outside.
        - bind:running={$on}: the "Dışarıdan başlat" button above starts it, and the timer's own button writes back.
        - warning / danger: time left (ms) at which the colours change: 2 min and 1 min.
        - step={30e3}: the add button adds 30 s; labels.add names it "+30 sn".
        - onPhase / onReset: feed the badges above.
        - labels.name: the accessible name of the digits ("Açılış sayacı: 3:00"); labels.overtime is said once in
          the live region when the time runs out.
        - motion={{ pulse: false }}: keep the rolling digits and the phase pop, but no endless pulse in overtime
          (calmer for a speaker on stage). */}
    <StageTimer class="lab-down" duration={3 * 60e3} warning={2 * 60e3} danger={60e3} step={30e3} now={() => $clock}
      bind:running={$on} onPhase={(p: StagePhase) => { $phase = p }} onReset={() => { $resets = $resets + 1 }}
      title="Açılış" labels={{ name: "Açılış sayacı", add: "+30 sn", overtime: "Süre aşıldı!" }} motion={{ pulse: false }} />

    {/* .lab-up: a stopwatch (mode="up", duration={0}: no limit, so no phases) that fills its box (layout="full").
        keys="global": Space / R / L / + work anywhere on the page outside text fields; onLap reports each lap;
        motion={false}: no motion at all. */}
    <StageTimer class="lab-up" mode="up" duration={0} now={() => $clock} keys="global" layout="full"
      labels={{ name: "Kronometre", lap: "Tur" }} onLap={(l: StageLap) => { $laps = l.n }} motion={false} />

    {/* .lab-quiet: a bare display with no buttons (controls={false}), no laps and no keys (keys={false}), and our own
        time text: `format` gets the ms shown and the phase. A display like this is driven by bind:running from
        elsewhere, e.g. the moderator's tablet. */}
    <StageTimer class="lab-quiet" duration={90e3} controls={false} laps={false} keys={false} labels={{ name: "Sahne ekranı" }}
      format={(ms: number, phase: StagePhase) => `${Math.round(ms / 1000)} sn · ${phase}`} now={() => $clock} />
  </div>
}
