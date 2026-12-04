import { test, expect, renderTest } from "march/testing"
import { TitleSearchLab } from "./TitleSearchLab.tsx"

// Tests for TitleSearchLab. They run in the MarchIDE "Tests" tab each time you save.
// What they cover: the results of the bound query with our count text, a genre chip writing bind:genre, and the
// empty state.
//
// How the MarchIDE test API works:
// - test(name, fn): one test; fn may be async when it clicks or waits.
// - renderTest(() => <X />): renders the component off screen and returns a screen driver `s`.
// - s.get(selector) / s.all(selector): querySelector / querySelectorAll inside the rendered component.
// - s.click(target): clicks an element (or a selector), then lets the reactive updates settle (await it).
// - s.sees(text) is true when that text is on screen.
// - expect(x).toBe(y), toBeTruthy, toBeFalsy…: the assertions, as in Jest or Vitest.

// Proves the query: "kuz" finds two titles; our count text says so.
test("sorgu iki yapım bulur", async () => {
  const s = renderTest(() => <TitleSearchLab />)
  // typing is debounced: wait for the search to run
  await new Promise((r) => setTimeout(r, 600))
  expect(s.all(".lab-main .m-tsearch-item").length).toBe(2)
  expect(s.sees("2 sonuç")).toBe(true)
})

// Proves bind:genre: the Dram chip narrows to one result and writes the genre back.
test("tür çipi bind:genre'yi yazar", async () => {
  const s = renderTest(() => <TitleSearchLab />)
  const dram = s.all(".lab-main .m-tsearch-genre").find((b: Element) => b.textContent!.trim() === "Dram")!
  // a filter Chip is a pill whose press target is its inner button (.m-chip2-hit)
  await s.click(dram.querySelector(".m-chip2-hit")!)
  expect(s.get(".lab-state")!.textContent).toBe("sorgu: kuz · tür: Dram")
})

// Proves the empty state.
test("sonuç yoksa boş durum", () => {
  const s = renderTest(() => <TitleSearchLab />)
  expect(s.get(".lab-empty .m-tsearch-empty")).toBeTruthy()
})
