// Tests for TransferListLab. They run in MarchIDE's Tests tab every time you save.
//
// How these tests are written (march/testing):
// - renderTest(() => <TransferListLab />) mounts the Lab in a fresh, isolated root and returns a handle `s`.
// - s.click("text") clicks the element that shows that text (or has it as its accessible name), like a user, and
//   waits for the view to update; s.flush() lets pending updates settle.
// - s.get(selector) returns an element; s.sees(text) says whether the page shows a text.
// - The component gets the Lab's class `lab-tfl`; its lists are `.m-tfl-available` and `.m-tfl-chosen`, the move
//   buttons `.m-tfl-in`, `.m-tfl-all-in`, `.m-tfl-out`, `.m-tfl-all-out`.
// To adapt them: copy one test, change the row or the button you click and the text you expect.
import { test, expect, renderTest } from "march/testing"
import { TransferListLab } from "./TransferListLab.tsx"

// Check a song (a click on its row), then "Listeye ekle" (labels.toChosen): onMove reports it, the row changes sides.
test("işaretlenen şarkı listeye geçer", async () => {
  const s = renderTest(() => <TransferListLab />)
  await s.click("Gesi Bağları")
  await s.click("Listeye ekle")
  await s.flush()
  expect(s.sees("1 şarkı → chosen")).toBe(true)
  expect(s.get(".lab-tfl .m-tfl-chosen")?.textContent?.includes("Gesi Bağları")).toBe(true)
})

// "Hepsini ekle" stops at max (4): the disabled song stays, and only three of the four free songs fit.
test("max listeyi dört şarkıda tutar", async () => {
  const s = renderTest(() => <TransferListLab />)
  await s.click("Hepsini ekle")
  await s.flush()
  expect(s.sees("3 şarkı → chosen")).toBe(true)
  expect(s.get(".lab-tfl .m-tfl-chosen .m-tfl-count")?.textContent).toBe("4 şarkı")
  expect(s.get(".lab-tfl .m-tfl-all-in")?.hasAttribute("disabled")).toBe(true)
})

// Emptying the list shows our own empty state (empty prop) and marks the control invalid.
test("boş liste kendi boş durumunu gösterir", async () => {
  const s = renderTest(() => <TransferListLab />)
  await s.click("Listeyi boşalt")
  await s.flush()
  expect(s.sees("Liste boş — şarkı ekleyin")).toBe(true)
  expect(s.get(".lab-tfl")?.classList.contains("is-invalid")).toBe(true)
})

// "Kilitle" sets disabled: every move button and every row is off.
test("kilit her şeyi kapatır", async () => {
  const s = renderTest(() => <TransferListLab />)
  await s.click("Kilitle")
  await s.flush()
  expect(s.get(".lab-tfl")?.classList.contains("is-locked")).toBe(true)
  expect(s.get(".lab-tfl .m-tfl-all-in")?.hasAttribute("disabled")).toBe(true)
})
