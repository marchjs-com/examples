// Tests for LinkPreviewLab. They run in MarchIDE's Tests tab every time you save.
//
// How these tests are written (march/testing):
// - renderTest(() => <LinkPreviewLab />) mounts the Lab in a fresh, isolated root and returns a handle `s`.
// - s.click("text") clicks the element that shows that text (or has it as its accessible name), like a user, and
//   waits for the view to update; s.flush() lets pending updates settle.
// - s.get(selector) returns an element; s.sees(text) says whether the page shows a text.
// - The card gets the Lab's class `lab-lp`, `m-lp-<variant>` and `is-loading` (with aria-busy) while the hook works;
//   its title is `.m-lp-title`, its picture `.m-lp-media`. The tests never open the link (it would open a new tab).
// To adapt them: copy one test, change the button you click or the expected text.
import { test, expect, renderTest } from "march/testing"
import { LinkPreviewLab } from "./LinkPreviewLab.tsx"

// With `data` the card is ready at once: the title, and a real link that opens in a new tab safely.
test("hazır veriyle başlık ve güvenli bağlantı görünür", async () => {
  const s = renderTest(() => <LinkPreviewLab />)
  expect(s.get(".lab-lp .m-lp-title")?.textContent).toContain("March 2.0 yayında")
  const a = s.get(".lab-lp a.m-lp-link")
  expect(a?.getAttribute("target")).toBe("_blank")
  expect(a?.getAttribute("rel")).toBe("noopener noreferrer")
})

// `variant` and `image` are accessors: the card's class follows the button, and the picture can be hidden.
test("görünüm ve görsel düğmelerle değişir", async () => {
  const s = renderTest(() => <LinkPreviewLab />)
  await s.click("Görünüm: card")
  await s.flush()
  expect(s.get(".lab-lp")?.classList.contains("m-lp-row")).toBe(true)
  expect(s.get(".lab-lp .m-lp-media")).not.toBe(null)
  await s.click("Görseli gizle")
  await s.flush()
  expect(s.get(".lab-lp .m-lp-media")).toBe(null)
})

// Without data the hook runs: the card is busy (aria-busy) until it answers.
test("kanca çalışırken kart meşgul görünür", async () => {
  const s = renderTest(() => <LinkPreviewLab />)
  await s.click("Kancayla yükle")
  await s.flush()
  expect(s.get(".lab-lp")?.classList.contains("is-loading")).toBe(true)
  expect(s.get(".lab-lp")?.getAttribute("aria-busy")).toBe("true")
})

// The remove button (named by labels.remove) runs onRemove; the Lab then hides the card.
test("kaldır düğmesi önizlemeyi kaldırır", async () => {
  const s = renderTest(() => <LinkPreviewLab />)
  await s.click("Önizlemeyi kapat")
  await s.flush()
  expect(s.get(".lab-lp")).toBe(null)
  expect(s.sees("Önizleme: kaldırıldı")).toBe(true)
})
