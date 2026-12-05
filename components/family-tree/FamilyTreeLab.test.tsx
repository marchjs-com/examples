// Tests for FamilyTreeLab. They run in MarchIDE's Tests tab every time you save.
//
// How these tests are written (march/testing):
// - renderTest(() => <FamilyTreeLab />) mounts the Lab in a fresh, isolated root and returns a handle `s`.
// - s.get(selector) / s.all(selector) return elements; s.click("text") clicks the button showing that text and waits
//   for the view; s.press(key, element) presses a key on an element; s.sees(text) says whether the page shows a text.
// - Every person is a treeitem with data-key="<id>" inside the tree (role="tree", named by labels.tree); its
//   accessible name says the name, the years (labels.years) and, for partners, whose partner they are.
// To adapt them: copy one test, change the person id or the expected text.
import { test, expect, renderTest } from "march/testing"
import { FamilyTreeLab } from "./FamilyTreeLab.tsx"

const person = (s: ReturnType<typeof renderTest>, id: string) => s.get(`.lab-fam [data-key="${id}"]`) as HTMLElement

// The tree is named by labels.tree; partners say whose partner they are; the own `person` renderer draws the card.
test("ağaç adı, eş ve kendi kart içeriği", () => {
  const s = renderTest(() => <FamilyTreeLab />)
  expect(s.get(".lab-fam [role=tree]")?.getAttribute("aria-label")).toBe("Ak ailesi")
  expect(s.all(".lab-fam [role=treeitem]").length).toBe(5)
  expect(person(s, "nur")?.getAttribute("aria-label")).toContain("1952 doğumlu")
  expect(person(s, "nur")?.textContent).toContain("♥ Nur Ak")
})

// A click selects: bind:selected and onSelect show in the status line, the person is aria-selected.
test("tıklamak seçer", async () => {
  const s = renderTest(() => <FamilyTreeLab />)
  person(s, "sema").click()
  await s.flush()
  expect(s.sees("Seçili: sema")).toBe(true)
  expect(s.sees("son seçilen: Sema Ak")).toBe(true)
  expect(person(s, "sema")?.getAttribute("aria-selected")).toBe("true")
})

// bind:selected from outside: the Lab's button chooses Kaan; his line (parents and daughter) lights up.
test("dışarıdan seçim soyu vurgular", async () => {
  const s = renderTest(() => <FamilyTreeLab />)
  await s.click("Kaan'ı seç")
  expect(person(s, "kaan")?.getAttribute("aria-selected")).toBe("true")
  expect(person(s, "omer")?.classList.contains("is-lineage")).toBe(true)
  expect(person(s, "ela")?.classList.contains("is-lineage")).toBe(true)
})

// Keyboard: "-" on the eldest folds the family; the fold badge opens it again.
test("eksi tuşu aileyi katlar", async () => {
  const s = renderTest(() => <FamilyTreeLab />)
  await s.press("-", person(s, "omer"))
  expect(s.all(".lab-fam [role=treeitem]").length).toBe(2)
  expect(person(s, "omer")?.getAttribute("aria-expanded")).toBe("false")
})
