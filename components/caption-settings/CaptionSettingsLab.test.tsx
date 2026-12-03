import { test, expect, renderTest } from "march/testing"
import { CaptionSettingsLab } from "./CaptionSettingsLab.tsx"

// Tests for CaptionSettingsLab. They run in the MarchIDE "Tests" tab each time you save.
// What they cover: choosing a color (saved, painted on the preview, reported by onChange), the reset button, and a
// panel that offers only the controls you asked for.
//
// How the MarchIDE test API works:
// - test(name, fn): one test; fn may be async when it clicks.
// - renderTest(() => <CaptionSettingsLab />): renders the component off screen and returns a screen driver `s`.
// - s.get(selector) / s.all(selector): querySelector / querySelectorAll inside the rendered component.
// - s.click(target): clicks an element by its text, a selector or an element, then lets the reactive updates settle
//   (await it).
// - expect(x).toBe(y), toContain…: the assertions, as in Jest or Vitest.
// The selectors combine the lab-* classes of CaptionSettingsLab.tsx with the panel's own hooks (m-capset-swatches,
// m-capset-stage, m-capset-reset, m-capset-preview).

// Proves the full panel: it is named by labels.title ("Altyazım" = "my captions"); clicking the second color swatch
// (yellow) reports it through onChange, paints the preview stage through the --m-cap-color custom property, and the
// reset button brings white back.
test("renk seçmek kaydeder, önizlemeyi boyar, onChange çağrılır; sıfırla geri döner", async () => {
  const s = renderTest(() => <CaptionSettingsLab />)
  expect(s.get(".lab-all")!.getAttribute("aria-label")).toBe("Altyazım")
  await s.click(s.all(".lab-all .m-capset-swatches")[0]!.querySelectorAll("button")[1]!)
  expect(s.get(".lab-last")!.textContent).toBe("Son renk: #fff35c")
  expect((s.get(".lab-all .m-capset-stage") as HTMLElement).style.getPropertyValue("--m-cap-color")).toBe("#fff35c")
  await s.click(".lab-all .m-capset-reset")
  expect(s.get(".lab-last")!.textContent).toBe("Son renk: #ffffff")
})

// Proves the minimal panel: controls={["size"]} renders exactly one field, preview={false} and reset={false} remove
// the preview and the reset button, and the lab's own signal (passed as value) reads the default size 1.
test("yalnız istenen denetimler; önizlemesiz ve sıfırlamasız", () => {
  const s = renderTest(() => <CaptionSettingsLab />)
  expect(s.all(".lab-own .m-field").length).toBe(1)
  expect(s.get(".lab-own .m-capset-preview")).toBe(null)
  expect(s.get(".lab-own .m-capset-reset")).toBe(null)
  expect(s.get(".lab-size")!.textContent).toBe("Boyut: 1")
})
