import { test, expect, renderTest } from "march/testing"
import { TitleDetailLab } from "./TitleDetailLab.tsx"

// Tests for TitleDetailLab. They run in the MarchIDE "Tests" tab each time you save.
// What they cover: the dialog with our class, our Play text and only the sections we asked for, and closing it.
// The dialog is drawn in a layer above the page (a portal), so these tests look for it in the whole document.
//
// How the MarchIDE test API works:
// - test(name, fn): one test; fn may be async when it clicks or waits.
// - renderTest(() => <X />): renders the component off screen and returns a screen driver `s`.
// - s.get(selector) / s.all(selector): querySelector / querySelectorAll inside the rendered component.
// - s.click(target): clicks an element (or a selector), then lets the reactive updates settle (await it).
// - s.sees(text) is true when that text is on screen.
// - expect(x).toBe(y), toBeTruthy, toBeFalsy…: the assertions, as in Jest or Vitest.

// Proves sections / actions / labels: Play with our text, no My List button, the About heading from our function.
test("seçilen bölüm ve eylemler, kendi metinler", () => {
  renderTest(() => <TitleDetailLab />)
  const d = document.querySelector(".lab-detail")!
  expect(d.querySelector(".m-tdetail-play")!.textContent).toBe("Başlat")
  expect(d.querySelector(".m-tdetail-add")).toBe(null)
  expect(d.textContent!.includes("Lab yapımı üzerine")).toBe(true)
})

// Proves onClose: the close button (our label) closes it.
test("kapatma düğmesi", async () => {
  const s = renderTest(() => <TitleDetailLab />)
  await s.click(document.querySelector(".lab-detail .m-tdetail-close")!)
  expect(s.get(".lab-log")!.textContent).toBe("kapandı")
})
