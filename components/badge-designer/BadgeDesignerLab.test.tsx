// Tests for BadgeDesignerLab. They run in MarchIDE's Tests tab every time you save.
//
// How these tests are written (march/testing):
// - renderTest(() => <BadgeDesignerLab />) mounts the Lab and returns a handle `s`; s.get / s.all look in the whole
//   page, so every selector starts with the Lab's class `.lab-badge`. s.dispose() removes the Lab at the end.
// - The badges live in PrintPreview's flow (`.m-pp-flow .m-badge-card`); each is named by our labels.badge.
// - Nothing here depends on a clock or the network; no print dialog is opened.
// - s.click("text") clicks a button by its text or accessible name.
// To adapt them: copy one test, change the button you click or the expected text.
import { test, expect, renderTest } from "march/testing"
import { BadgeDesignerLab } from "./BadgeDesignerLab.tsx"

const cards = (s: { all(sel: string): Element[] }) => s.all(".lab-badge .m-pp-flow .m-badge-card")

// One badge per person, named by labels.badge, each with a QR code (the card size has room for one).
test("her kişiye bir yaka kartı", async () => {
  const s = renderTest(() => <BadgeDesignerLab />)
  await s.flush()
  expect(cards(s).length).toBe(3)
  expect(cards(s)[0]?.getAttribute("aria-label")).toBe("Yaka kartı: Ayla Demir")
  expect(cards(s)[0]?.querySelector(".m-qr")).not.toBe(null)
  expect(s.sees("3 kart")).toBe(true)
  s.dispose()
})

// bind:size: the panel's "Etiket" writes back to the Lab; labels have no QR code.
test("etiket boyutu bağlanır, QR kalkar", async () => {
  const s = renderTest(() => <BadgeDesignerLab />)
  await s.flush()
  await s.click("Etiket")
  await s.flush()
  expect(s.sees("boyut: label (70 × 37 mm)")).toBe(true)
  expect(cards(s)[0]?.classList.contains("is-label")).toBe(true)
  expect(s.get(".lab-badge .m-pp-flow .m-qr")).toBe(null)
  s.dispose()
})

// bind:people: our own button adds a person; the badge and the panel's count follow.
test("kişi eklenir", async () => {
  const s = renderTest(() => <BadgeDesignerLab />)
  await s.flush()
  await s.click("Kişi ekle")
  await s.flush()
  expect(cards(s).length).toBe(4)
  expect(s.sees("4 kart")).toBe(true)
  await s.click("Listeyi sıfırla")
  await s.flush()
  expect(cards(s).length).toBe(3)
  s.dispose()
})
