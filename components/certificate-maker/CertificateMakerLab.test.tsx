// Tests for CertificateMakerLab. They run in MarchIDE's Tests tab every time you save.
//
// How these tests are written (march/testing):
// - renderTest(() => <CertificateMakerLab />) mounts the Lab and returns a handle `s`; s.get / s.all look in the whole
//   page, so every selector starts with the Lab's class `.lab-cert`. s.dispose() removes the Lab at the end.
// - The pages live in PrintPreview's flow (`.m-pp-flow .m-cert-page`); each is named by our labels.page.
// - The date is fixed by the Lab's `date` prop, so nothing depends on today; no print dialog is opened.
// - s.click("text") clicks a button by its text or accessible name.
// To adapt them: copy one test, change the button you click or the expected text.
import { test, expect, renderTest } from "march/testing"
import { CertificateMakerLab } from "./CertificateMakerLab.tsx"

const pages = (s: { all(sel: string): Element[] }) => s.all(".lab-cert .m-pp-flow .m-cert-page")

// One page per name, named by labels.page, with the two signers and a verification QR code named by labels.verify.
test("her ada bir sayfa", async () => {
  const s = renderTest(() => <CertificateMakerLab />)
  await s.flush()
  expect(pages(s).length).toBe(2)
  expect(pages(s)[0]?.getAttribute("aria-label")).toBe("Sertifika: Ahmet Yurt")
  expect(pages(s)[0]?.querySelectorAll(".m-cert-signer").length).toBe(2)
  // the QR code's card is named by labels.verify
  expect(pages(s)[0]?.querySelector(".m-cert-qr [role=img]")?.getAttribute("aria-label")).toBe("Ahmet Yurt sertifikasını doğrula")
  expect(s.sees("2 sertifika")).toBe(true)
  s.dispose()
})

// bind:look: the panel's "Çağdaş" writes back to the Lab and the pages take the modern design.
test("görünüm bağlanır", async () => {
  const s = renderTest(() => <CertificateMakerLab />)
  await s.flush()
  await s.click("Çağdaş")
  await s.flush()
  expect(s.sees("görünüm: modern")).toBe(true)
  expect(pages(s)[0]?.classList.contains("is-modern")).toBe(true)
  s.dispose()
})

// bind:names: our button adds a name, and a new page appears; switching the signers off empties their line.
test("ad eklenir, imzacılar kapanır", async () => {
  const s = renderTest(() => <CertificateMakerLab />)
  await s.flush()
  await s.click("Ad ekle")
  await s.flush()
  expect(pages(s).length).toBe(3)
  expect(pages(s)[2]?.querySelector(".m-cert-name")?.textContent).toBe("Cem Tunç")
  await s.click("İmzacıları gizle")
  await s.flush()
  expect(s.get(".lab-cert .m-pp-flow .m-cert-signers")).toBe(null)
  s.dispose()
})
