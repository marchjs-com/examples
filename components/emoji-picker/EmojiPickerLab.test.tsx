// Tests for EmojiPickerLab. They run in MarchIDE's Tests tab every time you save.
//
// How these tests are written (march/testing):
// - renderTest(() => <EmojiPickerLab />) mounts the Lab in a fresh, isolated root and returns a handle `s`.
// - The picker loads its dataset asynchronously (our `load` takes 150 ms), so the tests wait with
//   s.wait(() => condition) until emoji are drawn instead of assuming they are there.
// - s.get(selector) / s.all(selector) find elements; s.text() is all visible text; s.click(element) clicks like a user;
//   s.type(input, text) types into a field.
// - ".lab-main" limits every selector to the first picker (the page has a second one). Cells are marked with
//   data-c="<emoji>", categories with data-s="<id>".
// To adapt them: copy one test, change the emoji or the expected text.
import { test, expect, renderTest } from "march/testing"
import { EmojiPickerLab } from "./EmojiPickerLab.tsx"

// The Lab's own dataset is used (`load`), and `categories` limits and orders the sections: recent first, then food,
// smileys and people. The category name comes from labels.groups ("Mutfak").
test("kendi veri kümesi yüklenir; kategoriler verilen sırayla, son kullanılan önce", async () => {
  const s = renderTest(() => <EmojiPickerLab />)
  await s.wait(() => s.all(".lab-main .m-emo-e").length > 0)
  expect(s.all(".lab-main .m-emo-sec").map((x: Element) => x.getAttribute("data-s"))).toEqual(["recent", "food", "smileys", "people"])
  expect(s.text().includes("Mutfak")).toBe(true)
})

// Clicking the pizza calls onPick (the Lab prints the emoji and its name) and moves it to the front of the `recents`
// signal, which already held the coffee.
test("bir emoji seçmek onPick'e adını verir ve son kullanılanların başına koyar", async () => {
  const s = renderTest(() => <EmojiPickerLab />)
  await s.wait(() => s.get('.lab-main [data-c="🍕"]'))
  await s.click(s.get('.lab-main [data-c="🍕"]') as Element)
  expect(s.text().includes("Son: 🍕 · pizza")).toBe(true)
  expect(s.text().includes("son kullanılanlar: 🍕 ☕")).toBe(true)
})

// The tone button opens a row of tone options; the last one is the darkest. The `skinTone` signal and
// onSkinToneChange report it ("koyu"), and a thumbs-up picked afterwards carries that tone.
test("ten rengi sinyali değişir; başparmak o tonla seçilir", async () => {
  const s = renderTest(() => <EmojiPickerLab />)
  // the dataset loads lazily: wait until the first category is drawn, then open the tone row and wait for its six choices
  await s.wait(() => s.get('.lab-main [data-c="🍕"]'))
  await s.click(s.get(".lab-main .m-emo-tone") as Element)
  await s.wait(() => s.all(".lab-main .m-emo-tone-opt").length === 6)
  await s.click(s.all(".lab-main .m-emo-tone-opt")[5] as Element)
  expect(s.text().includes("ton: koyu")).toBe(true)
  // categories further down are drawn as they scroll into view: search for the thumbs-up instead
  await s.type("Lab araması", "thumbs up")
  await s.wait(() => s.get('.lab-main [data-c="👍"]'))
  await s.click(s.get('.lab-main [data-c="👍"]') as Element)
  expect(s.text().includes("Son: 👍🏿")).toBe(true)
})

// The search reads the Turkish keywords: "kahve" finds only the hot beverage. A word that matches nothing shows
// labels.noResults ("Yok ki").
test("Türkçe arama: kahve sıcak içeceği bulur; olmayan bir sözcük kendi metnini gösterir", async () => {
  const s = renderTest(() => <EmojiPickerLab />)
  await s.wait(() => s.all(".lab-main .m-emo-e").length > 0)
  await s.type(s.get(".lab-main input") as Element, "kahve")
  await s.wait(() => s.all(".lab-main .m-emo-e").length === 1)
  expect(s.get(".lab-main .m-emo-e")?.textContent).toBe("☕")
  await s.type(s.get(".lab-main input") as Element, "zzzqqq")
  await s.wait(() => s.text().includes("Yok ki"))
})
