// Tests for ScoreboardLab. They run in MarchIDE's Tests tab every time you save.
//
// How these tests are written (march/testing):
// - renderTest(() => <ScoreboardLab />) mounts the Lab and returns a handle `s`; s.get / s.all look in the whole page,
//   so every selector starts with the Lab's class `.lab-sb`. s.dispose() removes the Lab at the end.
// - The score is a status region `.m-sb-score` whose aria-label is our labels.score text, so a check does not need to
//   read the rolling digits. The clock is `.m-sb-time`; the root `.m-sb` carries the status and size as classes.
// - The running clock ("Saat işlesin") stays off in the tests, so the minute is fixed and no timer is involved.
// To adapt them: copy one test, change the button you click or the expected text.
import { test, expect, renderTest } from "march/testing"
import { ScoreboardLab } from "./ScoreboardLab.tsx"

// A Toggle is a switch button inside a label element: find it by its text and click the switch itself.
const toggle = (s: { all(sel: string): Element[] }, name: string) =>
  s.all(".lab-sb .m-switch-wrap").find((el) => el.textContent?.trim() === name)?.querySelector(".m-switch") ?? name

const spoken = (s: { get(sel: string): Element | null }) => s.get(".lab-sb .m-sb-score")?.getAttribute("aria-label")
const board = (s: { get(sel: string): Element | null }) => s.get(".lab-sb .m-sb")

// Live at 67' +2: the spoken score, the clock and the live badge in our words.
test("canlı skor ve dakika", async () => {
  const s = renderTest(() => <ScoreboardLab />)
  await s.flush()
  expect(spoken(s)).toBe("Aslanlar 2 – 1 Kartallar")
  expect(s.get(".lab-sb .m-sb-time")?.textContent).toBe("67' +2")
  expect(s.get(".lab-sb .m-sb-live")?.textContent).toBe("Canlı")
  expect(s.all(".lab-sb .m-sb-stat").length).toBe(3)
  s.dispose()
})

// A home goal: the score goes to 3 – 1 and a new scorer joins the home list.
test("gol skoru ve golcüleri değiştirir", async () => {
  const s = renderTest(() => <ScoreboardLab />)
  await s.click("Ev sahibi golü")
  await s.flush()
  expect(spoken(s)).toBe("Aslanlar 3 – 1 Kartallar")
  expect(s.all(".lab-sb .m-sb-scorers.is-home li").length).toBe(3)
  s.dispose()
})

// status: "Bitti" writes labels.finished in the clock; "Başlamadı" shows the kick-off time and "vs".
test("maç durumu", async () => {
  const s = renderTest(() => <ScoreboardLab />)
  await s.click("Bitti")
  await s.flush()
  expect(board(s)?.classList.contains("is-finished")).toBe(true)
  expect(s.get(".lab-sb .m-sb-time")?.textContent).toBe("MS")
  await s.click("Başlamadı")
  await s.flush()
  expect(s.get(".lab-sb .m-sb-time")?.textContent).toBe("20:45")
  expect(s.get(".lab-sb .m-sb-dash")?.textContent).toBe("vs")
  s.dispose()
})

// size="sm": one line, without the scorers and the stat bars.
test("tek satır görünüm", async () => {
  const s = renderTest(() => <ScoreboardLab />)
  await s.click(toggle(s, "Tek satır"))
  await s.flush()
  expect(board(s)?.classList.contains("is-sm")).toBe(true)
  expect(s.get(".lab-sb .m-sb-stats")).toBe(null)
  expect(s.get(".lab-sb .m-sb-goals")).toBe(null)
  s.dispose()
})
