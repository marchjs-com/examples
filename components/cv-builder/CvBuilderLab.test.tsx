// Tests for CvBuilderLab. They run in MarchIDE's Tests tab every time you save.
//
// How these tests are written (march/testing):
// - renderTest(() => <CvBuilderLab />) mounts the Lab and returns a handle `s`; s.get / s.all look in the whole page,
//   so every selector starts with the Lab's class `.lab-cv`. s.dispose() removes the Lab at the end.
// - The paper is drawn by PrintPreview: the CV sits in its measuring flow (`.m-pp-flow`) and is copied onto the
//   sheets, so the tests read the flow's copy and never depend on the page count.
// - s.click("text") clicks a button by its text or accessible name (labels.addJob, labels.remove(what), the
//   template names and the accent swatches, which are named by their token).
// To adapt them: copy one test, change the button you click or the expected text.
import { test, expect, renderTest } from "march/testing"
import { CvBuilderLab } from "./CvBuilderLab.tsx"

// bind:value: the sample CV is on the paper (name, the job with its dates, the skills as tags).
test("özgeçmiş kâğıtta", async () => {
  const s = renderTest(() => <CvBuilderLab />)
  await s.flush()
  expect(s.get(".lab-cv .m-pp-flow .m-cv-name")?.textContent).toBe("Kerem Aydın")
  expect(s.get(".lab-cv .m-pp-flow .m-cv-item")?.textContent).toContain("2022 – Devam ediyor")
  expect(s.all(".lab-cv .m-pp-flow .m-cv-tag").map((el) => el.textContent)).toEqual(["Prototip", "Kullanıcı araştırması", "Türkçe", "Almanca"])
  s.dispose()
})

// Entries: "İş ekle" adds an empty job; the remove button (named "Tasarımcı kaldır") removes the first one.
test("iş ekleme ve kaldırma", async () => {
  const s = renderTest(() => <CvBuilderLab />)
  await s.click("İş ekle")
  await s.flush()
  expect(s.sees("iş: 2")).toBe(true)
  await s.click("Tasarımcı kaldır")
  await s.flush()
  expect(s.sees("iş: 1")).toBe(true)
  s.dispose()
})

// bind:template and bind:accent: "Modern" moves the contact into the side column; a swatch writes the accent.
test("şablon ve renk", async () => {
  const s = renderTest(() => <CvBuilderLab />)
  await s.click("Modern")
  await s.flush()
  expect(s.sees("şablon: modern")).toBe(true)
  expect(s.get(".lab-cv .m-pp-flow .m-cv-sheet")?.classList.contains("is-modern")).toBe(true)
  expect(s.get(".lab-cv .m-pp-flow .m-cv-side .m-cv-contact")).toBeTruthy()
  await s.click("brand-green")
  await s.flush()
  expect(s.sees("renk: brand-green")).toBe(true)
  s.dispose()
})

// bind:view: "Yalnız kâğıt" hides the editor; "Boş özgeçmiş" shows the name placeholder from labels.name.
test("görünüm ve boş özgeçmiş", async () => {
  const s = renderTest(() => <CvBuilderLab />)
  await s.click("Yalnız kâğıt")
  await s.flush()
  expect(s.get(".lab-cv .m-cv-editor")).toBe(null)
  expect(s.get(".lab-cv .m-cv-sheet")).toBeTruthy()
  await s.click("Boş özgeçmiş")
  await s.flush()
  expect(s.get(".lab-cv .m-pp-flow .m-cv-name")?.textContent).toBe("Ad soyad")
  s.dispose()
})
