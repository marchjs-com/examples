import { StageTimer } from "march/time"

// A one-minute plank: a playful, minimal StageTimer. The last 20 seconds turn the digits yellow, the last 10 red, and
// past the minute it counts the extra seconds up in red ("Bırakabilirsin": you can let go).
// Use StageTimer like this for any single timed effort with a clear "almost done": a plank, a speech drill, a quiz round.

export function PlankTimer() {
  // StageTimer props:
  // - duration={60e3}: one minute, in ms.
  // - warning={20e3} / danger={10e3}: time LEFT at which the warning and danger phases start (defaults 5 min and
  //   1 min, far too long for a plank).
  // - step={false}: hides the "+1 min" button; laps={false}: hides the lap button and list. Only start / pause and
  //   reset are left, so there is nothing to think about mid-plank.
  // - title: a heading above the digits.
  // - labels: our own words for the start button and the overtime announcement.
  // Keyboard: the timer has focus after a click (keys="self", the default): Space starts and pauses, R resets.
  // Motion: changed digits roll, a phase change pops them, overtime pulses; motion={false} turns all of it off.
  return <StageTimer duration={60e3} warning={20e3} danger={10e3} step={false} laps={false}
    title="Plank 🧘" labels={{ start: "Hadi!", overtime: "Bırakabilirsin" }} />
}
