import { test, expect, renderTest } from "march/testing"
import { TranscriptViewLab } from "./TranscriptViewLab.tsx"

// Tests for TranscriptViewLab. They run in the MarchIDE "Tests" tab each time you save.
// What they cover: paragraphs grouped by speaker with the spoken paragraph and word highlighted, click-to-seek on a
// word, Turkish-aware search, the dictionary glosses, reading a paragraph aloud, and the virtual list for long
// recordings.
//
// How the MarchIDE test API works:
// - test(name, fn): one test; fn may be async when it clicks or waits.
// - renderTest(() => <TranscriptViewLab />): renders the component off screen and returns a screen driver `s`.
// - s.get(selector) / s.all(selector): querySelector / querySelectorAll inside the rendered component.
// - s.click(target): clicks an element by its text or a selector (or an element), then lets the reactive updates settle
//   (await it).
// - s.flush(): lets pending reactive and timer work finish; use it after render for lazily built parts.
// - s.sees(text): true when that text is on screen.
// - expect(x).toBe(y), toContain, toBeTruthy, toBeFalsy…: the assertions, as in Jest or Vitest.
// The selectors combine the lab-* wrapper classes of TranscriptViewLab.tsx with the view's own hooks (m-tr-…).

// Proves grouping and following: three paragraphs (the first two cues share a speaker), the first shows the speaker's
// name and aria-current="time" with a highlighted word; after the clock moves to 5 s the current paragraph is the
// second.
test("konuşanlara göre paragraflar; konuşulan paragraf ve kelime vurgusu", async () => {
  const s = renderTest(() => <TranscriptViewLab />)
  await s.flush()
  const paras = s.all(".lab-main .m-tr-para")
  expect(paras.length).toBe(3)
  expect(paras[0]!.querySelector(".m-tr-name")!.textContent).toBe("Mert")
  expect(paras[0]!.getAttribute("aria-current")).toBe("time")
  expect(paras[0]!.querySelector(".m-tr-hl")).toBeTruthy()
  await s.click(".lab-later")
  expect(paras[1]!.getAttribute("aria-current")).toBe("time")
})

// Proves word interaction and search: clicking a word calls onSeek with its start time (0.8 s) and onWord with the
// word; then searching for lowercase "istanbul" finds both spellings (one with a capital I with a dot), because the
// search folds Turkish letters: two hits, shown as "1 / 2".
test("kelimeye tıklayınca sarar; arama Türkçe harfleri katlar", async () => {
  const s = renderTest(() => <TranscriptViewLab />)
  const word = s.all(".lab-main .m-tr-w").find((x: Element) => x.textContent!.startsWith("hoş"))!
  await s.click(word)
  expect(s.get(".lab-seek")!.textContent).toBe("Sarıldı: 0.8")
  expect(s.get(".lab-word")!.textContent).toBe("Kelime: hoş")
  await s.click(".lab-find")
  expect(s.get(".lab-main .m-tr-count")!.textContent).toBe("1 / 2")
  expect(s.all(".lab-main .m-tr-w.is-hit").length).toBe(2)
})

// Proves the learning tools: the dictionary puts a gloss ("hello") above its word as ruby text, and the say button,
// named by labels.say, calls `speak` with the paragraph's text.
test("sözlük kelimelerin üstüne anlam yazar; paragraf sesli okunur", async () => {
  const s = renderTest(() => <TranscriptViewLab />)
  await s.flush()
  expect(s.get(".lab-main .m-tr-w rt")!.textContent).toBe("hello")
  const say = s.get(".lab-main .m-tr-say")!
  expect(say.getAttribute("aria-label")).toBe("Oku")
  await s.click(say)
  expect(s.get(".lab-said")!.textContent).toBe("Okunan: Merhaba ve hoş geldiniz. Bugün İstanbul'u konuşuyoruz.")
})

// Proves the other modes: a 400-cue transcript renders through a virtual list, the variant with search, tools and
// follow off has no toolbar, and the main view's region name comes from `labels.region`.
test("uzun döküm sanal listeyle çizilir; seçenekler kapalıyken araç çubuğu yok", () => {
  const s = renderTest(() => <TranscriptViewLab />)
  expect(s.get(".lab-long .m-vlist")).toBeTruthy()
  expect(s.get(".lab-player .m-tr-bar")).toBe(null)
  expect(s.get(".lab-main")!.getAttribute("aria-label")).toBe("Lab dökümü")
})
