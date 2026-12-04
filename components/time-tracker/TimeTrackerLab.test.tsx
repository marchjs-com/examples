import { test, expect, renderTest } from "march/testing"
import { TimeTrackerLab } from "./TimeTrackerLab.tsx"

// Tests for TimeTrackerLab. They run in MarchIDE's Tests tab every time you save.
//
// How these tests are written (march/testing):
// - renderTest(() => <TimeTrackerLab />) mounts the Lab in a fresh root and returns a handle `s`.
// - Queries go through s.container, so they only see this test's copy of the Lab.
// - Day names ("Bugün", "Dün") depend on the date the test runs, so no test checks them: the checks are the entry
//   count, the callbacks, a duration and a project name, which are the same on any day and in any time zone.

type Screen = ReturnType<typeof renderTest>
const q = (s: Screen, sel: string) => s.container.querySelector(sel)

// Proves the drawing of an entry: its day group adds up the hour, and the coloured dot is named by its project.
test("an entry is grouped with its total; the dot is named by the project", () => {
  const s = renderTest(() => <TimeTrackerLab />)
  expect(s.container.querySelectorAll(".lab-tracker .m-time-tracker-entry").length).toBe(1)
  expect(q(s, ".lab-tracker .m-time-tracker-group-total")!.textContent).toBe("1:00:00")
  expect(q(s, '.lab-tracker [data-entry="e1"] .m-time-tracker-dot')!.getAttribute("aria-label")).toBe("Kordon konseri")
})

// Proves start and stop: the start button adds a running entry (bind:entries follows), the same button stops it,
// and onStart / onStop / onChange are called once each time.
test("start opens a running entry, stop closes it; onChange and bind:entries follow", async () => {
  const s = renderTest(() => <TimeTrackerLab />)
  await s.click(q(s, ".lab-tracker .m-time-tracker-go")!)
  expect(q(s, ".lab-count")!.textContent).toBe("2 kayıt")
  expect(q(s, ".lab-last")!.textContent).toBe("başladı")
  expect(q(s, ".lab-tracker .m-time-tracker-entry.is-running")).toBeTruthy()
  await s.click(q(s, ".lab-tracker .m-time-tracker-go")!)
  expect(q(s, ".lab-last")!.textContent).toBe("durdu")
  expect(q(s, ".lab-changes")!.textContent).toBe("2 değişiklik")
  expect(q(s, ".lab-tracker .m-time-tracker-entry.is-running")).toBeFalsy()
})

// Proves manual entries, newId and undo={false}: "Kayıt ekle" adds an entry with our id, and delete removes at once.
test("a manual entry gets our id; with undo off, delete is immediate", async () => {
  const s = renderTest(() => <TimeTrackerLab />)
  await s.click(q(s, ".lab-tracker .m-time-tracker-add")!)
  expect(q(s, ".lab-count")!.textContent).toBe("2 kayıt")
  expect(q(s, '.lab-tracker [data-entry="lab1"]')).toBeTruthy()
  await s.click(q(s, '.lab-tracker [data-entry="e1"] .m-time-tracker-delete')!)
  expect(q(s, ".lab-count")!.textContent).toBe("1 kayıt")
  expect(q(s, ".lab-last")!.textContent).toBe("silindi")
})
