import { test, expect, renderTest } from "march/testing"
import { VideoViewerLab } from "./VideoViewerLab.tsx"

// Tests for VideoViewerLab. They run in the MarchIDE "Tests" tab each time you save.
// What they cover: the monitor region with its own labels, class and onReady; the guides and quality buttons with
// their change events; parts switched off with an overlay; no bar, or a bar of your own.
//
// How the MarchIDE test API works:
// - test(name, fn): one test; fn may be async when it clicks or waits.
// - renderTest(() => <VideoViewerLab />): renders the component off screen and returns a screen driver `s`.
// - s.get(selector) / s.all(selector): querySelector / querySelectorAll inside the rendered component.
// - s.click(target): clicks an element (or a selector), then lets the reactive updates settle (await it).
// - s.type(selector, value): sets the value of an input and fires its input event.
// - s.sees(text) is true when that text is on screen.
// - expect(x).toBe(y), toContain, toBeTruthy, toBeFalsy...: the assertions, as in Jest or Vitest.
// The selectors combine the lab-* wrapper classes of VideoViewerLab.tsx with VideoViewer's own m-vv-* classes.

// Proves the monitor: a region named by labels.region, the picture is an img named after the project, the play button
// uses labels.play, the class reaches the root and onReady ran.
test("monitör: adlı bölge, resim, kendi etiketler, class, onReady", async () => {
  const s = renderTest(() => <VideoViewerLab />)
  await s.flush()
  const root = s.get(".lab-main .m-vv")!
  expect(root.getAttribute("role")).toBe("region")
  expect(root.getAttribute("aria-label")).toBe("Lab monitörü")
  expect(root.classList.contains("my-viewer")).toBe(true)
  expect(s.get(".lab-main canvas")!.getAttribute("aria-label")).toBe("Lab filmi")
  expect(s.get(".lab-main .m-vv-play")!.getAttribute("aria-label")).toBe("Başlat")
  expect(s.sees("hazır")).toBe(true)
})

// Proves the toggles: guides start on "thirds" (shown), the guides button hides them and onGuideModeChange reports
// "none"; the quality button turns proxy off and onProxyChange reports it.
test("kılavuz ve kalite düğmeleri durumu değiştirir ve bildirir", async () => {
  const s = renderTest(() => <VideoViewerLab />)
  expect((s.get(".lab-main .m-vv-guides") as HTMLElement).hidden).toBe(false)
  await s.click(".lab-main .m-vv-guides-btn")
  expect((s.get(".lab-main .m-vv-guides") as HTMLElement).hidden).toBe(true)
  expect(s.sees("kılavuz none")).toBe(true)
  expect(s.get(".lab-main .m-vv-quality")!.getAttribute("aria-pressed")).toBe("true")
  await s.click(".lab-main .m-vv-quality")
  expect(s.get(".lab-main .m-vv-quality")!.getAttribute("aria-pressed")).toBe("false")
  expect(s.sees("vekil kapalı")).toBe(true)
})

// Proves parts switch off: no timecode, guides, quality, zoom or loop buttons; the stage is 9:16; the overlay is drawn.
test("parçalar kapalı, 9:16 sahne, overlay", async () => {
  const s = renderTest(() => <VideoViewerLab />)
  await s.flush()
  expect(s.get(".lab-parts .m-vv-tc")).toBeFalsy()
  for (const c of ["m-vv-guides-btn", "m-vv-quality", "m-vv-zoom", "m-vv-loop"]) expect(s.get(`.lab-parts .${c}`)).toBeFalsy()
  expect((s.get(".lab-parts .m-vv") as HTMLElement).style.getPropertyValue("--m-vv-stage-aspect")).toBe("0.5625")
  expect(s.get(".lab-parts .m-vv-overlay .my-overlay")!.textContent).toBe("30 fps")
})

// Proves the controls prop: false leaves no bar; a function draws your own bar inside the viewer.
test("denetimler: yok ya da kendi çubuğunuz", async () => {
  const s = renderTest(() => <VideoViewerLab />)
  expect(s.get(".lab-bare .m-vv-bar")).toBeFalsy()
  expect(s.get(".lab-own .m-vv-bar.is-own .my-step")).toBeTruthy()
})
