import { test, expect, renderTest } from "march/testing"
import { StageTimerLab } from "./StageTimerLab.tsx"

// Tests for StageTimerLab. They run in MarchIDE's Tests tab every time you save.
//
// How these tests are written (march/testing):
// - renderTest(() => <StageTimerLab />) mounts the Lab in a fresh root and returns a handle `s`.
// - Queries go through s.container, so they only see this test's copy of the Lab.
// - The time is read from the digits' accessible name ("<name>: 3:00"), not from the digits themselves: rolling
//   digits keep the old glyph for a moment while they animate, the name always says the new time.
// - The Lab's clock is a signal (`now`), moved one minute per "1 dk geçsin" click, so no test waits for real time.

type Screen = ReturnType<typeof renderTest>
const q = (s: Screen, sel: string) => s.container.querySelector(sel)
// The time a timer shows, from its role="timer" element's name.
const time = (s: Screen, sel: string) => q(s, `${sel} [role=timer]`)!.getAttribute("aria-label")!.split(": ").slice(1).join(": ")

// Proves bind:running and the phases: started from outside, a minute later the timer is in the warning phase, and
// past the end it counts overtime with a "+" and the overtime class.
test("started from outside, the phases follow the time left", async () => {
  const s = renderTest(() => <StageTimerLab />)
  expect(time(s, ".lab-down")).toBe("3:00")
  await s.click(q(s, ".lab-run")!)
  await s.click(q(s, ".lab-tick")!)
  expect(time(s, ".lab-down")).toBe("2:00")
  expect(q(s, ".lab-phase")!.textContent).toBe("warning")
  await s.click(q(s, ".lab-tick")!)
  await s.click(q(s, ".lab-tick")!)
  expect(time(s, ".lab-down")).toBe("+0:00")
  expect(q(s, ".lab-down")!.classList.contains("m-stage-overtime")).toBe(true)
})

// Proves `step` with its own label and the reset: +30 s, then reset brings back the duration and calls onReset.
test("own add step and reset", async () => {
  const s = renderTest(() => <StageTimerLab />)
  expect(q(s, ".lab-down .m-stage-add")!.textContent).toContain("+30 sn")
  await s.click(q(s, ".lab-down .m-stage-add")!)
  expect(time(s, ".lab-down")).toBe("3:30")
  await s.click(q(s, ".lab-down .m-stage-reset")!)
  expect(time(s, ".lab-down")).toBe("3:00")
  expect(q(s, ".lab-count")!.textContent).toBe("Tur 0 · Sıfırlama 1")
})

// Proves the stopwatch and the bare display: a lap after one minute is listed with its split and reported by onLap;
// the display without controls shows our `format` text.
test("stopwatch laps; a display without buttons uses its own format", async () => {
  const s = renderTest(() => <StageTimerLab />)
  expect(q(s, ".lab-up")!.classList.contains("m-stage-full")).toBe(true)
  await s.click(q(s, ".lab-up .m-stage-toggle")!)
  await s.click(q(s, ".lab-tick")!)
  await s.click(q(s, ".lab-up .m-stage-lap")!)
  expect(q(s, ".lab-count")!.textContent).toBe("Tur 1 · Sıfırlama 0")
  expect(q(s, ".lab-up .m-stage-lap-split")!.textContent).toBe("1:00")
  expect(q(s, ".lab-quiet .m-stage-controls")).toBeFalsy()
  expect(time(s, ".lab-quiet")).toBe("90 sn · warning")
})
