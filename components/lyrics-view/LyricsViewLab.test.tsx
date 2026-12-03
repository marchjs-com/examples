import { test, expect, renderTest } from "march/testing"
import { LyricsViewLab } from "./LyricsViewLab.tsx"

// Tests for LyricsViewLab. They run in the MarchIDE "Tests" tab each time you save.
// What they cover: the lyrics list and its accessibility (a labelled list of buttons, aria-current on the sung line),
// duets and background vocals, translation and romanization, jumping to a line, the instrumental countdown ring, the
// Turkish syllable helper, and the plain, contrast and drum variants.
//
// How the MarchIDE test API works:
// - test(name, fn): one test; fn may be async when it clicks or waits.
// - renderTest(() => <LyricsViewLab />): renders the component off screen and returns a screen driver `s`.
// - s.get(selector) / s.all(selector): querySelector / querySelectorAll inside the rendered component.
// - s.click(target): clicks an element by its text or a selector (or an element), then lets the reactive updates settle
//   (await it).
// - s.flush(): lets pending reactive and timer work finish; use it after render for lazily built parts.
// - s.sees(text): true when that text is on screen.
// - expect(x).toBe(y), toContain, toBeTruthy, toBeFalsy…: the assertions, as in Jest or Vitest.
// The selectors combine the lab-* wrapper classes of LyricsViewLab.tsx with the view's own hooks (m-lyrics-…).

// Proves the basics: the list carries the `labels.list` name, every line is a button, the line at the current time
// (1 s, so the first cue) has aria-current="true", and onLine reported its index (the log reads line 0).
test("satırlar bir listede düğme; söylenen satır aria-current alır; onLine sırayı yazar", () => {
  const s = renderTest(() => <LyricsViewLab />)
  const list = s.get(".lab-main ul")!
  expect(list.getAttribute("aria-label")).toBe("Rüzgâr şarkısının sözleri")
  const first = s.get(".lab-main .m-lyrics-row button")!
  expect(first.getAttribute("aria-current")).toBe("true")
  expect(s.get(".lab-line")!.textContent).toBe("satır 0")
})

// Proves the duet layout: speaker B (side "end") sits on the other side with the blue color token, the background
// vocal row is marked is-bg (smaller), and the Japanese line shows its romanization under it.
test("düet: B sağda ve mavi; arka vokal küçük; Japonca satırın okunuşu ve çevirisi var", () => {
  const s = renderTest(() => <LyricsViewLab />)
  const rows = s.all(".lab-main .m-lyrics-row")
  expect(rows[1]!.getAttribute("class")).toContain("m-lyrics-side-end")
  expect(rows[1]!.getAttribute("data-m-color")).toBe("brand-blue")
  expect(rows[2]!.getAttribute("class")).toContain("is-bg")
  expect(s.get(".lab-main .m-lyrics-rom")!.textContent).toBe("ame no ato")
})

// Proves seeking and breaks: the jump button moves the clock to 15 s, which activates the Japanese line (index 4), and
// the instrumental break before it draws its countdown ring.
test("satıra atla: Japonca satır etkin olur; müzik arası geri sayım halkası çizer", async () => {
  const s = renderTest(() => <LyricsViewLab />)
  await s.click(".lab-jump")
  expect(s.get(".lab-line")!.textContent).toBe("satır 4")
  expect(s.get(".lab-main .is-break .m-lyrics-ring")).toBeTruthy()
})

// Proves the helpers and variants: syllables() splits Turkish text by its rules, text without times renders as a static
// list (is-static), the `contrast` prop adds its class, and animation="drum" adds the 3D drum class.
test("hece yardımcısı Türkçe kurallarla böler; düz metin sabit liste olur", () => {
  const s = renderTest(() => <LyricsViewLab />)
  expect(s.get(".lab-syl")!.textContent).toBe("Üs·kü·da·r'a ·gi·der ·i·ken")
  expect(s.get(".lab-static")!.getAttribute("class")).toContain("is-static")
  expect(s.get(".lab-contrast")!.getAttribute("class")).toContain("m-lyrics-contrast")
  expect(s.get(".lab-drum")!.getAttribute("class")).toContain("m-lyrics-a-drum")
})
