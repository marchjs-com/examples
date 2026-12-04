// Tests for PaletteBuilderLab. They run in MarchIDE's Tests tab every time you save.
//
// How these tests are written (march/testing):
// - renderTest(() => <PaletteBuilderLab />) mounts the Lab in a fresh, isolated root and returns a handle `s`.
// - s.all(selector) returns every matching element and s.get(selector) the first; s.text() is all visible text.
// - s.click(target) clicks like a user: the target is a visible text or an element.
// - The builder draws its swatches after the first render, so the first test waits for them with
//   s.wait(() => condition) instead of assuming they are there.
// - Class names such as .m-pal-swatch come from the component; the Lab's own class `lab-main` limits a selector to the
//   main builder, because the page also has two other builders at the bottom.
// To adapt them: copy one test, change the selector or the expected text.
import { test, expect, renderTest } from "march/testing"
import { PaletteBuilderLab } from "./PaletteBuilderLab.tsx"

// `count={6}`: six swatches. The Lab locks index 2; the seeded `random` makes Shuffle ("Zar at", labels.shuffle) give
// the same result every time. After it, the locked color is the same and an unlocked one changed.
test("palet altı renkle kurulur; kilitli renk zar atınca yerinde kalır, temel renk değişir", async () => {
  const s = renderTest(() => <PaletteBuilderLab />)
  await s.wait(() => s.all(".lab-main .m-pal-swatch").length === 6)
  const before = s.all(".lab-main .m-pal-hex").map((x: Element) => x.textContent ?? "")
  await s.click("Zar at")
  const after = s.all(".lab-main .m-pal-hex").map((x: Element) => x.textContent ?? "")
  expect(after[2]).toBe(before[2])
  expect(after[0] !== before[0]).toBe(true)
  expect(s.text().includes("kilitli: 2")).toBe(true)
})

// Pressing the first swatch's lock button calls onLockChange with [0, 2] (the Lab prints "kilitli: 0, 2"). The contrast
// table has a header cell for the swatch column plus one per text color (4 in all) and 6 x 3 = 18 rating cells.
test("kilit düğmesi onLockChange'i çağırır; kontrast tablosu üç yazı rengini sıralar", async () => {
  const s = renderTest(() => <PaletteBuilderLab />)
  await s.click(s.all(".lab-main .m-pal-lock")[0] as Element)
  expect(s.text().includes("kilitli: 0, 2")).toBe(true)
  expect(s.all(".lab-main .m-pal-matrix thead th").length).toBe(4)
  expect(s.all(".lab-main .m-pal-cell").length).toBe(18)
})

// The export panel starts with the CSS tab and writes variables with our `prefix` ("--lab-a"). Choosing the JSON tab
// switches the code to JSON, whose keys come from `names` ("lab-f" is the sixth name).
test("dışa aktarma kendi önekini ve adlarını kullanır; JSON'a geçer", async () => {
  const s = renderTest(() => <PaletteBuilderLab />)
  expect((s.get(".lab-main .m-pal-code")?.textContent ?? "").includes("--lab-a:")).toBe(true)
  await s.click("JSON")
  expect((s.get(".lab-main .m-pal-code")?.textContent ?? "").includes('"lab-f"')).toBe(true)
})

// `readonly` shows the given colors unchanged, and `disabled` marks its Shuffle button as disabled.
test("salt okunur ve kapalı paletler değişmez", async () => {
  const s = renderTest(() => <PaletteBuilderLab />)
  expect(s.all(".lab-readonly .m-pal-hex").map((x: Element) => x.textContent)).toEqual(["#0B132B", "#1C2541", "#3A506B", "#5BC0BE"])
  expect(s.get(".lab-disabled .m-pal-shuffle")?.hasAttribute("disabled")).toBe(true)
})
