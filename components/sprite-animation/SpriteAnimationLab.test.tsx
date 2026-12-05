// Tests for SpriteAnimationLab. They run in MarchIDE's Tests tab every time you save.
//
// How these tests are written (march/testing):
// - renderTest(() => <SpriteAnimationLab />) mounts the Lab in a fresh, isolated root and returns a handle `s`.
// - s.click("text") clicks the button showing that text; s.get(selector) finds an element (scoped to `.lab-sprite`
//   because the page may hold other copies); s.sees(text) checks the page; s.dispose() removes the Lab.
// - A sprite is a window (`.m-sprite`) over the sheet image (`.m-sprite-sheet`); the frame shown is the sheet's
//   transform: frame 1 at scale 3 moves it one frame (32 × 3 = 96 px) to the left.
// - The tests scrub frames by hand (bind:frame) and never wait for playback, so they do not depend on timing.
// To adapt them: copy one test, change the button you click or the expected value.
import { test, expect, renderTest } from "march/testing"
import { SpriteAnimationLab } from "./SpriteAnimationLab.tsx"

const sheet = (s: { get(sel: string): Element | null }, cls: string) => s.get(`.lab-sprite .${cls} .m-sprite-sheet`) as HTMLElement

// The labelled sprite is an image with its name; the unlabelled ones are decoration.
test("adı olan sprite bir görsel, adsızlar süs", () => {
  const s = renderTest(() => <SpriteAnimationLab />)
  const main = s.get(".lab-sprite .lab-main")!
  expect(main.getAttribute("role")).toBe("img")
  expect(main.getAttribute("aria-label")).toBe("Zıplayan damla")
  expect(s.get(".lab-sprite .lab-hover")!.getAttribute("aria-hidden")).toBe("true")
  s.dispose()
})

// bind:frame: our "Sonraki kare" button moves the sheet one cell left; the 5th press reaches the second row (frame 4).
test("kare kaydırma sayfayı doğru hücreye taşır", async () => {
  const s = renderTest(() => <SpriteAnimationLab />)
  await s.click("Sonraki kare")
  expect(s.sees("Kare: 1")).toBe(true)
  expect(sheet(s, "lab-main").style.transform).toContain("translate(-96px")
  for (let i = 0; i < 3; i++) await s.click("Sonraki kare")
  expect(sheet(s, "lab-main").style.transform).toContain("-96px)")   // frame 4: column 0, row 1
  await s.click("Başa sar")
  expect(s.sees("Kare: 0")).toBe(true)
  s.dispose()
})

// motion={false} keeps the "always" sprite on the frame it was given (5: column 1, row 1 at scale 2 → -64 px, -64 px).
test("hareket kapalıyken verilen karede durur", () => {
  const s = renderTest(() => <SpriteAnimationLab />)
  const still = s.get(".lab-sprite .lab-still")!
  expect(still.classList.contains("is-playing")).toBe(false)
  expect(sheet(s, "lab-still").style.transform).toContain("translate(-64px, -64px)")
  s.dispose()
})
