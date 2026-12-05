// Tests for ShortcutRecorderLab. They run in MarchIDE's Tests tab every time you save.
//
// How these tests are written (march/testing):
// - renderTest(() => <ShortcutRecorderLab />) mounts the Lab in a fresh, isolated root and returns a handle `s`.
// - s.press("Ctrl+k", element) presses a key with modifiers on an element ("Ctrl+…" sets ctrlKey); s.click(element)
//   clicks; s.get(selector) returns one element; s.sees(text) says whether the page shows a text.
// - The field that takes the keys is `.m-shrec-field`; the hint under it is `.m-shrec-hint`.
// - The tests press Ctrl, never ⌘, so the "mod" in the portable value is Ctrl: they assume Windows or Linux, as the
//   test runner does.
// To adapt them: copy one test, change the keys you press and the expected text.
import { test, expect, renderTest } from "march/testing"
import { ShortcutRecorderLab } from "./ShortcutRecorderLab.tsx"

const field = (s: ReturnType<typeof renderTest>, cls: string) => s.get(`.${cls} .m-shrec-field`) as HTMLElement

// recordOnFocus={false}: Enter starts recording; Ctrl+Shift+K is recorded as "mod+shift+k" (portable) with our caps.
test("Enter kaydı başlatır, birleşim taşınabilir değer olur", async () => {
  const s = renderTest(() => <ShortcutRecorderLab />)
  await s.press("Enter", field(s, "lab-main"))
  await s.press("Ctrl+Shift+k", field(s, "lab-main"))
  expect(s.sees("Ana: mod+shift+k")).toBe(true)
  expect([...s.get(".lab-main")!.querySelectorAll(".lab-key")].map((k) => k.textContent).join(" ")).toBe("Ctrl Shift K")
})

// A plain letter is refused with our message; a taken key (the Kaydet command's Ctrl+S) is kept with a warning.
test("düz harf reddedilir, çakışma uyarılır", async () => {
  const s = renderTest(() => <ShortcutRecorderLab />)
  await s.press("Enter", field(s, "lab-main"))
  await s.press("q", field(s, "lab-main"))
  expect(s.get(".lab-main .m-shrec-hint")?.textContent).toBe("Ctrl ya da Alt ile birlikte basın")
  await s.press("Ctrl+s", field(s, "lab-main"))
  expect(s.get(".lab-main .m-shrec-hint")?.textContent).toBe("“Kaydet” bunu kullanıyor")
  expect(s.sees("son: çakışma: Kaydet")).toBe(true)
})

// The strict field takes a plain key (requireModifier={false}) and, although it blocks conflicts, its own command's
// Ctrl+S (commandId="doc.save" is not a conflict with itself).
test("sıkı alan: düz tuş ve kendi komutunun kısayolu kabul", async () => {
  const s = renderTest(() => <ShortcutRecorderLab />)
  await s.press("Enter", field(s, "lab-strict"))
  await s.press("g", field(s, "lab-strict"))
  expect(s.sees("Sıkı: g")).toBe(true)
  await s.press("Enter", field(s, "lab-strict"))
  await s.press("Ctrl+s", field(s, "lab-strict"))
  expect(s.sees("Sıkı: ctrl+s")).toBe(true)
})

// The clear button (labels.clear) empties the value.
test("temizle düğmesi değeri siler", async () => {
  const s = renderTest(() => <ShortcutRecorderLab />)
  await s.press("Enter", field(s, "lab-main"))
  await s.press("Ctrl+j", field(s, "lab-main"))
  await s.click("Kısayolu sil")
  expect(s.sees("son: değer: boş")).toBe(true)
})
