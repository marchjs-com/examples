// Tests for MatchTimelineLab. They run in MarchIDE's Tests tab every time you save.
//
// How these tests are written (march/testing):
// - renderTest(() => <MatchTimelineLab />) mounts the Lab and returns a handle `s`; s.get / s.all look in the whole
//   page, so every selector starts with the Lab's class `.lab-mtl`. s.dispose() removes the Lab at the end.
// - The match data is fixed (no clock is involved), so the rows and the score are the same on every machine.
// - s.click("text") clicks a button by its text or accessible name; the switches inside the timeline use our labels.
// To adapt them: copy one test, change the button you click or the expected text.
import { test, expect, renderTest } from "march/testing"
import { MatchTimelineLab } from "./MatchTimelineLab.tsx"

// The Lab's Toggles: the switch inside the toggle whose text is `name` (a click on the switch itself works in every DOM).
const toggle = (s: { all(sel: string): Element[] }, name: string) =>
  s.all(".lab-mtl-root .m-switch-wrap").find((el) => el.textContent?.trim() === name)?.querySelector(".m-switch") ?? name

const rows = (s: { all(sel: string): Element[] }) => s.all(".lab-mtl .m-mtl-row")

// Twelve events, newest first by default; goals carry the running score (the own goal counts for the home side).
test("olaylar, sıra ve ara skor", async () => {
  const s = renderTest(() => <MatchTimelineLab />)
  await s.flush()
  expect(rows(s).length).toBe(12)
  expect(rows(s)[0]?.querySelector(".m-mtl-min")?.textContent).toBe("90'+3")
  const goals = s.all(".lab-mtl .m-mtl-row.is-goal").map((el) => el.textContent ?? "")
  expect(goals.some((t) => t.includes("Kendi kalesine · 2–0"))).toBe(true)
  expect(s.sees("Skor: 2–1")).toBe(true)
  expect(s.get(".lab-mtl .m-mtl-list")?.getAttribute("aria-label")).toBe("Laboratuvar maçı")
  s.dispose()
})

// bind:filter: our own button writes "cards" and the list keeps the three cards; the switch inside writes it back.
test("süzgeç bağlanır", async () => {
  const s = renderTest(() => <MatchTimelineLab />)
  await s.click("Yalnız kartları göster")
  await s.flush()
  expect(rows(s).length).toBe(3)
  await s.click("Goller")
  await s.flush()
  expect(rows(s).length).toBe(3)
  expect(s.sees("süzgeç: goals")).toBe(true)
  s.dispose()
})

// A new event joins the list and the score; the strip gets one more mark.
test("yeni olay eklenir", async () => {
  const s = renderTest(() => <MatchTimelineLab />)
  await s.flush()
  const ticks = s.all(".lab-mtl .m-mtl-tick").length
  await s.click("Son dakika golü ekle")
  await s.flush()
  expect(rows(s).length).toBe(13)
  expect(s.sees("Skor: 3–1")).toBe(true)
  expect(s.all(".lab-mtl .m-mtl-tick").length).toBe(ticks + 1)
  s.dispose()
})

// strip / controls: the two toggles remove the strip and the switches.
test("şerit ve anahtarlar kapanır", async () => {
  const s = renderTest(() => <MatchTimelineLab />)
  await s.flush()
  expect(s.get(".lab-mtl .m-mtl-strip") === null).toBe(false)
  await s.click(toggle(s, "Şerit"))
  await s.click(toggle(s, "Anahtarlar"))
  await s.flush()
  expect(s.get(".lab-mtl .m-mtl-strip")).toBe(null)
  expect(s.get(".lab-mtl .m-mtl-controls")).toBe(null)
  s.dispose()
})
