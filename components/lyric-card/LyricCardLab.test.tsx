import { test, expect, renderTest } from "march/testing"
import { LyricCardLab } from "./LyricCardLab.tsx"

// Tests for LyricCardLab. They run in the MarchIDE "Tests" tab each time you save.
// What they cover: cutting a time range out of a track, the card's accessible name, the layout switch, the plain card
// without decoration, and the custom motion function and button labels.
//
// How the MarchIDE test API works:
// - test(name, fn): one test; fn may be async when it clicks or waits.
// - renderTest(() => <LyricCardLab />): renders the component off screen and returns a screen driver `s`.
// - s.get(selector) / s.all(selector): querySelector / querySelectorAll inside the rendered component.
// - s.click(target): clicks an element by its text or a selector, then lets the reactive updates settle (await it).
// - s.flush(): lets pending reactive updates and animations settle (await it).
// - s.sees(text) is true when that text is on screen.
// - expect(x).toBe(y), toEqual, toContain…: the assertions, as in Jest or Vitest.
// The selectors combine the lab-* wrapper classes of LyricCardLab.tsx with the card's own hooks (m-lyric-card,
// m-lyric-line, m-lyric-quote, m-lyric-grain, m-lyric-actions).

// Proves the time range: from={3} to={9} keeps the three cues that overlap 3-9 seconds (the 4th starts at 12), the
// card's aria-label starts with the "labels.card" text ("Şarkı kartı" = "song card") plus the title, and the custom
// quote mark is drawn.
test("parçadan aralık: 3–9 sn arasındaki satırlar ve erişilebilir ad", () => {
  const s = renderTest(() => <LyricCardLab />)
  const lines = s.all(".lab-track .m-lyric-line").map((e) => e.textContent)
  expect(lines).toEqual(["Twinkle, twinkle, little star,", "How I wonder what you are!", "Up above the world so high,"])
  expect(s.get(".lab-track .m-lyric-card")?.getAttribute("aria-label")).toContain("Şarkı kartı: Twinkle")
  expect(s.get(".lab-track .m-lyric-quote")?.textContent).toBe("♪")
})

// Proves the layout is reactive (choosing "Hikâye", the story format, adds the m-lyric-story class) and that the
// plain card really has no quote mark, no film grain and no action buttons.
test("düzen değişince kart biçimi değişir; sade kartta tırnak ve gren yok", async () => {
  const s = renderTest(() => <LyricCardLab />)
  await s.click("Hikâye")
  expect(s.get(".lab-track .m-lyric-card")?.className).toContain("m-lyric-story")
  expect(s.get(".lab-plain .m-lyric-quote")).toBe(null)
  expect(s.get(".lab-plain .m-lyric-grain")).toBe(null)
  expect(s.get(".lab-plain .m-lyric-actions")).toBe(null)
})

// Proves two customizations: the motion function is called once per line with the line's index (it stamps data-order
// 0 and 1), and the download button shows the custom label "JPEG indir" ("download JPEG") from the labels prop.
test("kendi hareket fonksiyonu her satırı alır; indir düğmesinin kendi adı", async () => {
  const s = renderTest(() => <LyricCardLab />)
  await s.flush()
  expect(s.all(".lab-plain .m-lyric-line").map((e) => (e as HTMLElement).dataset.order)).toEqual(["0", "1"])
  expect(s.sees("JPEG indir")).toBe(true)
})
