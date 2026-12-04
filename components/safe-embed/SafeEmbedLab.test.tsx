// Tests for SafeEmbedLab. They run in MarchIDE's Tests tab every time you save.
//
// How these tests are written (march/testing):
// - renderTest(() => <SafeEmbedLab />) mounts the component in a fresh, isolated root and returns a handle `s`.
// - s.get(selector) finds one element (or null); s.queryAll(selector) finds all of them; s.sees(text) reads the
//   visible text; s.click(target) acts like a user (a target is a visible text, a selector or an element) and waits for
//   the view to update, so tests that interact are async.
// - The tests check what a user or a screen reader can see (roles, aria attributes, visible text, the frame's address),
//   not internal state, so they keep passing when the component's internals change.
// - No test plays a real video: they only check the first step (nothing loaded) and the address the frame would use.
// To adapt them: copy one test, change the selector or the expected text.
import { test, expect, renderTest } from "march/testing"
import { SafeEmbedLab } from "./SafeEmbedLab.tsx"

// Step one loads nothing from the video site: there is no frame at all, the Play button's accessible name says which
// video and from where, and the notice is on the page.
test("ilk adımda video sitesinden hiçbir şey yüklenmez: çerçeve yok, Oynat düğmesi videoyu ve yerini söyler", () => {
  const s = renderTest(() => <SafeEmbedLab />)
  expect(s.queryAll("iframe").length).toBe(0)
  expect(s.get(".lab-main .m-embed-play")!.getAttribute("aria-label")).toContain("Big Buck Bunny")
  expect(s.get(".lab-main .m-embed-notice")).toBeTruthy()
})

// After Play the frame is created on the privacy host, the start time and the captions flag are in the address, and
// onActivate wrote its event to the log.
test("Oynat'a basınca oynatıcı gizlilik adresinde açılır, başlangıç ve altyazı adreste", async () => {
  const s = renderTest(() => <SafeEmbedLab />)
  await s.click(".lab-main .m-embed-play")
  const src = s.get(".lab-main iframe")!.getAttribute("src")!
  expect(src.startsWith("https://www.youtube-nocookie.com/embed/aqz-KE-bpKQ")).toBe(true)
  expect(src).toContain("start=30")
  expect(src).toContain("cc_load_policy=1")
  expect(s.get(".lab-log")!.textContent).toContain("başladı (frame)")
})

// consent="remember" adds its box; poster={false} / notice={false} remove their parts; a link that is not a video
// shows the Lab's own invalid message.
test("hatırla kipinde kutu çıkar; afiş ve uyarı kapatılabilir; video olmayan bağlantı söylenir", () => {
  const s = renderTest(() => <SafeEmbedLab />)
  expect(s.get(".lab-vimeo .m-embed-remember")).toBeTruthy()
  expect(s.get(".lab-square .m-embed-plain")).toBeTruthy()
  expect(s.get(".lab-square .m-embed-notice")).toBeFalsy()
  expect(s.get(".lab-bad .m-embed-msg")!.textContent).toBe("Bu bir video bağlantısı değil")
})

// fallback="link" shows a button to the site (with the Lab's own text) instead of a player, and a node given as
// `poster` is rendered as the poster.
test("fallback=link oynatıcı yerine siteye giden düğme gösterir; kendi afiş düğümü yerinde", () => {
  const s = renderTest(() => <SafeEmbedLab />)
  expect(s.get(".lab-link .m-embed-open")!.textContent).toContain("Vimeo sitesinde izle")
  expect(s.get(".lab-link .lab-own-poster")!.textContent).toBe("Kendi afişim")
})
