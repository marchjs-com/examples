// Tests for SizeTargetLab. They run in MarchIDE's Tests tab every time you save.
//
// How these tests are written (march/testing):
// - renderTest(() => <SizeTargetLab />) mounts the component in a fresh, isolated root and returns a handle `s`.
// - s.get(selector) finds one element (or null); s.sees(text) reads the visible text; s.click(target) acts like a user
//   (a target is a visible text, a selector or an element) and waits for the view to update, so tests that interact
//   are async; s.wait(fn) waits until fn() is truthy.
// - The tests check what a user or a screen reader can see (the meter, the button texts, the Lab's log), not internal
//   state, so they keep passing when the component's internals change.
// To adapt them: copy one test, change the selector or the expected text.
import { test, expect, renderTest } from "march/testing"
import { SizeTargetLab } from "./SizeTargetLab.tsx"

// The root carries the Lab's class and its own title, the gauge is a meter, and the Lab's presets are offered.
test("kendi başlık, ölçer ve hazır ayarlar", () => {
  const s = renderTest(() => <SizeTargetLab />)
  expect(s.get(".lab-size")?.getAttribute("aria-label")).toBe("Eki küçült")
  expect(s.get(".lab-size [role=meter]")).toBeTruthy()
  expect(s.sees("Forum eki")).toBe(true)
})

// The 1 MB file is over the 300 KB target; Küçült runs the Lab's compressor and onDone writes the result into the log.
test("Küçült: kendi sıkıştırıcı çalışır, onDone sonucu verir", async () => {
  const s = renderTest(() => <SizeTargetLab />)
  await s.click(".m-sizet-go")
  await s.wait(() => s.get(".lab-log")?.textContent !== "—")
  expect(s.get(".lab-log")?.textContent).toBe("bitti: 410 KB, sığmadı")
})

// With a library given, the result offers "Save to library"; pressing it calls library.add once.
test("kitaplığa kaydet library.add'i çağırır", async () => {
  const s = renderTest(() => <SizeTargetLab />)
  await s.click(".m-sizet-go")
  await s.wait(() => s.get(".m-sizet-save"))
  await s.click(".m-sizet-save")
  await s.wait(() => s.sees("Kitaplıkta 1"))
  expect(s.sees("Kitaplıkta 1")).toBe(true)
})
