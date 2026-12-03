import { test, expect, renderTest } from "march/testing"
import { PlayButtonLab } from "./PlayButtonLab.tsx"

// Tests for PlayButtonLab. They run in the MarchIDE "Tests" tab each time you save.
// What they cover: the button bound to a player (name, aria-pressed, onToggle), the shared bind:playing state, the
// waiting ring, custom icons and names, and the disabled button.
//
// How the MarchIDE test API works:
// - test(name, fn): one test; fn may be async when it clicks or waits.
// - renderTest(() => <PlayButtonLab />): renders the component off screen and returns a screen driver `s`.
// - s.get(selector) / s.all(selector): querySelector / querySelectorAll inside the rendered component.
// - s.click(target): clicks an element by its text or a selector, then lets the reactive updates settle (await it).
// - s.flush() lets pending reactive updates settle after something that was not a click.
// - expect(x).toBe(y), toContain, toBeTruthy, toBeFalsy, toBeGreaterThan…: the assertions, as in Jest or Vitest.
// The selectors combine the lab-* wrapper classes of PlayButtonLab.tsx with the button's own class hooks (m-play-…).

// Proves the player binding: the button starts as "Çal" (play) with aria-pressed false; one click starts the player,
// the name becomes "Durdur" (pause), aria-pressed becomes true and onToggle counted exactly one press.
test("oynatıcıya bağlı düğme: basınca çalar, adı ve aria-pressed değişir", async () => {
  const s = renderTest(() => <PlayButtonLab />)
  const btn = s.get(".lab-player button")!
  expect(btn.getAttribute("aria-label")).toBe("Çal")
  expect(btn.getAttribute("aria-pressed")).toBe("false")
  await s.click(".lab-player button")
  await s.flush()
  expect(btn.getAttribute("aria-pressed")).toBe("true")
  expect(btn.getAttribute("aria-label")).toBe("Durdur")
  expect(s.get(".lab-count")!.textContent).toBe("1 basış")
})

// Proves bind:playing: one click on a bound button turns every button that shares the state to pressed (more than 5),
// and switching waiting on draws the ring (the default ring and our own node in the custom-ring button).
test("bind:playing bütün düğmeleri birlikte çevirir; bekleme halkası görünür", async () => {
  const s = renderTest(() => <PlayButtonLab />)
  await s.click(".lab-bound button")
  expect(s.all("[aria-pressed=true]").length).toBeGreaterThan(5)
  await s.click(".lab-wait")
  expect(s.get(".lab-bound .m-play-ring")).toBeTruthy()
  expect(s.get(".lab-ring")).toBeTruthy()
})

// Proves customization: the labels prop sets the accessible name ("Başlat" = start), and a disabled PlayButton renders
// a button that really is disabled, so it cannot be pressed.
test("kendi simgeler ve adlar; kapalı düğme basılmaz", async () => {
  const s = renderTest(() => <PlayButtonLab />)
  expect(s.get(".lab-own button")!.getAttribute("aria-label")).toBe("Başlat")
  expect((s.get(".lab-off button") as HTMLButtonElement).disabled).toBe(true)
})
