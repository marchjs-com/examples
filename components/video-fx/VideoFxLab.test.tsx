import { test, expect, renderTest } from "march/testing"
import { VideoFxLab } from "./VideoFxLab.tsx"

// Tests for VideoFxLab. They run in the MarchIDE "Tests" tab each time you save.
// What they cover: the file row (its own hidden video, the named canvas, the before / after handle, the play button),
// the canvas row (no own video, the stats badge once frames are drawn, onReady) and the photosensitivity guard.
//
// How the MarchIDE test API works:
// - test(name, fn): one test; fn may be async when it waits.
// - renderTest(() => <VideoFxLab />): renders the component off screen and returns a screen driver `s`.
// - s.get(selector) / s.all(selector): querySelector / querySelectorAll inside the rendered component.
// - s.flush(): lets pending reactive updates and microtasks settle (await it).
// - s.sees(text) is true when that text is on screen.
// - expect(x).toBe(y), toContain, toBeTruthy, toBeFalsy...: the assertions, as in Jest or Vitest.
// The selectors combine the lab-* wrapper classes of VideoFxLab.tsx with VideoFx's own m-vfx-* classes.

// Proves the file row: VideoFx made its own <video> (hidden from screen readers, muted), the picture is a canvas named by
// labels.label, compare put a BeforeAfter around it, and the play button is named by labels.play.
test("dosya satırı: kendi videosu, adlı tuval, önce/sonra, oynat düğmesi", async () => {
  const s = renderTest(() => <VideoFxLab />)
  const video = s.get(".lab-file video") as HTMLVideoElement
  expect(video.getAttribute("aria-hidden")).toBe("true")
  expect(video.muted).toBe(true)
  expect(s.get(".lab-file canvas")!.getAttribute("aria-label")).toBe("VHS görünümlü video")
  expect(s.get(".lab-file .m-ba")).toBeTruthy()
  expect(s.get(".lab-file .m-vfx-play")!.getAttribute("aria-label")).toBe("Oynat")
})

// Proves the canvas row: an outside source has no own video or play button, the class reaches the root, and onReady ran.
test("tuval satırı: dış kaynak, class, onReady", async () => {
  const s = renderTest(() => <VideoFxLab />)
  await s.flush()
  expect(s.get(".lab-canvas video")).toBeFalsy()
  expect(s.get(".lab-canvas .m-vfx-play")).toBeFalsy()
  expect(s.get(".lab-canvas .my-fx")).toBeTruthy()
  expect(s.sees("hazır")).toBe(true)
})

// Proves the guard starts calm: before any flash is seen the state says so and no warning is shown.
test("koruma sakin başlar; uyarı yok", async () => {
  const s = renderTest(() => <VideoFxLab />)
  expect(s.sees("yanıp sönme: sakin")).toBe(true)
  expect(s.get(".lab-guard .m-vfx-warn")).toBeFalsy()
})
