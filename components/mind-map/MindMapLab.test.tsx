// Tests for MindMapLab. They run in MarchIDE's Tests tab every time you save.
//
// How these tests are written (march/testing):
// - renderTest(() => <MindMapLab />) mounts the Lab in a fresh, isolated root and returns a handle `s`.
// - s.get(selector) returns an element; s.click("text") clicks the button showing that text and waits for the view;
//   s.press(key, element) presses a key on a focused element; s.sees(text) says whether the page shows a text.
// - Every topic is a treeitem with data-key="<id>" inside the tree (role="tree", named by labels.map).
// To adapt them: copy one test, change the topic id or the expected text.
import { test, expect, renderTest } from "march/testing"
import { MindMapLab } from "./MindMapLab.tsx"

const topic = (s: ReturnType<typeof renderTest>, id: string) => s.get(`.lab-mind [data-key="${id}"]`) as HTMLElement

// The map is named by labels.map; the colours come from `colors` in branch order.
test("harita adı ve dal renkleri", () => {
  const s = renderTest(() => <MindMapLab />)
  expect(s.get(".lab-mind [role=tree]")?.getAttribute("aria-label")).toBe("Bahçe planı")
  expect(topic(s, "veg")?.getAttribute("data-m-color")).toBe("brand-green")
  expect(topic(s, "tom")?.textContent).toContain("• Domates")
})

// Tab on a topic adds a subtopic named by labels.newTopic; onChange counts the edit and the branch count stays.
test("Tab alt konu ekler ve onChange sayar", async () => {
  const s = renderTest(() => <MindMapLab />)
  await s.press("Tab", topic(s, "herb"))
  await s.flush()
  expect(s.sees("Düzenleme: 1")).toBe(true)
  expect(s.sees("dal sayısı: 3")).toBe(true)
})

// Delete removes a first-level branch (the count drops); Ctrl+Z brings it back.
test("Delete siler, Ctrl+Z geri getirir", async () => {
  const s = renderTest(() => <MindMapLab />)
  await s.press("Delete", topic(s, "tool"))
  expect(s.sees("dal sayısı: 2")).toBe(true)
  topic(s, "veg").dispatchEvent(new KeyboardEvent("keydown", { key: "z", ctrlKey: true, bubbles: true }))
  await s.flush()
  expect(s.sees("dal sayısı: 3")).toBe(true)
})

// readonly (through the Lab's button): Enter adds nothing.
test("salt okunurken düzenleme olmaz", async () => {
  const s = renderTest(() => <MindMapLab />)
  await s.click("Salt okunur yap")
  await s.press("Enter", topic(s, "veg"))
  expect(s.sees("Düzenleme: 0")).toBe(true)
})
