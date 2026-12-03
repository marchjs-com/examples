import { test, expect, renderTest } from "march/testing"
import { TimeDisplayLab } from "./TimeDisplayLab.tsx"

// Tests for TimeDisplayLab. They run in the MarchIDE "Tests" tab each time you save.
// What they cover: switching the display mode by clicking, the "both" mode, the hour format, custom formatting with its
// spoken label, and the live badge.
//
// How the MarchIDE test API works:
// - test(name, fn): one test; fn may be async when it clicks, presses keys or waits.
// - renderTest(() => <TimeDisplayLab />): renders the component off screen and returns a screen driver `s`.
// - s.get(selector) / s.all(selector): querySelector / querySelectorAll inside the rendered component.
// - s.click(target): clicks an element (or a selector), then lets the reactive updates settle (await it).
// - s.press(key, element): sends a key press to an element, then lets the reactive updates settle (await it).
// - s.type(selector, value): sets the value of an input (here a range slider) and fires its input event.
// - s.sees(text) is true when that text is on screen.
// - expect(x).toBe(y), toContain, toBeTruthy, toBeFalsy...: the assertions, as in Jest or Vitest.
// The selectors combine the lab-* wrapper classes of TimeDisplayLab.tsx with the display's own button, role=timer and
// m-badge hooks.

// Proves the toggle: the player display starts as "0:00 / 4:05" (total), one click switches it to the remaining time
// "-4:05", and bind:mode and onModeChange both heard it ("remaining", one change; "değişim" means change).
test("dokununca kip değişir; bind:mode ve onModeChange haber alır", async () => {
  const s = renderTest(() => <TimeDisplayLab />)
  expect(s.get(".lab-player button")!.textContent).toBe("0:00 / 4:05")
  await s.click(".lab-player button")
  expect(s.get(".lab-player button")!.textContent).toBe("−4:05")
  expect(s.get(".lab-mode")!.textContent).toBe("remaining · 1 değişim")
})

// Proves three formats: mode="both" shows elapsed and remaining in a role="timer" element; `hours` and a custom separator
// give "0:01:23 / 0:04:05"; and a custom format and label template produce the spoken text "83 sn geçti, toplam 245 sn".
test("ikisi birden, saat ve kendi biçim", async () => {
  const s = renderTest(() => <TimeDisplayLab />)
  expect(s.get(".lab-both [role=timer]")!.textContent).toBe("1:23 · −2:42")
  expect(s.get(".lab-hours button")!.textContent).toBe("0:01:23 ∕ 0:04:05")
  expect(s.get(".lab-format button")!.getAttribute("aria-label")).toBe("83 sn geçti, toplam 245 sn")
})

// Proves the live display: a live TimeDisplay has a badge, and liveBadge={false} removes it.
test("canlı yayın rozeti; liveBadge={false} rozeti kaldırır", () => {
  const s = renderTest(() => <TimeDisplayLab />)
  expect(s.get(".lab-live .m-badge")).toBeTruthy()
  expect(s.get(".lab-nobadge .m-badge")).toBe(null)
})
