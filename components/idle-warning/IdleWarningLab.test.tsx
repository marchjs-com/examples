// Tests for IdleWarningLab. They run in MarchIDE's Tests tab every time you save.
//
// How these tests are written (march/testing):
// - renderTest(() => <IdleWarningLab />) mounts the Lab in a fresh, isolated root and returns a handle `s`.
// - s.click("text") clicks the element that shows that text (or has it as its accessible name) and waits for the view
//   to update; s.flush() lets pending updates settle; s.wait(ms) waits a little.
// - s.get(selector) returns an element; s.sees(text) says whether the page shows a text (the dialog is portaled to
//   the page body; the handle looks there too).
// - The Lab's clock is a signal that starts at a fixed date: the buttons move it, never the machine's time.
// To adapt them: copy one test, change the button you click or the expected text.
import { test, expect, renderTest } from "march/testing"
import { IdleWarningLab } from "./IdleWarningLab.tsx"

// Skipping the quiet time opens the dialog with our title, our message and the time left; onWarn logs it.
test("bekleme bitince uyarı açılır", async () => {
  const s = renderTest(() => <IdleWarningLab />)
  expect(s.get(".lab-idle")).toBe(null)
  await s.click("Beklemeyi atla")
  await s.flush()
  expect(s.sees("Hâlâ burada mısınız?")).toBe(true)
  expect(s.sees("0:30 içinde çıkış yapılacak")).toBe(true)
  expect(s.sees("son olay: uyarı")).toBe(true)
  s.dispose()
})

// "Oturumda kal" runs onStay (a promise), then the dialog closes and the wait starts over.
test("oturumda kal uyarıyı kapatır", async () => {
  const s = renderTest(() => <IdleWarningLab />)
  await s.click("Beklemeyi atla")
  await s.click("Oturumda kal")
  await s.wait(100)
  expect(s.get(".lab-idle")).toBe(null)
  expect(s.sees("son olay: kaldı")).toBe(true)
  s.dispose()
})

// The countdown runs on the stage clock: 15 s later it shows 0:15; past the end onTimeout runs and the dialog goes.
test("süre dolunca onTimeout çalışır", async () => {
  const s = renderTest(() => <IdleWarningLab />)
  await s.click("Beklemeyi atla")
  await s.click("15 sn ileri")
  expect(s.sees("0:15 içinde çıkış yapılacak")).toBe(true)
  await s.click("15 sn ileri")
  await s.flush()
  expect(s.sees("son olay: süre doldu")).toBe(true)
  expect(s.get(".lab-idle")).toBe(null)
  s.dispose()
})
