// Tests for QualityCompareLab. They run in MarchIDE's Tests tab every time you save (the pictures are painted on a canvas
// and the comparison is the real one).
//
// How these tests are written (march/testing):
// - renderTest(() => <QualityCompareLab />) mounts the component in a fresh, isolated root and returns a handle `s`.
// - s.get / s.all(selector) find elements; s.click(target) and s.press(key, target) act like a user (a target is a
//   visible text, a selector or an element) and wait for the view to update, so tests that interact are async.
// - s.wait(fn, { timeout }) waits until fn() is truthy; making the pictures and comparing them takes a moment, so each
//   test first waits for the verdict to appear. `ready` below is that wait, written once.
// - The tests check what a user or a screen reader can see (the verdict, the score names, the switch's options,
//   aria-pressed), not internal state, so they keep passing when the component's internals change.
// To adapt them: copy one test, change the selector or the expected text.
import { test, expect, renderTest } from "march/testing"
import { QualityCompareLab } from "./QualityCompareLab.tsx"

// Waits (up to 10 seconds) until the comparison is done and the verdict is on the page.
const ready = (s: ReturnType<typeof renderTest>) => s.wait(() => s.get(".lab-qc .m-qc-verdict"), { timeout: 10000 })

// For two pictures the score panel lists SSIM and PSNR, and onResult wrote a result into the Lab's line (it is no
// longer the starting dash).
test("puanlar gelir: karar etiketi, SSIM ve PSNR, onResult sonucu yazar", async () => {
  const s = renderTest(() => <QualityCompareLab />)
  await ready(s)
  expect(s.all(".lab-qc .m-qc-stat dt").map((d) => d.textContent)).toContain("SSIM")
  expect(s.all(".lab-qc .m-qc-stat dt").map((d) => d.textContent)).toContain("PSNR")
  expect(s.get(".lab-last")?.textContent).not.toBe("—")
})

// The size advice is drawn by the Lab's own function (the `suggestion` prop): the copy is a smaller JPEG, so the text
// carries a percentage.
test("kendi öneri çizimimiz: JPEG daha küçük, yüzdesiyle", async () => {
  const s = renderTest(() => <QualityCompareLab />)
  await s.wait(() => s.get(".lab-suggest"), { timeout: 10000 })
  expect(s.get(".lab-suggest")?.textContent).toContain("%")
})

// The view switch shows the Lab's own names in order; choosing "diff" writes the view to the Lab's variable (bind:view),
// onViewChange counts once, and the heat map appears.
test("görünüm seçici kendi adlarıyla; bind:view ve onViewChange yazar", async () => {
  const s = renderTest(() => <QualityCompareLab />)
  await ready(s)
  expect(s.all(".lab-qc .m-qc-controls [role=radio]").map((r) => r.textContent)).toEqual(["Kaydır", "Yan yana", "Fark", "Göz kırp"])
  await s.click("Fark")
  expect(s.get(".lab-view")?.textContent).toContain("Görünüm: diff")
  expect(s.get(".lab-view")?.textContent).toContain("değişti: 1")
  expect(s.get(".lab-qc .m-qc-heat")).not.toBe(null)
})

// In the flicker view the stage is a button: pressing Enter swaps A and B, which shows in its aria-pressed value.
test("göz kırp görünümü Enter ile A ve B'yi değiştirir", async () => {
  const s = renderTest(() => <QualityCompareLab />)
  await ready(s)
  await s.click("Göz kırp")
  const stage = s.get(".lab-qc .m-qc-flicker")!
  const before = stage.getAttribute("aria-pressed")
  await s.press("Enter", stage)
  expect(stage.getAttribute("aria-pressed")).not.toBe(before)
})
