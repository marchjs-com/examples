// Tests for SourceControlLab. They run in MarchIDE's Tests tab every time you save.
//
// How these tests are written (march/testing):
// - renderTest(() => <SourceControlLab />) mounts the Lab in a fresh, isolated root and returns a handle `s`.
// - The Lab builds its repository asynchronously (march/git on an in-memory march/fs), so each test first waits for
//   the panel with the `ready` helper: s.flush(n) lets pending work run, and we repeat until a known text is visible.
// - s.click(text) clicks a button by its text like a user would; s.sees(text) says whether a text is on the page;
//   s.get(selector) finds an element by CSS selector.
// - The tests check what a user observes (rows, banners, texts), not the repository's internals, so they keep passing
//   when the component changes inside.
// To adapt them: copy one test, press another Lab button and expect the text that state shows.
import { test, expect, renderTest } from "march/testing"
import { SourceControlLab } from "./SourceControlLab.tsx"

// Waits until `text` is on the page (the repository and git operations are async).
const ready = async (s: ReturnType<typeof renderTest>, text: string) => {
  for (let i = 0; i < 60 && !s.sees(text); i++) await s.flush(4)
  return s.sees(text)
}

// A clean repository shows the "No changes" state; editing files lists them with their status letters.
test("dosyalar değişince değişiklik listesi dolar", async () => {
  const s = renderTest(() => <SourceControlLab />)
  expect(await ready(s, "No changes")).toBe(true)
  await s.click("Dosyaları değiştir")
  expect(await ready(s, "yeni.ts")).toBe(true)
  expect(s.sees("notlar.txt")).toBe(true)
  expect(s.sees("eski.txt")).toBe(true)
})

// Two branches change the same line and the merge stops: the banner says how many conflicts are left.
test("çakışma bandı ve çözücü", async () => {
  const s = renderTest(() => <SourceControlLab />)
  await ready(s, "No changes")
  await s.click("Çakışma oluştur")
  expect(await ready(s, "Merging: 1 conflicts left")).toBe(true)
  expect(s.sees("Merge conflicts")).toBe(true)
})

// Stashing puts the work aside: the changes list empties and the Stashes tab counts one entry.
test("rafa kaldırınca değişiklik kalmaz", async () => {
  const s = renderTest(() => <SourceControlLab />)
  await ready(s, "No changes")
  await s.click("İşi rafa kaldır")
  expect(await ready(s, "Everything is committed.")).toBe(true)
  // the tab's name carries its count ("Stashes 1"), so it is found by role and its first word, not by exact text
  const stashes = [...document.querySelectorAll('[role="tab"]')].find((t) => t.textContent!.trim().startsWith("Stashes"))
  await s.click(stashes as Element)
  expect(await ready(s, "On main: yarım iş")).toBe(true)
})
