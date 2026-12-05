// Tests for EmojiBurstLab. They run in MarchIDE's Tests tab every time you save.
//
// How these tests are written (march/testing):
// - renderTest(() => <EmojiBurstLab />) mounts the Lab in a fresh, isolated root and returns a handle `s`.
// - s.click("text") clicks the button showing that text (or a switch's label). The burst's pieces live in the fx layer
//   above everything (`.m-eburst-piece`), outside the Lab's root, so `pieces` counts them in the whole document.
// - A burst is off under reduced motion, and a test browser may ask for reduced motion: `burstsOn` reads the same
//   media query EmojiBurst follows, so each test expects pieces only where the browser lets them fly.
// - We count the pieces right after the press (they are created at once) and never wait for the flight, so the
//   tests do not depend on timing. Pieces of an earlier burst may still be flying: we compare before / after.
// To adapt them: copy one test, change the button you click or the expected count.
import { test, expect, renderTest } from "march/testing"
import { EmojiBurstLab } from "./EmojiBurstLab.tsx"

// the pieces fly in the page-wide fx layer, outside the test's own root: count them in the whole document
const pieces = (_s: unknown, sel = ".m-eburst-piece") => document.querySelectorAll(sel).length
const burstsOn = !globalThis.matchMedia?.("(prefers-reduced-motion: reduce)").matches

// Pressing the child bursts `count` pieces (14) and the child's own click still runs.
test("basınca 14 parça patlar, düğmenin tıklaması da çalışır", async () => {
  const s = renderTest(() => <EmojiBurstLab />)
  const before = pieces(s)
  await s.click("Patlat")
  expect(pieces(s) - before).toBe(burstsOn ? 14 : 0)
  expect(s.sees("Basış: 1")).toBe(true)
  s.dispose()
})

// With the stickers switch on, every second piece is a sticker image.
test("çıkartmalar her ikinci parçada", async () => {
  const s = renderTest(() => <EmojiBurstLab />)
  await s.click("Çıkartmalar")
  const before = pieces(s, ".m-eburst-piece.is-sticker")
  await s.click("Patlat")
  expect(pieces(s, ".m-eburst-piece.is-sticker") - before).toBe(burstsOn ? 7 : 0)
  s.dispose()
})

// motion={false}: no pieces at all, but the actions themselves still happen (the counters move).
test("hareket kapalıyken patlama yok, eylem sürer", async () => {
  const s = renderTest(() => <EmojiBurstLab />)
  await s.click("Hareket")
  const before = pieces(s)
  await s.click("Kutla")
  await s.click("Patlat")
  expect(pieces(s) <= before).toBe(true)   // no new pieces (an earlier burst may have finished meanwhile)
  expect(s.sees("Basış: 1 · Kutlama: 1")).toBe(true)
  s.dispose()
})
