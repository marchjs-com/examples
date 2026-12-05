// Tests for DependencyTreeLab. They run in MarchIDE's Tests tab every time you save.
//
// How these tests are written (march/testing):
// - renderTest(() => <DependencyTreeLab />) mounts the Lab in a fresh, isolated root and returns a handle `s`.
// - s.get(selector) / s.all(selector) return elements; s.click("text") clicks what shows that text (a button, a row)
//   and waits for the view; s.sees(text) says whether the page shows a text.
// - The rows are TreeView's treeitems inside `.lab-dep`; the summary is `.m-dep-sum`.
// To adapt them: copy one test, change the row or the expected text.
import { test, expect, renderTest } from "march/testing"
import { DependencyTreeLab } from "./DependencyTreeLab.tsx"

// labels.tree names the tree; labels.packages writes the summary; meta draws our badges.
test("ağaç adı, özet ve kendi satır sonu", () => {
  const s = renderTest(() => <DependencyTreeLab />)
  expect(s.get(".lab-dep [role=tree]")?.getAttribute("aria-label")).toBe("Yayın hattı")
  expect(s.get(".lab-dep .m-dep-sum")?.textContent).toContain("görev")
  expect(s.sees("hazır")).toBe(true)
})

// Clicking a row reports its path through onSelect.
test("satıra tıklamak yolu verir", async () => {
  const s = renderTest(() => <DependencyTreeLab />)
  await s.click("compile")
  expect(s.sees("yol: release › compile")).toBe(true)
})

// bind:filter: the Lab's button writes the filter; the status line shows it.
test("süzgeç iki yönlü bağlıdır", async () => {
  const s = renderTest(() => <DependencyTreeLab />)
  await s.click("“e2e” süz")
  expect(s.sees("Süzgeç: e2e")).toBe(true)
})

// toolbar and summary are live props here: hiding them removes the filter bar and the counts line.
test("araç çubuğu ve özet gizlenir", async () => {
  const s = renderTest(() => <DependencyTreeLab />)
  await s.click("Araç çubuğunu gizle")
  await s.click("Özeti gizle")
  expect(s.get(".lab-dep .m-dep-bar")).toBe(null)
  expect(s.get(".lab-dep .m-dep-sum")).toBe(null)
})
