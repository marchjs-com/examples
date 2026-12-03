import { test, expect, renderTest } from "march/testing"
import { VolumeControlLab } from "./VolumeControlLab.tsx"

// Tests for VolumeControlLab. They run in the MarchIDE "Tests" tab each time you save.
// What they cover: the mute button as a toggle that remembers the volume, driving a player past 100 % (boost), keyboard
// volume steps on the mute button and the disabled control.
//
// How the MarchIDE test API works:
// - test(name, fn): one test; fn may be async when it clicks, presses keys or waits.
// - renderTest(() => <VolumeControlLab />): renders the component off screen and returns a screen driver `s`.
// - s.get(selector) / s.all(selector): querySelector / querySelectorAll inside the rendered component.
// - s.click(target): clicks an element (or a selector), then lets the reactive updates settle (await it).
// - s.press(key, element): sends a key press to an element, then lets the reactive updates settle (await it).
// - s.type(selector, value): sets the value of an input (here a range slider) and fires its input event.
// - s.sees(text) is true when that text is on screen.
// - expect(x).toBe(y), toContain, toBeTruthy, toBeFalsy...: the assertions, as in Jest or Vitest.
// The selectors combine the lab-* wrapper classes of VolumeControlLab.tsx with the control's own m-vol-* classes.

// Proves the mute button is a real toggle: its name is "Sustur" (mute), pressing it sets aria-pressed and the slider shows
// 0, and unmuting brings back the earlier volume (0.4); the state line counts two mute changes ("2 susturma").
test("sessiz düğmesi bir aç / kapa düğmesi; susturunca kaydırıcı 0 gösterir, açınca eski sese döner", async () => {
  const s = renderTest(() => <VolumeControlLab />)
  const mute = s.get(".lab-bound .m-vol-mute")!
  expect(mute.getAttribute("aria-label")).toBe("Sustur")
  await s.click(mute)
  expect(mute.getAttribute("aria-pressed")).toBe("true")
  expect((s.get(".lab-bound input[type=range]") as HTMLInputElement).value).toBe("0")
  await s.click(mute)
  expect(s.sees("ses 0.4 · açık · 2 susturma")).toBe(true)
})

// Proves the player wiring: moving the slider to 1.5 sets the player volume (shown as "%150") and, because that is above
// 100 %, the root gets the is-boost class that colors it as a warning.
test("oynatıcıyı sürer: kaydırıcı setVolume, %100'ün üstü uyarı renginde", async () => {
  const s = renderTest(() => <VolumeControlLab />)
  await s.type(".lab-player input[type=range]", 1.5)
  expect(s.sees("oynatıcı %150")).toBe(true)
  expect(s.get(".lab-player .m-vol")!.getAttribute("class")).toContain("is-boost")
})

// Proves keyboard control: ArrowUp on the mute button raises the volume by one step (0.4 to 0.5), and the disabled control
// has a disabled slider.
test("ok tuşları sessiz düğmesinde sesi adım adım değiştirir; kapalı denetim değişmez", async () => {
  const s = renderTest(() => <VolumeControlLab />)
  await s.press("ArrowUp", s.get(".lab-bound .m-vol-mute"))
  expect(s.sees("ses 0.5")).toBe(true)
  const off = s.get(".lab-off input[type=range]") as HTMLInputElement
  expect(off.disabled).toBe(true)
})
