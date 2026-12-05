// Tests for EmojiBurstLab. They run in MarchIDE's Tests tab every time you save.
//
// How these tests are written (march/testing):
// - renderTest(() => <EmojiBurstLab />) mounts the Lab in a fresh, isolated root and returns a handle `s`.
// - s.click("text") clicks the button showing that text (or a switch's label); s.all(selector) lists elements in the
//   whole page: the burst's pieces live in the fx layer above everything (`.m-eburst-piece`), not inside the Lab.
// - A burst is off under reduced motion, and the test browser may ask for it: setReducedMotion(false) (march/motion)
//   pins it for the test, setReducedMotion(null) gives the choice back at the end.
// - We count the pieces right after the press (they are created at once) and never wait for the flight, so the
//   tests do not depend on timing. Pieces of an earlier burst may still be flying: we compare before / after.
// To adapt them: copy one test, change the button you click or the expected count.
import { test, expect, renderTest } from "march/testing"
import { setReducedMotion } from "march/motion"
import { EmojiBurstLab } from "./EmojiBurstLab.tsx"

const pieces = (s: { all(sel: string): Element[] }, sel = ".m-eburst-piece") => s.all(sel).length

// Pressing the child bursts `count` pieces (14) and the child's own click still runs.
test("basınca 14 parça patlar, düğmenin tıklaması da çalışır", async () => {
  setReducedMotion(false)
  const s = renderTest(() => <EmojiBurstLab />)
  const before = pieces(s)
  await s.click("Patlat")
  expect(pieces(s) - before).toBe(14)
  expect(s.sees("Basış: 1")).toBe(true)
  s.dispose()
  setReducedMotion(null)
})

// With the stickers switch on, every second piece is a sticker image.
test("çıkartmalar her ikinci parçada", async () => {
  setReducedMotion(false)
  const s = renderTest(() => <EmojiBurstLab />)
  await s.click("Çıkartmalar")
  const before = pieces(s, ".m-eburst-piece.is-sticker")
  await s.click("Patlat")
  expect(pieces(s, ".m-eburst-piece.is-sticker") - before).toBe(7)
  s.dispose()
  setReducedMotion(null)
})

// motion={false}: no pieces at all, but the actions themselves still happen (the counters move).
test("hareket kapalıyken patlama yok, eylem sürer", async () => {
  setReducedMotion(false)
  const s = renderTest(() => <EmojiBurstLab />)
  await s.click("Hareket")
  const before = pieces(s)
  await s.click("Kutla")
  await s.click("Patlat")
  expect(pieces(s) <= before).toBe(true)   // no new pieces (an earlier burst may have finished meanwhile)
  expect(s.sees("Basış: 1 · Kutlama: 1")).toBe(true)
  s.dispose()
  setReducedMotion(null)
})
