// Tests for TreeSelectLab. They run in MarchIDE's Tests tab every time you save.
//
// How these tests are written (march/testing):
// - renderTest(() => <TreeSelectLab />) mounts the Lab in a fresh, isolated root and returns a handle `s`.
// - s.click("text") clicks the element that shows that text (or has it as its accessible name), like a user, and
//   waits for the view to update; s.flush() lets pending updates settle.
// - s.get(selector) returns an element; s.sees(text) says whether the page shows a text.
// - The several-cities field has the Lab's class `lab-trs`; its chips are `.m-trs-chip`, "+N" is `.m-trs-more`; the
//   panel's rows are `.m-tv-row`.
// To adapt them: copy one test, change the row you click and the value you expect.
import { test, expect, renderTest } from "march/testing"
import { TreeSelectLab } from "./TreeSelectLab.tsx"

// İzmir and Muğla are the whole of Ege: the field shows one chip for the region, drawn by renderChip.
test("tam bölge tek chip olur", () => {
  const s = renderTest(() => <TreeSelectLab />)
  expect(s.get(".lab-trs .m-trs-chip")?.textContent?.trim()).toBe("📍 Ege")
})

// Removing the chip (labels.remove names its button) unchecks the whole region; invalid marks the empty field.
test("chip kaldırılınca bölge boşalır", async () => {
  const s = renderTest(() => <TreeSelectLab />)
  await s.click("Ege çıkar")
  await s.flush()
  expect(s.sees("Son olay: değer: boş")).toBe(true)
  expect(s.get(".lab-trs")?.classList.contains("is-invalid")).toBe(true)
})

// Checking Marmara in the panel checks its enabled cities (Edirne is disabled) and adds a chip.
test("bölgeyi işaretlemek şehirlerini seçer", async () => {
  const s = renderTest(() => <TreeSelectLab />)
  // the field's button is named "Şehirler: 2 şehir seçili" (its name adds the count): open it by its class
  ;(s.get(".lab-trs .m-trs-trigger") as HTMLElement | null)?.click()
  await s.flush()
  await s.click("Marmara")
  await s.flush()
  expect(s.sees("Son olay: değer: ist,brs,izm,mgl")).toBe(true)
})

// "Kilitle" sets disabled: the field's button is off and the clear button is gone.
test("kilit alanı kapatır", async () => {
  const s = renderTest(() => <TreeSelectLab />)
  await s.click("Kilitle")
  await s.flush()
  expect(s.get(".lab-trs .m-trs-trigger")?.hasAttribute("disabled")).toBe(true)
  expect(s.get(".lab-trs .m-trs-clear")).toBe(null)
})
