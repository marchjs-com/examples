// Tests for ShapeMorphLab. They run in MarchIDE's Tests tab every time you save.
//
// How these tests are written (march/testing):
// - renderTest(() => <ShapeMorphLab />) mounts the Lab in a fresh, isolated root and returns a handle `s`.
// - s.click("text") clicks the button with that text and waits for the update; s.sees(text) checks the page.
// - s.get(selector) looks in the whole page, so every selector starts with the Lab's class `.lab-shape`.
// - The box carries the shape it shows in data-m-shape. No test waits for a morph: they first press "Hareketi kapat"
//   (motion={false}), so the shape changes the moment it is asked to, and the cycle stops.
// - s.dispose() at the end removes the Lab, so the next test starts on an empty page.
// To adapt them: copy one test, change the button you click or the expected shape.
import { test, expect, renderTest } from "march/testing"
import { ShapeMorphLab } from "./ShapeMorphLab.tsx"

// The colour field is a named image with its colour and size; the shaped picture is decoration (the img has an alt).
test("ad, renk, boyut ve ilk şekil", async () => {
  const s = renderTest(() => <ShapeMorphLab />)
  const field = s.get(".lab-shape .lab-cycle") as HTMLElement
  expect(field.getAttribute("role")).toBe("img")
  expect(field.getAttribute("aria-label")).toBe("Dönen şekil")
  expect(field.getAttribute("data-m-color")).toBe("brand-purple")
  expect(field.style.inlineSize).toBe("120px")
  expect(field.getAttribute("data-m-shape")).toBe("circle")
  const pic = s.get(".lab-shape .lab-pic")!
  expect(pic.getAttribute("aria-hidden")).toBe("true")
  expect(pic.querySelector("img")!.getAttribute("alt")).toBe("Dağlar ve güneş")
  s.dispose()
})

// The controlled shape follows the Segmented; onShape reports it.
test("denetimli şekil ve onShape", async () => {
  const s = renderTest(() => <ShapeMorphLab />)
  await s.click("Hareketi kapat")
  await s.click("Yıldız")
  await s.flush()
  expect(s.get(".lab-shape .lab-pic")!.getAttribute("data-m-shape")).toBe("star")
  expect(s.sees("Son şekil: star")).toBe(true)
  s.dispose()
})

// hover: the pointer over the picture makes it a flower; leaving brings back the controlled shape.
test("üzerine gelince çiçek olur", async () => {
  const s = renderTest(() => <ShapeMorphLab />)
  await s.click("Hareketi kapat")
  const pic = s.get(".lab-shape .lab-pic")!
  pic.dispatchEvent(new PointerEvent("pointerenter"))
  await s.flush()
  expect(pic.getAttribute("data-m-shape")).toBe("flower")
  pic.dispatchEvent(new PointerEvent("pointerleave"))
  await s.flush()
  expect(pic.getAttribute("data-m-shape")).toBe("circle")
  s.dispose()
})
