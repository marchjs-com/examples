// Tests for OrgChartLab. They run in MarchIDE's Tests tab every time you save.
//
// How these tests are written (march/testing):
// - renderTest(() => <OrgChartLab />) mounts the Lab in a fresh, isolated root and returns a handle `s`.
// - s.get(selector) returns an element; s.click("text") clicks the button showing that text and waits for the view;
//   s.press(key, element) presses a key on an element; s.sees(text) says whether the page shows a text.
// - Every person is a card with role="treeitem" and data-key="<id>" inside the tree (role="tree", named by
//   labels.chart). The tests read what a user or a screen reader can observe: names, aria attributes, visible text.
// To adapt them: copy one test, change the person id or the expected text.
import { test, expect, renderTest } from "march/testing"
import { OrgChartLab } from "./OrgChartLab.tsx"

const card = (s: ReturnType<typeof renderTest>, id: string) => s.get(`.lab-org [data-key="${id}"]`) as HTMLElement

// The tree is named by labels.chart, every person is a treeitem, and the own `node` renderer draws the content.
test("şema adını ve kişileri gösterir", () => {
  const s = renderTest(() => <OrgChartLab />)
  expect(s.get(".lab-org [role=tree]")?.getAttribute("aria-label")).toBe("Okul kadrosu")
  expect(s.all(".lab-org [role=treeitem]").length).toBe(6)
  expect(card(s, "umut")?.textContent).toContain("Matematik")
  expect(card(s, "mira")?.getAttribute("aria-label")).toContain("2 öğretmen")
})

// bind:collapsed: the Lab's button writes ["tuna"], the chart hides Tuna's reports and says so with aria-expanded.
test("dışarıdan kapatılan ekip gizlenir", async () => {
  const s = renderTest(() => <OrgChartLab />)
  await s.click("Tuna'nın ekibini kapat")
  expect(card(s, "umut")).toBe(null)
  expect(card(s, "tuna")?.getAttribute("aria-expanded")).toBe("false")
  expect(s.sees("kapalı: tuna")).toBe(true)
})

// Enter on a focused card selects it: bind:selected and onSelect both show in the status line.
test("Enter kişiyi seçer", async () => {
  const s = renderTest(() => <OrgChartLab />)
  await s.press("Enter", card(s, "vera"))
  expect(s.sees("Seçili: vera")).toBe(true)
  expect(s.sees("son seçilen: Vera Su")).toBe(true)
  expect(card(s, "vera")?.getAttribute("aria-selected")).toBe("true")
})

// Re-parenting from the keyboard: Ctrl+X picks Zafer up, Enter on Tuna drops him there; onMove changes the data.
test("klavyeyle yönetici değiştirilir", async () => {
  const s = renderTest(() => <OrgChartLab />)
  card(s, "zafer").dispatchEvent(new KeyboardEvent("keydown", { key: "x", ctrlKey: true, bubbles: true }))
  await s.press("Enter", card(s, "tuna"))
  await s.flush()
  expect(card(s, "tuna")?.getAttribute("aria-label")).toContain("3 öğretmen")
})
