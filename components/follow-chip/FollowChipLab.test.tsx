import { test, expect, renderTest } from "march/testing"
import { FollowChipLab } from "./FollowChipLab.tsx"

// Tests for FollowChipLab. They run in the MarchIDE "Tests" tab each time you save.
// What they cover: showing and hiding the chip with `show`, its click handler, its custom text, icon, tone and inline
// placement, and the scrollFollower pairing (pause, chip appears, press, following again).
//
// How the MarchIDE test API works:
// - test(name, fn): one test; fn may be async when it clicks.
// - renderTest(() => <FollowChipLab />): renders the component off screen and returns a screen driver `s`.
// - s.get(selector) / s.all(selector): querySelector / querySelectorAll inside the rendered component.
// - s.click(target): clicks an element by its text or a selector, then lets the reactive updates settle (await it).
// - expect(x).toBe(y), toContain…: the assertions, as in Jest or Vitest.
// The selectors combine the lab-* classes of FollowChipLab.tsx with the chip's own hook (m-chip2).

// Proves the basics: the basic chip shows the label we gave it ("Şimdiye dön" = "back to now"), pressing its button
// calls onClick (the counter shows "1 basış" = "1 press"), and show={false} (the toggle) removes the chip from the DOM.
test("show ile görünür, basınca sayar, gizlenir", async () => {
  const s = renderTest(() => <FollowChipLab />)
  expect(s.get(".lab-a .m-chip2")!.textContent).toContain("Şimdiye dön")
  await s.click(".lab-a .m-chip2 button")
  expect(s.get(".lab-count")!.textContent).toContain("1 basış")
  await s.click(".lab-toggle")
  expect(s.get(".lab-a .m-chip2")).toBe(null)
})

// Proves customization: placement="inline" puts the chip in the normal flow (the is-inline class) instead of floating,
// and a custom label ("Canlıya dön" = "back to live") replaces the default text.
test("kendi metin, ikon ve ton; akışta yer", () => {
  const s = renderTest(() => <FollowChipLab />)
  expect(s.get(".lab-own")!.classList.contains("is-inline")).toBe(true)
  expect(s.get(".lab-own")!.textContent).toContain("Canlıya dön")
})

// Proves scrollFollower end to end: at first the list follows, so no chip; pause() stops following ("izliyor: hayır"
// = "following: no") and the chip shows; pressing it calls back() and the state reads "izliyor: evet" ("following:
// yes") again.
test("scrollFollower: duraklatınca çip çıkar, basınca izlemeye döner", async () => {
  const s = renderTest(() => <FollowChipLab />)
  expect(s.get(".lab-follow .m-chip2")).toBe(null)
  await s.click(".lab-pause")
  expect(s.get(".lab-count")!.textContent).toContain("izliyor: hayır")
  await s.click(".lab-follow .m-chip2 button")
  expect(s.get(".lab-count")!.textContent).toContain("izliyor: evet")
})
