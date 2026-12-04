import { Pomodoro } from "march/time"

// An interval workout (HIIT) built on Pomodoro: 45 seconds of work, 15 seconds to breathe, and after every fourth round
// a one-minute water break. The rounds flow on by themselves, so nobody has to touch the screen with sweaty hands.
// It shows that Pomodoro is really a "work / short rest / long rest" cycle: rename the phases and pick the lengths.

export function IntervalWorkout() {
  // Pomodoro props:
  // - focus / shortBreak / longBreak: phase lengths in MINUTES; fractions work (0.75 = 45 s, 0.25 = 15 s).
  // - longEvery={4}: a long break after every 4 work rounds; it is also the number of dots under the ring.
  // - autoStartBreaks + autoStartFocus: the next phase starts by itself, both ways.
  // - taskField={false} / showToday={false}: no task input and no day total, a clean face for a workout.
  // - size / thickness: a smaller, chunkier ring than the default 260 / 14.
  // - colors: one theme colour token per phase; the whole timer (ring, chips, dots, button) takes the phase colour.
  // - labels: our own phase names and start text (every text is replaceable).
  // Motion: a phase change morphs the ring (it dips, loses its colour and comes back in the next one), breaks breathe
  // gently, the time rolls digit by digit. motion={false} turns all of it off; reduced motion does too.
  // Keyboard: Space starts / pauses and S skips while the focus is inside the timer.
  return <Pomodoro focus={0.75} shortBreak={0.25} longBreak={1} longEvery={4} autoStartBreaks autoStartFocus
    taskField={false} showToday={false} size={220} thickness={18}
    colors={{ focus: "brand-pink", shortBreak: "brand-green", longBreak: "brand-blue" }}
    labels={{ focus: "Çalış", shortBreak: "Nefes", longBreak: "Su molası", start: "Hadi başla" }} />
}
