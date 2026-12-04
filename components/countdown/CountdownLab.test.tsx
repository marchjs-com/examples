import { test, expect, renderTest } from "march/testing"
import { CountdownLab } from "./CountdownLab.tsx"

// Tests for CountdownLab. They run in MarchIDE's Tests tab every time you save.
//
// How these tests are written (march/testing):
// - renderTest(() => <CountdownLab />) mounts the Lab in a fresh root and returns a handle `s`.
// - Queries go through s.container, so they only see this test's copy of the Lab (the IDE preview may show another).
// - s.click(element) clicks like a user and waits until the view has updated; s.flush() lets pending updates run.
// - Nothing depends on the real date or time zone: the Lab passes a fake clock (`now`) and an ISO start with its offset.

type Screen = ReturnType<typeof renderTest>
const q = (s: Screen, sel: string) => s.container.querySelector(sel)

// The number each unit shows, whatever the look: the upper flap of a card, plain text, the rolling digits or the
// number in the middle of a ring.
const faces = (el: Element) => [...el.querySelectorAll(".m-cd-unit")]
  .map((u) => u.querySelector(".m-cd-top .m-cd-face, .m-cd-num, .m-roll-vis, .m-ring-text")!.textContent)

// Proves the split into units: two digits per card, days folded into hours when days are not shown, our own `format`,
// the timer role and the accessible name from labels.name.
test("units, two-digit cards, folded days, role and name", () => {
  const s = renderTest(() => <CountdownLab />)
  expect(faces(q(s, ".lab-flip")!)).toEqual(["02", "03", "04", "05"])
  expect(faces(q(s, ".lab-roll")!)).toEqual(["51", "04", "05"])
  expect(faces(q(s, ".lab-plain")!)).toEqual(["2d", "3h", "4m", "5s"])
  expect(q(s, ".lab-flip")!.getAttribute("role")).toBe("timer")
  expect(q(s, ".lab-ring")!.getAttribute("aria-label")!.startsWith("Kapılara: ")).toBe(true)
})

// Proves the `now` hook: a clock that reads a signal moves every countdown at once, and our unit words are used.
test("a signal clock moves the numbers at once; own unit words", async () => {
  const s = renderTest(() => <CountdownLab />)
  await s.click(q(s, ".lab-minute")!)
  await s.flush()
  expect(faces(q(s, ".lab-flip")!)).toEqual(["02", "03", "03", "05"])
  expect([...q(s, ".lab-ring")!.querySelectorAll(".m-cd-label")].map((l) => l.textContent)).toEqual(["gün", "saat", "dk"])
})

// Proves the end: the units give way to the end slot (our own node in .lab-plain), onEnd fires once, and moving the
// clock back brings the units back.
test("the end slot replaces the units, onEnd fires once, going back restores them", async () => {
  const s = renderTest(() => <CountdownLab />)
  await s.click(q(s, ".lab-end")!)
  await s.flush()
  expect(q(s, ".lab-flip .m-cd-end")).toBeTruthy()
  expect(q(s, ".lab-plain .m-cd-end")!.textContent).toBe("Kapılar açık")
  expect(q(s, ".lab-ended")!.textContent).toBe("Bitti: 1")
  await s.click(q(s, ".lab-back")!)
  await s.flush()
  expect(q(s, ".lab-flip .m-cd-end")).toBeFalsy()
  expect(faces(q(s, ".lab-flip")!)).toEqual(["02", "03", "04", "05"])
})
