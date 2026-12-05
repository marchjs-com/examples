// Tests for BentoGridLab. They run in MarchIDE's Tests tab every time you save.
//
// How these tests are written (march/testing):
// - renderTest(() => <BentoGridLab />) mounts the Lab in a fresh, isolated root and returns a handle `s`.
// - s.click("text") clicks the element that shows that text (or has it as its accessible name), like a user, and
//   waits for the view to update; s.press(key, element) presses a key on an element; s.flush() lets updates settle.
// - s.get(selector) returns an element; s.sees(text) says whether the page shows a text.
// - The grid has the Lab's class `lab-bento`; each tile is `.m-bento-tile` with its id in `data-key`.
// The tests only read the Lab's own Turkish texts and classes, so they pass in any page language.
// To adapt them: copy one test, change the button you click or the expected text.
import { test, expect, renderTest } from "march/testing"
import { BentoGridLab } from "./BentoGridLab.tsx"

// The tiles are drawn in order with their own render content; the grid is named by labels.grid.
test("karolar sırayla ve kendi içeriğimizle çizilir", async () => {
  const s = renderTest(() => <BentoGridLab />)
  await s.flush()
  expect(s.get(".lab-bento")?.getAttribute("aria-label")).toBe("Ana sayfa karoları")
  expect(s.get(".lab-bento .m-bento-tile")?.getAttribute("data-key")).toBe("a")
  expect(s.sees("#1")).toBe(true)
})

// A tile with onClick is one big button.
test("tıklanabilir karo çalışır", async () => {
  const s = renderTest(() => <BentoGridLab />)
  await s.click("Görevler")
  expect(s.sees("tıklanan: Görevler")).toBe(true)
})

// Edit mode: ArrowDown on a tile's resize handle makes it taller (Shift + ArrowDown on the tile does the same), and
// onChange writes the new span back.
test("düzenleme kipinde tutamak ve ok boyutlandırır", async () => {
  const s = renderTest(() => <BentoGridLab />)
  await s.click("Düzenle")
  await s.flush()
  expect(s.get(".lab-bento [data-key=e] .m-bento-resize")?.getAttribute("aria-label")).toBe("Notlar boyutu")
  await s.press("ArrowDown", s.get(".lab-bento [data-key=e] .m-bento-resize"))
  await s.flush()
  expect(s.sees("e:1x2")).toBe(true)
})

// The columns button switches between auto and fixed counts.
test("sütun sayısı değişir", async () => {
  const s = renderTest(() => <BentoGridLab />)
  await s.click("Sütun: otomatik")
  await s.flush()
  expect((s.get(".lab-bento") as HTMLElement | null)?.style.getPropertyValue("--m-bento-cols")).toBe("2")
})
