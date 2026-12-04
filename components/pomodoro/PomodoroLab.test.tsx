import { test, expect, renderTest } from "march/testing"
import { PomodoroLab } from "./PomodoroLab.tsx"

// Tests for PomodoroLab. They run in MarchIDE's Tests tab every time you save.
//
// How these tests are written (march/testing):
// - renderTest(() => <PomodoroLab />) mounts the Lab in a fresh root and returns a handle `s`.
// - Queries go through s.container, so they only see this test's copy of the Lab.
// - No test waits for a phase to run out: they start, pause and skip, which happen at once. The checked texts are the
//   ones the Lab passes in `labels`, so the machine's language does not matter.

type Screen = ReturnType<typeof renderTest>
const q = (s: Screen, sel: string) => s.container.querySelector(sel)

// Proves the labels: the timer is named "<phase>: <time>", the session dots use our `sessions` text, and the main
// button uses our start text.
test("timer, dots and button use our own texts", () => {
  const s = renderTest(() => <PomodoroLab />)
  expect(q(s, ".lab-timer [role=timer]")!.getAttribute("aria-label")).toBe("Odak: 00:30")
  expect(q(s, ".lab-timer .m-pomodoro-dots")!.getAttribute("aria-label")).toBe("0 / 2 oturum")
  expect(q(s, ".lab-timer .m-pomodoro-toggle")!.textContent).toContain("Başlat")
})

// Proves onStart and onPause: the main button starts, a second press pauses.
test("start and pause call onStart and onPause", async () => {
  const s = renderTest(() => <PomodoroLab />)
  await s.click(q(s, ".lab-timer .m-pomodoro-toggle")!)
  expect(q(s, ".lab-state")!.textContent).toBe("çalışıyor")
  await s.click(q(s, ".lab-timer .m-pomodoro-toggle")!)
  expect(q(s, ".lab-state")!.textContent).toBe("durdu")
})

// Proves skip, bind:phase and onPhase: skipping focus moves to the short break, the bound signal and the callback
// follow, and the timer is full again for the new phase. A skip is not a completion, so no alert rings.
test("skip goes to the short break; bind:phase and onPhase follow", async () => {
  const s = renderTest(() => <PomodoroLab />)
  await s.click(q(s, ".lab-timer .m-pomodoro-skip")!)
  await s.flush()
  expect(q(s, ".lab-phase")!.textContent).toBe("shortBreak")
  expect(q(s, ".lab-events")!.textContent).toBe("1 evre")
  expect(q(s, ".lab-alerts")!.textContent).toBe("0 zil")
  expect(q(s, ".lab-timer [role=timer]")!.getAttribute("aria-label")).toBe("Kısa mola: 00:15")
})
