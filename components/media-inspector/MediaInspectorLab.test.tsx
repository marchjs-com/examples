// Tests for MediaInspectorLab. They run in MarchIDE's Tests tab every time you save.
//
// How these tests are written (march/testing):
// - renderTest(() => <MediaInspectorLab />) mounts the component in a fresh, isolated root and returns a handle `s`.
// - s.get(selector) finds one element (or null); s.sees(text) reads the visible text; s.click(target) acts like a user
//   (a target is a visible text, a selector or an element) and waits for the view to update, so tests that interact are
//   async.
// - s.wait(fn) waits until fn() is truthy; the codec chip appears after the first sample, so the test waits for it.
// - The tests check what a user or a screen reader can see (the region's name, the order of the tiles, the visible
//   texts), not internal state, so they keep passing when the component's internals change.
// To adapt them: copy one test, change the selector or the expected text.
import { test, expect, renderTest } from "march/testing"
import { MediaInspectorLab } from "./MediaInspectorLab.tsx"

// The overlay is a region named with the Lab's own title, its tiles come in exactly the order of the `fields` prop, and
// a label of your own ("fps") replaces the built-in name.
test("katman kendi başlığıyla görünür; karolar verilen sırada", () => {
  const s = renderTest(() => <MediaInspectorLab />)
  expect(s.get(".lab-minsp")?.getAttribute("aria-label")).toBe("Lab istatistik")
  const order = [...(s.get(".lab-minsp")?.querySelectorAll(".m-minsp-tile") ?? [])].map((t) => t.getAttribute("data-field"))
  expect(order.join(",")).toBe("fps,resolution,rendered,codec,frames,network,ready,volume")
  expect(s.sees("Kare hızı")).toBe(true)
})

// The close button (with the Lab's own text) hides the overlay and onOpenChange ran once, which the Lab counts.
test("Gizle düğmesi katmanı kapatır, onOpenChange sayılır", async () => {
  const s = renderTest(() => <MediaInspectorLab />)
  await s.click("Gizle")
  expect(s.get(".lab-minsp")?.hasAttribute("hidden")).toBe(true)
  expect(s.sees("Aç/kapa: 1")).toBe(true)
})

// The codec chip reads the type given to the sampler (VP8 in a WebM container); the small panel, which was given a
// shared sampler and turned the header and graphs off, shows neither.
test("kodek çipi verilen türü okur; küçük panel paylaşılan örnekleyiciyi gösterir", async () => {
  const s = renderTest(() => <MediaInspectorLab />)
  await s.wait(() => !!s.get(".lab-minsp .m-minsp-codec"))
  expect(s.get(".lab-minsp .m-minsp-codec")?.textContent).toBe("VP8 · WebM")
  expect(s.get(".lab-minsp-small .m-minsp-head-row")).toBe(null)
  expect(s.get(".lab-minsp-small .m-minsp-graph")).toBe(null)
})
