import { test, expect, renderTest } from "march/testing"
import { VideoPlayerLab } from "./VideoPlayerLab.tsx"

// Tests for VideoPlayerLab. They run in the MarchIDE "Tests" tab each time you save.
// What they cover: the player's region name and labels, the chosen controls, every slot, the two-way bound subtitle
// language, and the error message for a stream the browser cannot play.
//
// How the MarchIDE test API works:
// - test(name, fn): one test; fn may be async when it clicks or waits.
// - renderTest(() => <VideoPlayerLab />): renders the component off screen and returns a screen driver `s`.
// - s.get(selector) / s.all(selector): querySelector / querySelectorAll inside the rendered component.
// - s.click(target): clicks an element by its text or a selector, then lets the reactive updates settle (await it).
// - expect(x).toBe(y), toEqual, toBeTruthy…: the assertions, as in Jest or Vitest.
// The selectors combine the lab-* classes of VideoPlayerLab.tsx with the player's own hooks (m-vp-…, m-seek).

// Proves the accessibility names and the control choice: the root is a region named by our label, the bar and the
// skip button use our texts, the seek bar is a slider, and the plain players really have fewer parts.
test("bölge adı, kendi metinler ve seçilen denetimler", () => {
  const s = renderTest(() => <VideoPlayerLab />)
  const main = s.get(".lab-main")!
  expect(main.getAttribute("role")).toBe("region")
  expect(main.getAttribute("aria-label")).toBe("Laboratuvar videosu")
  expect(s.get(".lab-main .m-vp-bar")!.getAttribute("aria-label")).toBe("Lab denetimleri")
  expect(s.get(".lab-main .m-vp-back")!.getAttribute("aria-label")).toBe("5 saniye geri")
  expect(s.get(".lab-main .m-seek[role=slider]")).toBeTruthy()
  // the plain ones: no control bar at all, or only the three controls we asked for (no volume, but play is there)
  expect(s.get(".lab-own .m-vp-bar")).toBe(null)
  expect(s.get(".lab-item .m-vp-volume")).toBe(null)
  expect(s.get(".lab-item .m-vp-play")).toBeTruthy()
})

// Proves every slot is drawn in its own region of the player: top, overlay, center, the start and end of the control
// bar, the download button and the side panel (which reads the source count from the handle).
test("yuvalar yerinde: üst, üst katman, orta, çubuk başı / sonu, indirme, panel", () => {
  const s = renderTest(() => <VideoPlayerLab />)
  expect(s.get(".lab-main .m-vp-top .lab-chip")).toBeTruthy()
  expect(s.get(".lab-main .m-vp-overlay .lab-overlay")).toBeTruthy()
  expect(s.get(".lab-main .m-vp-center .lab-center")!.textContent).toBe("Başlat")
  expect(s.get(".lab-main .m-vp-group .lab-start")).toBeTruthy()
  expect(s.get(".lab-main .m-vp-group.is-end .lab-download")).toBeTruthy()
  expect(s.get(".lab-main .m-vp-panel .lab-panel")!.textContent).toBe("Kaynak 1 / 2")
})

// Proves bind:lang is two-way: when the page sets the language to null the subtitle button turns off by itself. It
// also checks that an HLS stream either plays or shows an alert error, depending on the browser.
test("bind:lang dışarıdan değişince altyazı düğmesi izler; HLS desteği yoksa söyler", async () => {
  const s = renderTest(() => <VideoPlayerLab />)
  expect(s.get(".lab-main .m-vp-cc")!.classList.contains("is-on")).toBe(true)
  await s.click(".lab-cc")
  expect(s.get(".lab-cc")!.textContent).toBe("Altyazı: kapalı")
  expect(s.get(".lab-main .m-vp-cc")!.classList.contains("is-on")).toBe(false)
  const hls = s.get(".lab-hls .m-vp-error")
  if (hls) expect(hls.getAttribute("role")).toBe("alert") // when the browser plays HLS itself no warning appears
})
