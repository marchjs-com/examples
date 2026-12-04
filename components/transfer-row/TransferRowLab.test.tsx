// Tests for TransferRowLab. They run in MarchIDE's Tests tab every time you save.
//
// How these tests are written (march/testing):
// - renderTest(() => <TransferRowLab />) mounts the component in a fresh, isolated root and returns a handle `s`.
// - s.get(selector) finds one element (or null); s.click(target) acts like a user (a target is a visible text, a
//   selector or an element) and waits for the view to update, so tests that interact are async.
// - The tests check what a user or a screen reader can see (the progress bar's aria values, button names, visible
//   texts), not internal state, so they keep passing when the component's internals change.
// To adapt them: copy one test, change the selector or the expected text.
import { test, expect, renderTest } from "march/testing"
import { TransferRowLab } from "./TransferRowLab.tsx"

// The bar is a progressbar with the value 60, and the numbers line and the state badge use the Lab's own texts.
test("çubuk adlandırılır, sayılar kendi metinlerle yazılır", () => {
  const s = renderTest(() => <TransferRowLab />)
  expect(s.get(".lab-main [role=progressbar]")?.getAttribute("aria-valuenow")).toBe("60")
  expect(s.get(".lab-main .m-transfer-nums")?.textContent).toBe("6 MB / 10 MB · 2 MB/sn · 0:02 kaldı")
  expect(s.get(".lab-main .m-transfer-badge")?.textContent).toBe("Gidiyor")
})

// Pause and resume are one button: after pressing it the Lab's onPause ran and the same button is now named "resume"
// with the Lab's own text; cancel calls onCancel and puts the canceled class on the row.
test("duraklat ⇄ sürdür tek düğme; kendi işleyiciler çağrılır", async () => {
  const s = renderTest(() => <TransferRowLab />)
  await s.click(".lab-main .m-transfer-toggle")
  expect(s.get(".lab-log")?.textContent).toBe("duraklatıldı")
  expect(s.get(".lab-main .m-transfer-toggle")?.getAttribute("aria-label")).toBe("kamp-ateşi-gece-çekimi-uzun-bir-dosya-adı.mp4 devam")
  await s.click(".lab-main .m-transfer-cancel")
  expect(s.get(".lab-main")?.classList.contains("is-canceled")).toBe(true)
})

// The replaceable parts: your own badge and thumbnail show up, your own meta line replaces the numbers, actions={false}
// leaves no buttons and thumb={false} leaves no thumbnail.
test("parçalar değiştirilir ya da kapatılır", () => {
  const s = renderTest(() => <TransferRowLab />)
  expect(s.get(".lab-down .lab-badge")?.textContent).toBe("İniyor")
  expect(s.get(".lab-down .lab-thumb")).toBeTruthy()
  expect(s.get(".lab-sound .lab-meta")?.textContent).toBe("kuş-sesleri.wav sırada bekliyor")
  expect(s.get(".lab-sound .m-transfer-actions")).toBe(null)
  expect(s.get(".lab-done .m-transfer-thumb")).toBe(null)
})
