// Tests for ShareOutputsLab. They run in MarchIDE's Tests tab every time you save.
//
// How these tests are written (march/testing):
// - renderTest(() => <ShareOutputsLab />) mounts the component in a fresh, isolated root and returns a handle `s`.
// - s.get(selector) finds one element (or null); s.sees(text) reads the visible text; s.click(target) acts like a
//   user (a target is a visible text, a label or an element) and waits for the view to update, so tests that interact
//   are async.
// - The tests check what a user or a screen reader can see (the button text, aria-pressed, the status line), not
//   internal state, so they keep passing when the component's internals change.
// To adapt them: copy one test, change the selector or the expected text.
import { test, expect, renderTest } from "march/testing"
import { ShareOutputsLab } from "./ShareOutputsLab.tsx"

// Three sizes start selected: the main button's text and the Lab's status line both say so.
test("seçili boyut sayısı oluştur düğmesinde ve durum satırında", async () => {
  const s = renderTest(() => <ShareOutputsLab />)
  expect(s.sees("3 dosya oluştur")).toBe(true)
  expect(s.sees("seçili: 3")).toBe(true)
})

// A tile is a toggle button (aria-pressed): pressing an unselected one selects it and the count goes up by one.
test("bir karoya basmak onu seçer, sayı artar", async () => {
  const s = renderTest(() => <ShareOutputsLab />)
  const pin = s.get('.lab-share [data-id="pin"]')!
  expect(pin.getAttribute("aria-pressed")).toBe("false")
  await s.click(pin)
  expect(pin.getAttribute("aria-pressed")).toBe("true")
  expect(s.sees("4 dosya oluştur")).toBe(true)
})

// Choosing the blur-fill mode writes it to the Lab's variable (bind:mode), which the status line prints.
test("kip seçimi bind:mode ile durum satırına yazılır", async () => {
  const s = renderTest(() => <ShareOutputsLab />)
  await s.click("Bulanık")
  expect(s.sees("kip: blur-fill")).toBe(true)
})

// The safe-area button (bind:safeArea) draws the hatched strips on the story tile: none before, some after, and the
// status line follows.
test("güvenli alan düğmesi hikâye karosunda şeritleri açar", async () => {
  const s = renderTest(() => <ShareOutputsLab />)
  expect(s.get('.lab-share [data-id="story"] .m-share-safe')).toBe(null)
  await s.click(s.get('.lab-share [aria-label="Güvenli alan"]')!)
  expect(s.sees("güvenli: açık")).toBe(true)
  expect(s.get('.lab-share [data-id="story"] .m-share-safe')).not.toBe(null)
})
