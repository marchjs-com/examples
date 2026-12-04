import { Pomodoro, type PomodoroPhase } from "march/time"
import { Badge } from "march/ui"

// PomodoroLab: every Pomodoro prop in one place, the full-featured reference example.
// Props used: focus, shortBreak, longBreak, longEvery, autoStartBreaks, autoStartFocus, phase + setPhase (bind:phase),
// task + setTask (bind:task), taskField, focusToday + setFocusToday (bind:focusToday), showToday, ring, size, thickness,
// colors, labels (every text, including the `sessions` and `started` functions), keys, motion
// ({ morph, breathe, digits, duration }), onPhase, onComplete, onAlert, onStart, onPause, class.
// Use it to look up a prop and as the fixture PomodoroLab.test.tsx checks. The phases are short (30 s focus, 15 s break)
// so you can watch a whole cycle in a minute.

export function PomodoroLab() {
  let $phase: PomodoroPhase = "focus"
  let $task = "Bilet sayfası"
  let $today = 0
  let $events = 0
  let $alerts = 0
  let $state = "hazır"
  return <div sx={{ flex: "col", gap: 3 }}>
    {/* The badges show what the callbacks and bindings report; the lab-… classes are hooks for the tests. */}
    <div sx={{ flex: ["row", "wrap"], gap: 2 }}>
      <Badge class="lab-phase">{$phase}</Badge>
      <Badge class="lab-events" tone="info">{`${$events} evre`}</Badge>
      <Badge class="lab-alerts" tone="warn">{`${$alerts} zil`}</Badge>
      <Badge class="lab-state">{$state}</Badge>
    </div>
    {/* Pomodoro props, one idea each:
        - focus={0.5} shortBreak={0.25} longBreak={0.5}: minutes (30 s, 15 s, 30 s); longEvery={2}: a long break after
          every second focus session and two session dots.
        - autoStartBreaks / autoStartFocus={false}: every phase waits for a press (the default, written out).
        - bind:phase: the phase chips and the cycle write `$phase`; setting it from outside stops and fills the timer.
        - bind:task + taskField: the task input; bind:focusToday + showToday: the day's focus total under the controls.
        - ring="elapsed": the ring fills up instead of running down; size / thickness: its diameter and stroke.
        - colors: a theme colour token per phase.
        - labels: every text. `sessions(done, of)` names the dots for screen readers, `started(name)` is announced when
          a phase begins.
        - keys: true = Space / S while the focus is inside ("global" would listen on the whole page, false none).
        - motion: morph and breathe stay on, digits={false} shows the time as plain text, duration sets the morph's ms.
        - onPhase / onComplete / onAlert / onStart / onPause: the lifecycle; onComplete and onAlert fire only when a
          phase runs out, never on a skip. */}
    <Pomodoro class="lab-timer" focus={0.5} shortBreak={0.25} longBreak={0.5} longEvery={2}
      autoStartBreaks={false} autoStartFocus={false}
      bind:phase={$phase} bind:task={$task} taskField bind:focusToday={$today} showToday
      ring="elapsed" size={240} thickness={12}
      colors={{ focus: "brand-purple", shortBreak: "brand-green", longBreak: "brand-gold" }}
      labels={{ focus: "Odak", shortBreak: "Kısa mola", longBreak: "Uzun mola", start: "Başlat", pause: "Duraklat", resume: "Sürdür",
        skip: "Atla", reset: "Sıfırla", phases: "Evre", task: "İş", taskPlaceholder: "Ne yapıyorsun?", today: "Bugün",
        sessions: (d: number, n: number) => `${d} / ${n} oturum`, started: (name: string) => `${name} başladı` }}
      keys motion={{ morph: true, breathe: true, digits: false, duration: 500 }}
      onPhase={() => { $events = $events + 1 }} onComplete={() => { $state = "bitti" }} onAlert={() => { $alerts = $alerts + 1 }}
      onStart={() => { $state = "çalışıyor" }} onPause={() => { $state = "durdu" }} />
  </div>
}
