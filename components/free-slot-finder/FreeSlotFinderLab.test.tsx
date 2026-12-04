import { test, expect, renderTest } from "march/testing"
import { findFreeSlots } from "march/time"
import { FreeSlotFinderLab } from "./FreeSlotFinderLab.tsx"

// Tests for FreeSlotFinderLab. They run in MarchIDE's Tests tab every time you save.
//
// How these tests are written (march/testing):
// - findFreeSlots is a pure function, so the first test calls it directly, without any DOM.
// - renderTest(() => <FreeSlotFinderLab />) mounts the Lab in a fresh root and returns a handle `s`; queries go through
//   s.container, so they only see this test's copy of the Lab.
// - Every date and zone in the Lab is fixed, so nothing depends on today's date or the machine's time zone.

type Screen = ReturnType<typeof renderTest>
const q = (s: Screen, sel: string) => s.container.querySelector(sel)

// Proves the ranking function: one person busy 9–12, the other 13–14, a one-hour meeting between 9 and 15 fits at
// 12:00 and 14:00 only, never overlapping, and the best one has rank 1.
test("findFreeSlots: common free hours, no overlaps, best first", () => {
  const busy = [[{ start: "2026-03-03T09:00", end: "2026-03-03T12:00" }], [{ start: "2026-03-03T13:00", end: "2026-03-03T14:00" }]]
  const out = findFreeSlots(busy, { duration: 60, from: "2026-03-03T09:00", to: "2026-03-03T15:00", step: 30 })
  expect(out.map((s) => s.start).sort()).toEqual(["2026-03-03T12:00", "2026-03-03T14:00"])
  expect(out[0]!.rank).toBe(1)
  expect(out.every((s) => s.free === 2 && s.total === 2)).toBe(true)
})

// Proves picking: a chip lays the band over the timeline and calls onPick and onChange; the same chip again clears it.
test("a pick shows the band and calls onPick; picking again clears it", async () => {
  const s = renderTest(() => <FreeSlotFinderLab />)
  expect(q(s, ".lab-main .m-fsf-chip-best")!.textContent).toBe("Top")
  const chip = q(s, ".lab-main .m-fsf-chip .m-chip2-hit")!
  await s.click(chip)
  expect(q(s, ".lab-main .m-fsf-band")!.classList.contains("is-on")).toBe(true)
  expect(q(s, ".lab-picked")!.textContent!.startsWith("1. ")).toBe(true)
  expect(chip.getAttribute("aria-pressed")).toBe("true")
  await s.click(chip)
  expect(q(s, ".lab-main .m-fsf-band")!.classList.contains("is-on")).toBe(false)
  expect(q(s, ".lab-changes")!.textContent).toBe("2 değişiklik")
})

// Proves the length switch and the quorum: picking 120 minutes reports through onDuration; with quorum={2} the second
// finder offers times where two of the three are free, drawn by our renderChip, and has no ruler.
test("length switch reports; quorum chips use our renderChip", async () => {
  const s = renderTest(() => <FreeSlotFinderLab />)
  const lengths = s.container.querySelectorAll(".lab-main .m-fsf-durations button")
  await s.click(lengths[lengths.length - 1]!)
  expect(q(s, ".lab-len")!.textContent).toBe("120 dk")
  expect(q(s, ".lab-quorum .lab-chip")!.textContent).toContain("(2/3)")
  expect(q(s, ".lab-quorum .m-fsf-ruler")).toBe(null)
  expect(q(s, ".lab-quorum .m-fsf-ruler-none")).toBeTruthy()
})
