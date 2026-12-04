// Tests for FlashReportLab. They run in MarchIDE's Tests tab every time you save (the frames are drawn on a canvas and
// the analysis is the real one).
//
// How these tests are written (march/testing):
// - renderTest(() => <FlashReportLab />) mounts the component in a fresh, isolated root and returns a handle `s`.
// - s.get / s.all(selector) find elements; s.click(target) acts like a user (a target is a visible text, a selector or an
//   element) and waits for the view to update, so tests that interact are async.
// - s.wait(fn, { timeout }) waits until fn() is truthy; the analysis takes a moment, so each test first waits for the
//   Lab's "peak" text to change from its starting dash. `done` below is that wait, written once.
// - The tests check what a user or a screen reader can see (the status line, the strip's role, the visible texts), not
//   internal state, so they keep passing when the component's internals change.
// To adapt them: copy one test, change the selector or the expected text.
import { test, expect, renderTest } from "march/testing"
import { FlashReportLab } from "./FlashReportLab.tsx"

// Waits (up to 10 seconds) until the report has arrived: the Lab's peak text is no longer the starting dash.
const done = (s: ReturnType<typeof renderTest>) => s.wait(() => s.get(".lab-peak")?.textContent !== "—", { timeout: 10000 })

// The middle second of the clip strobes, so the report says "risky" and the strip has at least one red part.
test("kareler: ortadaki saniye riskli bulunur, şeritte kırmızı var", async () => {
  const s = renderTest(() => <FlashReportLab />)
  await done(s)
  expect(s.get(".lab-peak")?.textContent).toContain("riskli")
  expect(s.all(".lab-fr .m-fr-danger").length).toBeGreaterThan(0)
})

// The Lab's own warning card appears (card prop), pressing its "play" button calls onChoice with "play", and the card
// goes away.
test("kendi uyarı kartımız ve seçim onChoice'a gelir", async () => {
  const s = renderTest(() => <FlashReportLab />)
  await done(s)
  await s.wait(() => s.get(".lab-card"), { timeout: 3000 })
  await s.click("Anladım, oynat")
  expect(s.get(".lab-choice")?.textContent).toBe("play")
  expect(s.get(".lab-card")).toBe(null)
})

// The status line (role=status) tells the peak number of flashes per second and the risk strip is an
// image with an accessible name.
test("durum satırı ve risk şeridi erişilebilir adlarıyla", async () => {
  const s = renderTest(() => <FlashReportLab />)
  await done(s)
  // the exact count depends on how many frames the browser decodes (6 or 7 for this clip), so the test checks that a
  // number of flashes per second is told, not which one
  expect(/\d+ flash/.test(s.get(".lab-fr [role=status]")?.textContent ?? "")).toBe(true)
  expect(s.get(".lab-fr .m-fr-strip svg")?.getAttribute("role")).toBe("img")
})

// Switching the "risk strip" toggle off (timeline prop) removes the strip from the page.
test("risk şeridi kapatılınca kalkar", async () => {
  const s = renderTest(() => <FlashReportLab />)
  await s.click("Risk şeridi")
  await done(s)
  expect(s.get(".lab-fr .m-fr-strip")).toBe(null)
})
