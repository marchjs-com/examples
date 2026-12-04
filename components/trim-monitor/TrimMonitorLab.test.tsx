import { test, expect, renderTest } from "march/testing"
import { TrimMonitorLab } from "./TrimMonitorLab.tsx"

// Tests for TrimMonitorLab. They run in the MarchIDE "Tests" tab each time you save.
// What they cover: our name, class and step labels; a trim button sending onTrim and the controlled offset; the
// parts row with only the roll buttons and our own chip; the bare monitor without buttons.
//
// How the MarchIDE test API works:
// - test(name, fn): one test; fn may be async when it clicks or waits.
// - renderTest(() => <TrimMonitorLab />): renders the component off screen and returns a screen driver `s`.
// - s.get(selector) / s.all(selector): querySelector / querySelectorAll inside the rendered component.
// - s.click(target): clicks an element (or a selector), then lets the reactive updates settle (await it).
// - s.sees(text) is true when that text is on screen.
// - expect(x).toBe(y), toContain, toBeTruthy, toBeFalsy...: the assertions, as in Jest or Vitest.
// The selectors combine the lab-* wrapper classes of TrimMonitorLab.tsx with TrimMonitor's own m-tm-* classes.

// Proves labels and steps: the group is named by labels.trim, has our class, and the A row's buttons are named by
// labels.step with our steps (±10, ±1).
test("ad, sınıf ve adım düğmeleri", () => {
  const s = renderTest(() => <TrimMonitorLab />)
  const root = s.get(".lab-main .m-tm")!
  expect(root.getAttribute("aria-label")).toBe("Lab kırpma")
  expect(root.classList.contains("my-trim")).toBe(true)
  const names = s.all(".lab-main .m-tm-steps-a button").map((b: Element) => b.getAttribute("aria-label"))
  expect(names.join(",")).toBe("a −10,a −1,a +1,a +10")
})

// Proves onTrim and offset: +10 on the A side is reported, our count becomes +10 and the monitor shows it.
test("kırpma bildirilir, fark artar", async () => {
  const s = renderTest(() => <TrimMonitorLab />)
  const plus10 = s.all(".lab-main .m-tm-steps-a button")[3]!
  await s.click(plus10)
  expect(s.sees("son a +10")).toBe(true)
  expect(s.sees("fark +10")).toBe(true)
})

// Proves the parts: only the roll row and our chip in the second; no buttons at all in the bare one.
test("parçalar: yalnız roll, kendi çip; çıplakta düğme yok", () => {
  const s = renderTest(() => <TrimMonitorLab />)
  expect(s.get(".lab-parts .m-tm-steps-a")).toBe(null)
  expect(s.get(".lab-parts .m-tm-steps-roll")).toBeTruthy()
  expect(s.sees("Kendi çipim")).toBe(true)
  expect(s.get(".lab-bare .m-tm-steps")).toBe(null)
})
