// Tests for LiveCursorsLab. They run in MarchIDE's Tests tab every time you save.
//
// How these tests are written (march/testing):
// - renderTest(() => <LiveCursorsLab />) mounts the component in a fresh, isolated root and returns a handle `s`.
// - s.get("selector") finds an element; s.click(element) clicks like a user and waits until the view has updated.
// - The cursor layer is decorative, so these tests look at its parts (our own tag and pointer) and the api's ids.
import { test, expect, renderTest } from "march/testing"
import { LiveCursorsLab } from "./LiveCursorsLab.tsx"

// The cursor from `cursors` is drawn with our own tag and pointer, in a hidden (aria-hidden) layer.
test("veriden gelen imleç kendi etiketiyle çizilir", () => {
  const s = renderTest(() => <LiveCursorsLab />)
  expect(s.get(".lab-cursors")?.getAttribute("aria-hidden")).toBe("true")
  expect(s.get(".lab-tag")?.textContent).toBe("Sabit")
  expect(s.get(".lab-dot")).toBeTruthy()
})

// The api adds a cursor by id; ids() lists it next to the one from data.
test("api ile imleç eklenir", async () => {
  const s = renderTest(() => <LiveCursorsLab />)
  await s.click(s.get(".lab-add")!)
  expect(s.get(".lab-ids")?.textContent).toContain("x")
  expect(s.get(".lab-ids")?.textContent).toContain("fixed")
})
