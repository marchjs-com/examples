import { test, expect, renderTest } from "march/testing"
import { MapViewLab } from "./MapViewLab.tsx"

// Tests for MapViewLab. They run in MarchIDE's Tests tab every time you save.
//
// How these tests are written (march/testing):
// - renderTest(() => <MapViewLab />) mounts the Lab in a fresh root and returns a handle `s`.
// - Queries go through s.container, so they only see this test's copy of the Lab.
// - They check what a user or a screen reader can observe: the map's name, the named buttons, the markers (buttons
//   named by their label, aria-pressed when selected) and the drawing state. Nothing is fetched: the tiles are drawn.

type Screen = ReturnType<typeof renderTest>
const q = (s: Screen, sel: string) => s.container.querySelector(sel)

// Proves the names: the map (role="application") carries our label and the controls carry our button names.
test("the map and its controls carry our names", () => {
  const s = renderTest(() => <MapViewLab />)
  expect(q(s, ".lab-map")!.getAttribute("role")).toBe("application")
  expect(q(s, ".lab-map")!.getAttribute("aria-label")).toBe("Laboratuvar haritası")
  expect(q(s, '.lab-map [aria-label="Yaklaş"]')).toBeTruthy()
  expect(q(s, '.lab-map [aria-label="Neredeyim?"]')).toBeTruthy()
})

// Proves markers: each is a button named by its label; renderMarker draws our content, a marker's own render wins.
test("markers are named buttons with our content", () => {
  const s = renderTest(() => <MapViewLab />)
  expect(q(s, '.lab-map .m-map-marker[aria-label="Kordon"]')).toBeTruthy()
  expect(q(s, '.lab-map .m-map-marker[aria-label="Kordon"] .lab-pin')!.textContent!.replace(/\s+/g, " ").trim()).toBe("● Kordon")
  expect(q(s, ".lab-map .lab-own")).toBeTruthy()
})

// Proves selection: a press selects the marker (aria-pressed), bind:selected writes its id and onMarkerSelect fires.
test("pressing a marker selects it", async () => {
  const s = renderTest(() => <MapViewLab />)
  await s.click(q(s, '.lab-map .m-map-marker[aria-label="Alsancak"]')!)
  await s.flush()
  expect(q(s, '.lab-map .m-map-marker[aria-label="Alsancak"]')!.getAttribute("aria-pressed")).toBe("true")
  expect(q(s, ".lab-log")!.textContent).toContain("seçili: b")
  expect(q(s, ".lab-log")!.textContent).toContain("Alsancak seçildi")
})

// Proves the draw prop: setting a tool puts the map in drawing mode; clearing it ends drawing.
test("the draw button turns the polygon tool on and off", async () => {
  const s = renderTest(() => <MapViewLab />)
  await s.click(q(s, ".lab-draw")!)
  expect(q(s, ".lab-map")!.classList.contains("is-drawing")).toBe(true)
  expect(q(s, ".lab-draw")!.textContent).toContain("Çizimi bitir")
  await s.click(q(s, ".lab-draw")!)
  expect(q(s, ".lab-map")!.classList.contains("is-drawing")).toBe(false)
})
