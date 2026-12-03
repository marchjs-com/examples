import { test, expect, renderTest } from "march/testing"
import { KaraokeScoreLab } from "./KaraokeScoreLab.tsx"

// Tests for KaraokeScoreLab. They run in the MarchIDE "Tests" tab each time you save.
// What they cover: the group and lane names, the single-line lyrics, the scoring of a sung line (note results, the
// line grade, the score and the streak), finishing (summary card, restart), parts that can be switched off and the
// custom parts you can pass in.
//
// How the MarchIDE test API works:
// - test(name, fn): one test; fn may be async when it clicks or waits.
// - renderTest(() => <KaraokeScoreLab />): renders the component off screen and returns a screen driver `s`.
// - s.get(selector) / s.all(selector): querySelector / querySelectorAll inside the rendered component.
// - s.click(target): clicks an element by its selector, then lets the reactive updates settle (await it).
// - expect(x).toBe(y), toContain, toBeGreaterThan, toBeTruthy, toBeFalsy…: the assertions, as in Jest or Vitest.
// The lab feeds a pretend singer that follows the notes exactly, and its "İlk satırı söyle" button (lab-sing) plays the
// first line in one go, so the tests need no microphone and no waiting. The selectors combine the lab-* classes of
// KaraokeScoreLab.tsx with the component's own hooks (m-ks-…, m-lyrics-single).

// Proves the names and the lyrics look: the root is a group and the lane has the labels we passed, the score label is
// ours, and lyricsLook="single" shows one line at a time.
test("grup ve şerit adları kendi metinlerimiz; sözler tek satır; kaynak etkin olduğu için dinleme hemen açık", () => {
  const s = renderTest(() => <KaraokeScoreLab />)
  const main = s.get(".lab-main")!
  expect(main.getAttribute("role")).toBe("group")
  expect(main.getAttribute("aria-label")).toBe("Nota oyunu")
  expect(s.get(".lab-main .m-ks-lane")!.getAttribute("aria-label")).toBe("Notalar ve sesin")
  expect(s.get(".lab-main .m-ks-score-label")!.textContent).toBe("Skor")
  expect(s.get(".lab-main .m-lyrics-single")).toBeTruthy()
})

// Proves scoring: singing the first line hits its three notes (onNote logged "0:hit 1:hit 2:hit"), the line grade
// comes from our own rating list ("Kusursuz" at 85 and above), the score passes 89, the streak lights up and the
// custom rating part is drawn.
test("ilk satırı söyleyince üç nota tutar; satır derecesi kendi listemizden; seri yanar", async () => {
  const s = renderTest(() => <KaraokeScoreLab />)
  await s.flush() // the score attaches to the already running singer in a microtask: let it finish before singing
  await s.click(".lab-sing")
  expect(s.get(".lab-notes")!.textContent).toBe("0:hit 1:hit 2:hit ")
  expect(s.get(".lab-line")!.textContent).toBe("0 Kusursuz")
  expect(Number(s.get(".lab-score")!.textContent)).toBeGreaterThan(89)
  expect(s.get(".lab-main .m-ks-streak")!.getAttribute("class")).toContain("is-on")
  expect(s.get(".lab-own-rating")).toBeTruthy()
})

// Proves finishing and customization: "Bitir" (finish) calls onFinish with 4 of 6 notes (the first line plus the fourth note, which has just begun when the lab stops singing at 4.2 s) and shows the summary card,
// its "again" button calls onRestart, the still player has none of the parts we switched off, and a custom start
// button part replaces the built-in one (it reads "dur" while listening, because the source is already on).
test("bitir: özet kartı ve tekrar; kapalı parçalar yok; kendi mikrofon düğmem", async () => {
  const s = renderTest(() => <KaraokeScoreLab />)
  await s.flush() // the score attaches to the already running singer in a microtask: let it finish before singing
  await s.click(".lab-sing")
  await s.click(".lab-end")
  expect(s.get(".lab-done")!.textContent).toBe("4/6")
  expect(s.get(".lab-main .m-ks-summary")).toBeTruthy()
  await s.click(".lab-main .m-ks-again")
  expect(s.get(".lab-restarts")!.textContent).toBe("yeniden: 1")
  expect(s.get(".lab-still .m-ks-score")).toBeFalsy()
  expect(s.get(".lab-still .m-ks-start")).toBeFalsy()
  expect(s.get(".lab-still")!.getAttribute("class")).toContain("m-ks-still")
  expect(s.get(".lab-own-mic")!.textContent).toBe("dur")
})
