// Tests for PathDrawLab. They run in MarchIDE's Tests tab every time you save.
//
// How these tests are written (march/testing):
// - renderTest(() => <PathDrawLab />) mounts the Lab in a fresh, isolated root and returns a handle `s`.
// - s.click("text") clicks the button with that text and waits for the update; s.sees(text) checks the page.
// - s.get(selector) looks in the whole page, so every selector starts with the Lab's class `.lab-draw`.
// - No test waits for an animation: they first press "Hareketi kapat" (motion={false}), and then a drawing is complete
//   the moment it is asked to draw, and onDone has already run.
// - s.dispose() at the end removes the Lab, so the next test starts on an empty page.
// To adapt them: copy one test, change the button you click or the expected text.
import { test, expect, renderTest } from "march/testing"
import { PathDrawLab } from "./PathDrawLab.tsx"

// The signature is a named image; each stroke takes the default look or its own; the own <svg> is decoration.
test("ad, çizgi renkleri ve kendi svg'miz", async () => {
  const s = renderTest(() => <PathDrawLab />)
  const sign = s.get(".lab-draw .lab-sign")!
  expect(sign.getAttribute("role")).toBe("img")
  expect(sign.getAttribute("aria-label")).toBe("İmza")
  const strokes = Array.from(sign.querySelectorAll("path")) as SVGElement[]
  expect(strokes.length).toBe(3)
  expect(strokes[0]!.style.getPropertyValue("stroke")).toBe("var(--m-accent, var(--m-primary))")
  expect(strokes[2]!.style.getPropertyValue("stroke")).toBe("var(--m-cat-2)")
  expect(strokes[2]!.getAttribute("stroke-width")).toBe("6")
  expect(s.get(".lab-draw .lab-own")!.getAttribute("aria-hidden")).toBe("true")
  s.dispose()
})

// trigger="manual": nothing runs until `play` changes; each change draws again and calls onDone.
test("play her değişince yeniden çizer", async () => {
  const s = renderTest(() => <PathDrawLab />)
  await s.click("Hareketi kapat")
  expect(s.sees("Bitti: 0")).toBe(true)
  await s.click("Yeniden çiz")
  await s.flush()
  expect(s.sees("Bitti: 1")).toBe(true)
  expect(s.get(".lab-draw .lab-sign path")!.getAttribute("pathLength")).toBe("1")
  await s.click("Yeniden çiz")
  await s.flush()
  expect(s.sees("Bitti: 2")).toBe(true)
  s.dispose()
})

// fill: hidden (fill-opacity 0) until the hexagon has been drawn; trigger="hover" draws it when the pointer enters.
test("dolgu çizimden sonra görünür", async () => {
  const s = renderTest(() => <PathDrawLab />)
  await s.click("Hareketi kapat")
  const hex = s.get(".lab-draw .lab-hex")!
  const shape = hex.querySelector("path") as SVGElement
  expect(shape.style.getPropertyValue("fill")).toBe("var(--m-cat-5)")
  expect(shape.style.getPropertyValue("fill-opacity")).toBe("0")
  hex.dispatchEvent(new PointerEvent("pointerenter"))
  await s.flush()
  expect(shape.style.getPropertyValue("fill-opacity")).toBe("1")
  s.dispose()
})
