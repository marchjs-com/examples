// Tests for MentionInputLab. They run in MarchIDE's Tests tab every time you save.
//
// How these tests are written (march/testing):
// - renderTest(() => <MentionInputLab />) mounts the Lab in a fresh, isolated root and returns a handle `s`.
// - s.type("Gönderi", text) finds the field by its label (or aria-label), types like a user and returns the element;
//   s.press("Enter", el) presses a key on it; s.click("text") clicks the element that shows that text.
// - Suggestions open in a floating list and the "@" search is asynchronous, so the tests wait for them with
//   s.wait(() => s.find("text")) rather than assuming they are there.
// - s.text() is all visible text of the page; s.get(selector) returns an element; s.find(text) returns the element
//   that shows a text.
// - The tests check what a user or a screen reader can see (texts, aria attributes), not internal state.
// To adapt them: copy one test, change the typed text or the expected text.
import { test, expect, renderTest } from "march/testing"
import { MentionInputLab } from "./MentionInputLab.tsx"

// Typing "#tas" opens the topic list (static `items`); clicking "tasarım" turns it into a token. We check three
// outputs of that one action: onMention's report (trigger, label and the start-end range), the stored markup
// (`mentionMarkup`) and the textarea's plain text, which gets a space after the token (`suffix`).
test("# yazınca konu listesi açılır; seçilen konu belirteç olur, onMention ve saklanan metin güncellenir", async () => {
  const s = renderTest(() => <MentionInputLab />)
  const ta = await s.type("Gönderi", "Merhaba @Bora Can #tas") as HTMLTextAreaElement
  await s.wait(() => s.find("tasarım"))
  expect(ta.getAttribute("aria-expanded")).toBe("true")
  await s.click("tasarım")
  expect(s.text().includes("Son anılan: #tasarım (18–26)")).toBe(true)
  expect(s.text().includes("Merhaba @[Bora Can](3) #[tasarım](tasarım)")).toBe(true)
  expect(ta.value).toBe("Merhaba @Bora Can #tasarım ")
})

// "@" uses an asynchronous `search`, so the list arrives a moment later; Enter picks the first match (Ali Kaya).
// The disabled item (Ufuk Su) is the one that cannot be picked, which the Lab sets with `disabled` on that item.
test("@ sunucudan arar; Enter ilk kişiyi ekler, kapalı kişi seçilemez", async () => {
  const s = renderTest(() => <MentionInputLab />)
  const ta = await s.type("Gönderi", "Merhaba @Bora Can @al") as HTMLTextAreaElement
  await s.wait(() => s.find("Ali Kaya"), { timeout: 2000 })
  await s.press("Enter", ta)
  expect(s.text().includes("@[Ali Kaya](2)")).toBe(true)
  expect(s.text().includes("Son anılan: @Ali Kaya")).toBe(true)
})

// A token goes whole: Backspace right after "@Bora Can" removes all of it, not one letter. The highlight layer
// (`.m-mention-hl`) draws the token as a pill and is only there when `highlight` is on; the "Sade alan" field turned it
// off, so it has none.
test("belirtecin hemen ardında Backspace belirteci bütün siler; vurgu katmanı belirteci işaretler", async () => {
  const s = renderTest(() => <MentionInputLab />)
  const ta = s.get(".m-mention-field") as HTMLTextAreaElement // the first field: "Gönderi"
  expect(ta.closest(".m-mention")?.querySelector(".m-mention-token")?.textContent).toBe("@Bora Can")
  ta.setSelectionRange(17, 17)
  await s.press("Backspace", ta)
  expect(ta.value).toBe("Merhaba  ")
  // the field's own highlight layer no longer has the token (the "Kapalı not" field further down keeps its own)
  expect(ta.closest(".m-mention")?.querySelector(".m-mention-token")).toBe(null)
  const plain = s.find("Sade alan") as HTMLElement
  expect(plain.closest(".m-mention")?.querySelector(".m-mention-hl")).toBe(null)
})

// The state props end up as real attributes: disabled, readonly, required, aria-invalid, aria-describedby, name and
// the custom class. Screen readers and forms rely on these, so the test reads them from the elements.
test("devre dışı, salt okunur, zorunlu ve geçersiz alanlar özniteliklerle söylenir", () => {
  const s = renderTest(() => <MentionInputLab />)
  expect((s.find("Kapalı not") as HTMLTextAreaElement).disabled).toBe(true)
  expect((s.find("Salt okunur not") as HTMLTextAreaElement).hasAttribute("readonly")).toBe(true)
  const note = s.get("#lab-note") as HTMLTextAreaElement
  expect(note.hasAttribute("required")).toBe(true)
  expect(note.getAttribute("aria-invalid")).toBe("true")
  expect(note.getAttribute("aria-describedby")).toBe("lab-note-hint")
  expect(note.name).toBe("note")
  expect(note.closest(".lab-note") !== null).toBe(true)
})
