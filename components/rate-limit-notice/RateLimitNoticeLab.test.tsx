// Tests for RateLimitNoticeLab. They run in MarchIDE's Tests tab every time you save.
//
// How these tests are written (march/testing):
// - renderTest(() => <RateLimitNoticeLab />) mounts the Lab in a fresh, isolated root and returns a handle `s`.
// - s.click("text") clicks the element that shows that text (or has it as its accessible name) and waits for the view
//   to update; s.flush() lets pending updates settle.
// - s.get(selector) returns an element; s.sees(text) says whether the page shows a text.
// - The Lab's clock is a signal that starts at a fixed date: "10 sn ileri" moves it, never the machine's time.
// To adapt them: copy one test, change the button you click or the expected text.
import { test, expect, renderTest } from "march/testing"
import { RateLimitNoticeLab } from "./RateLimitNoticeLab.tsx"

// A 429 with 42 seconds: our message with the time, and the button inside is disabled and described by the notice.
test("429 bekletir ve düğmeyi tutar", async () => {
  const s = renderTest(() => <RateLimitNoticeLab />)
  await s.click("429: 42 sn")
  await s.flush()
  expect(s.sees("Çok fazla deneme. 0:42 sonra (42 sn)")).toBe(true)
  const btn = s.get(".lab-rate .m-rate-slot button")
  expect(btn?.hasAttribute("disabled")).toBe(true)
  expect(btn?.getAttribute("aria-describedby")).toBe(s.get(".lab-rate .m-rate-text")?.id)
  s.dispose()
})

// The stage clock runs the countdown; at zero onReady runs and the button works again.
test("süre dolunca hazır olur", async () => {
  const s = renderTest(() => <RateLimitNoticeLab />)
  await s.click("429: 42 sn")
  await s.click("10 sn ileri")
  expect(s.sees("0:32 sonra")).toBe(true)
  for (let i = 0; i < 4; i++) await s.click("10 sn ileri")
  await s.flush()
  expect(s.sees("son olay: hazır")).toBe(true)
  expect(s.get(".lab-rate .m-rate-slot button")?.hasAttribute("disabled")).toBe(false)
  s.dispose()
})

// A Date works too; the banner look draws an Alert with our title and a bar.
test("tarih ve şerit görünümü", async () => {
  const s = renderTest(() => <RateLimitNoticeLab />)
  await s.click("Şerit yap")
  await s.click("Bitiş tarihi: 1,5 dk")
  await s.flush()
  expect(s.sees("Biraz bekleyin")).toBe(true)
  expect(s.sees("1:30 sonra")).toBe(true)
  expect(s.get(".lab-rate .m-rate-bar")).not.toBe(null)
  s.dispose()
})
