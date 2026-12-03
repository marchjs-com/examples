import { test, expect, renderTest } from "march/testing"
import { SpeakerLabelLab } from "./SpeakerLabelLab.tsx"

// Tests for SpeakerLabelLab. They run in the MarchIDE "Tests" tab each time you save.
// What they cover: the three variants (chip, label, text), Turkish versus English upper-casing, and where the color
// comes from (derived from the name, or given).
//
// How the MarchIDE test API works:
// - test(name, fn): one test; fn may be async when it clicks.
// - renderTest(() => <SpeakerLabelLab />): renders the component off screen and returns a screen driver `s`.
// - s.get(selector) / s.all(selector): querySelector / querySelectorAll inside the rendered component.
// - s.click(target): clicks an element by its text or a selector, then lets the reactive updates settle (await it).
// - expect(x).toBe(y), toContain…: the assertions, as in Jest or Vitest.
// The selectors are the lab-* classes of SpeakerLabelLab.tsx.

// Proves the variants and the language: the chip shows the name as written; after one click on the variant button the
// label variant writes "[İNCİ]" with the Turkish dotted capitals, while the same name with lang="en" gives "[INCI]";
// after a second click the text variant carries the m-spk-text class.
test("biçimler: çip, Türkçe büyük harfli etiket, renkli ad", async () => {
  const s = renderTest(() => <SpeakerLabelLab />)
  expect(s.get(".lab-main")!.textContent).toBe("inci")
  await s.click(".lab-variant")
  expect(s.get(".lab-main")!.textContent).toBe("[İNCİ]")
  expect(s.get(".lab-en")!.textContent).toBe("[INCI]")
  await s.click(".lab-variant")
  expect(s.get(".lab-main")!.classList.contains("m-spk-text")).toBe(true)
})

// Proves the color rules: a given color token becomes the --m-spk custom property (so "brand-pink" wins over the
// name), and the helper output line shows the slot and colors speakerSlot / speakerColor return, including the
// explicit "brand-blue" override.
test("renk addan gelir ya da verilir", () => {
  const s = renderTest(() => <SpeakerLabelLab />)
  expect((s.get(".lab-color") as HTMLElement).style.getPropertyValue("--m-spk")).toBe("var(--m-brand-pink)")
  expect(s.get(".lab-slot")!.textContent).toContain("brand-blue")
})
