// Tests for TerminalDemoLab. They run in MarchIDE's Tests tab every time you save.
//
// How these tests are written (march/testing):
// - renderTest(() => <TerminalDemoLab />) mounts the Lab in a fresh, isolated root and returns a handle `s`.
// - s.click("text") clicks the element that shows that text (or has it as its accessible name), like a user, and
//   waits for the view to update; s.flush() lets pending updates settle.
// - s.get(selector) returns an element; s.sees(text) says whether the page shows a text.
// - The demo gets the Lab's class `lab-td` and its state as a class: `is-idle`, `is-playing`, `is-paused`, `is-done`.
//   The buttons are named by `labels`. Typing takes time, so tests that need the end turn motion off first: then the
//   whole session appears at once.
// To adapt them: copy one test, change the button you click or the expected text.
import { test, expect, renderTest } from "march/testing"
import { TerminalDemoLab } from "./TerminalDemoLab.tsx"

// autoplay={false}: nothing plays by itself. With motion off, replay shows the whole session at once and runs onDone.
test("hareket kapalıyken oturum bir anda biter", async () => {
  const s = renderTest(() => <TerminalDemoLab />)
  expect(s.get(".lab-td")?.classList.contains("is-idle")).toBe(true)
  await s.click("Hareketi kapat")
  await s.click("Baştan oynat")
  await s.flush()
  expect(s.get(".lab-td")?.classList.contains("is-done")).toBe(true)
  expect(s.get(".lab-td .m-tdemo-screen")?.textContent).toContain("npm test")
  expect(s.sees("Biten oturum: 1")).toBe(true)
})

// Play starts typing; the same button (now named "Duraklat") pauses it.
test("oynat başlatır, duraklat durdurur", async () => {
  const s = renderTest(() => <TerminalDemoLab />)
  await s.click("Oynat")
  expect(s.get(".lab-td")?.classList.contains("is-playing")).toBe(true)
  await s.click("Duraklat")
  expect(s.get(".lab-td")?.classList.contains("is-paused")).toBe(true)
})

// Screen readers get a named group and the whole session as plain text, with the prompt and without colour codes.
test("ekran okuyucu oturumun tamamını düz metin alır", async () => {
  const s = renderTest(() => <TerminalDemoLab />)
  expect(s.get(".lab-td")?.getAttribute("aria-label")).toBe("Laboratuvar terminali")
  expect(s.sees("❯ npm test")).toBe(true)
})

// A step's own prompt wins: the build session's command is written after "build ❯".
test("adımın kendi istemi önceliklidir", async () => {
  const s = renderTest(() => <TerminalDemoLab />)
  await s.click("Derleme oturumu")
  await s.flush()
  expect(s.sees("build ❯ npx march build")).toBe(true)
  expect(s.sees("dist/index.js  9.8 KB")).toBe(true)
})
