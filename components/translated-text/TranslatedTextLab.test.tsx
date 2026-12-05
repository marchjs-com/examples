// Tests for TranslatedTextLab. They run in MarchIDE's Tests tab every time you save.
//
// How these tests are written (march/testing):
// - renderTest(() => <TranslatedTextLab />) mounts the Lab in a fresh, isolated root and returns a handle `s`.
// - s.click("text") clicks the element that shows that text, like a user, and waits for the view to update;
//   s.flush() lets pending updates settle.
// - s.get(selector) returns an element; s.sees(text) says whether the page shows a text.
// - The shown version is `.m-trx-text`, with its own `lang`; the root gets the Lab's class `lab-trx` and `is-original`
//   or `is-translated`. The Lab starts with a given translation, so nothing waits for the (fake) hook.
// To adapt them: copy one test, change the button you click or the expected text.
import { test, expect, renderTest } from "march/testing"
import { TranslatedTextLab } from "./TranslatedTextLab.tsx"

// The translation shows first, in the target language, with the line saying where it came from.
test("çeviri hedef dilde ve kaynağıyla görünür", async () => {
  const s = renderTest(() => <TranslatedTextLab />)
  const el = s.get(".lab-trx .m-trx-text")
  expect(el?.textContent).toBe("Paella çok lezzetliydi, garson da çok kibardı!")
  expect(el?.getAttribute("lang")).toBe("tr")
  expect(s.sees("Örnek çevirmen")).toBe(true)
})

// The switch (labels.showOriginal) shows the original with its own `lang`, and runs onShowOriginalChange.
test("aslını göster özgün metni kendi diliyle gösterir", async () => {
  const s = renderTest(() => <TranslatedTextLab />)
  await s.click("Aslını göster")
  await s.flush()
  const el = s.get(".lab-trx .m-trx-text")
  expect(el?.textContent).toBe("¡La paella estaba deliciosa y el camarero fue muy amable!")
  expect(el?.getAttribute("lang")).toBe("es")
  expect(s.sees("geçiş: 1")).toBe(true)
})

// A new target language: the given translation for it, with the matching `lang`.
test("hedef dil değişince çeviri ve lang değişir", async () => {
  const s = renderTest(() => <TranslatedTextLab />)
  await s.click("Hedef: tr")
  await s.flush()
  const el = s.get(".lab-trx .m-trx-text")
  expect(el?.textContent).toBe("The paella was delicious and the waiter was very kind!")
  expect(el?.getAttribute("lang")).toBe("en")
})

// With the hook, the translation is being made: the loading text (labels.loading) is announced at once.
test("kanca çalışırken yükleniyor yazısı duyurulur", async () => {
  const s = renderTest(() => <TranslatedTextLab />)
  await s.click("Kancayı kullan")
  await s.flush()
  expect(s.sees("Çeviri yapılıyor…")).toBe(true)
})
