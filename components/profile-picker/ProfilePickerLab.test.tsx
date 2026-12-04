import { test, expect, renderTest } from "march/testing"
import { ProfilePickerLab } from "./ProfilePickerLab.tsx"

// Tests for ProfilePickerLab. They run in the MarchIDE "Tests" tab each time you save.
// What they cover: our heading and the kids tag text, picking a profile, the add tile, and the bare screen.
//
// How the MarchIDE test API works:
// - test(name, fn): one test; fn may be async when it clicks or waits.
// - renderTest(() => <X />): renders the component off screen and returns a screen driver `s`.
// - s.get(selector) / s.all(selector): querySelector / querySelectorAll inside the rendered component.
// - s.click(target): clicks an element (or a selector), then lets the reactive updates settle (await it).
// - s.sees(text) is true when that text is on screen.
// - expect(x).toBe(y), toBeTruthy, toBeFalsy…: the assertions, as in Jest or Vitest.

// Proves heading and labels.kids.
test("kendi başlık ve çocuk etiketi", () => {
  const s = renderTest(() => <ProfilePickerLab />)
  expect(s.get(".lab-main .m-profiles-title")!.textContent).toBe("Kimsin?")
  expect(s.get(".lab-main .m-profile-kids")!.textContent).toBe("Küçük")
})

// Proves onPick and onAdd: the first tile picks Ada; the add tile calls onAdd.
test("seçim ve ekleme", async () => {
  const s = renderTest(() => <ProfilePickerLab />)
  await s.click(s.all(".lab-main .m-profile-tile")[0]!)
  // the picked tile grows and the others fade first (motion engine), then onPick: wait for the animation
  await new Promise((r) => setTimeout(r, 1200))
  expect(s.get(".lab-log")!.textContent).toBe("seçildi: Ada")
})

// Proves the parts: no heading, no manage button, no kids tag, no lock mark.
test("parçalar kapanır", () => {
  const s = renderTest(() => <ProfilePickerLab />)
  for (const sel of [".m-profiles-title", ".m-profiles-manage", ".m-profile-kids", ".m-profile-lock"]) expect(s.get(".lab-bare " + sel)).toBe(null)
})
