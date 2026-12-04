// Tests for TagInputLab. They run in MarchIDE's Tests tab every time you save.
//
// How these tests are written (march/testing):
// - renderTest(() => <TagInputLab />) mounts the Lab in a fresh, isolated root and returns a handle `s`.
// - s.type("Beceriler", "r") finds the field by its label (or aria-label), types like a user and returns the input;
//   s.press("Backspace", el) presses a key (with a modifier: "ctrl+ArrowRight"); s.focus(el) focuses an element;
//   s.click("Rust") clicks the element that shows that text.
// - s.text() is the visible text of the whole page, s.find(text) returns the element that shows a text (or null),
//   s.get(selector) returns one element. Tags carry data-tag and data-m-color attributes, which the tests read.
// - The tests check what a user or a screen reader can see (texts, aria attributes), not internal state.
// To adapt them: copy one test, change the field label and the typed or expected text.
import { test, expect, renderTest } from "march/testing"
import { TagInputLab } from "./TagInputLab.tsx"

// Typing "r" opens the suggestions; clicking "Rust" adds the tag "rust". We check the Lab's printed value, onAdd's log and
// onChange's counter in one line. Typing "r" again no longer offers Rust: a chosen suggestion leaves the list.
test("öneriden seçilen etiket eklenir, onAdd ve onChange çağrılır, seçilen öneri listeden çıkar", async () => {
  const s = renderTest(() => <TagInputLab />)
  expect(s.text().includes("Değer: ts")).toBe(true)
  await s.type("Beceriler", "r")
  await s.click("Rust")
  expect(s.text().includes("Değer: ts, rust · eklendi: rust · değişiklik: 1")).toBe(true)
  await s.type("Beceriler", "r")
  expect(s.find("Rust")).toBe(null)
})

// "ab " : the space is a delimiter, so "ab" is tried as a tag; `validate` wants three letters, so it stays in the field,
// the message is shown and the input is marked aria-invalid. "Yeni," is accepted after `transform` lowercases it, and its
// color comes from the palette map only for known tags ("acil" is orange).
test("ayırıcı etiketi bitirir, dönüştürülür; denetimden geçmeyen alanda kalır ve nedeni söylenir", async () => {
  const s = renderTest(() => <TagInputLab />)
  const input = await s.type("Etiketler", "ab ") as HTMLInputElement
  expect(s.text().includes("En az üç harf")).toBe(true)
  expect(s.text().includes("Etiketler: acil · hata")).toBe(true)
  expect(input.getAttribute("aria-invalid")).toBe("true")
  await s.type("Etiketler", "Yeni,")
  expect(s.text().includes("Etiketler: acil · hata · yeni")).toBe(true)
  expect(s.get('[data-tag="acil"]')?.getAttribute("data-m-color")).toBe("brand-orange")
})

// `reorder` by keyboard: with the focus on the tag "acil", Ctrl + Right moves it one place, and Backspace removes the
// focused tag.
test("Ctrl + → bir etiketi taşır, Backspace odaktaki etiketi siler", async () => {
  const s = renderTest(() => <TagInputLab />)
  const acil = s.get('[data-tag="acil"]') as HTMLElement
  await s.focus(acil)
  await s.press("ctrl+ArrowRight", acil)
  expect(s.text().includes("Etiketler: hata · acil")).toBe(true)
  await s.press("Backspace", acil)
  expect(s.text().includes("Etiketler: hata")).toBe(true)
  // the removed tag leaves with a short exit animation: wait until it is gone
  await s.wait(() => !s.get('[data-tag="acil"]'))
  expect(s.get('[data-tag="acil"]')).toBe(null)
})

// The state and identity props end up as real attributes: disabled, readonly, required, aria-invalid, aria-describedby,
// the class, and `name`, which is written to a hidden input so a form can submit the tags.
test("devre dışı, salt okunur, zorunlu ve geçersiz alanlar özniteliklerle söylenir; name gizli alana yazılır", () => {
  const s = renderTest(() => <TagInputLab />)
  expect((s.find("Kapalı etiketler") as HTMLInputElement).disabled).toBe(true)
  expect((s.find("Salt okunur etiketler") as HTMLInputElement).hasAttribute("readonly")).toBe(true)
  const req = s.get("#lab-tags") as HTMLInputElement
  expect(req.hasAttribute("required")).toBe(true)
  expect(req.getAttribute("aria-invalid")).toBe("true")
  expect((req.getAttribute("aria-describedby") ?? "").includes("lab-tags-hint")).toBe(true)
  expect(s.get('input[type="hidden"][name="tags"]') !== null).toBe(true)
  expect(req.closest(".lab-tags") !== null).toBe(true)
})
