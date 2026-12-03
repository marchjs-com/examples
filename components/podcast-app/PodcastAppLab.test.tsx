import { test, expect, renderTest } from "march/testing"
import { PodcastAppLab } from "./PodcastAppLab.tsx"

// Tests for PodcastAppLab. They run in the MarchIDE "Tests" tab each time you save.
// What they cover: the library of shows, opening a show, search, the trimmed show page with a custom row, and the
// custom header.
//
// How the MarchIDE test API works:
// - test(name, fn): one test; fn may be async when it clicks or waits.
// - renderTest(() => <PodcastAppLab />): renders the component off screen and returns a screen driver `s`.
// - s.get(selector) / s.all(selector): querySelector / querySelectorAll inside the rendered component.
// - s.click(target): clicks an element (a selector or its text), then lets the reactive updates settle (await it).
// - s.flush(n): lets pending reactive and timer work finish (n rounds); use it after render for lazily built parts.
// - s.sees(text): true when that text is on screen.
// - expect(x).toBe(y), toContain, toBeTruthy…: the assertions, as in Jest or Vitest.
// The selectors combine the lab-* wrapper classes of PodcastAppLab.tsx with the app's own hooks (m-pod-…).

// Proves the library page: the region label comes from `labels`, both shows have a tile, and the state line counts them.
test("kütüphane: iki program kutusu, bölge adı labels'tan", async () => {
  const s = renderTest(() => <PodcastAppLab />)
  await s.flush()
  expect(s.get(".lab-app")!.getAttribute("aria-label")).toBe("Lab podcast")
  expect(s.all(".lab-app .m-pod-show-tile").length).toBe(2)
  expect(s.get(".lab-state")!.textContent).toContain("2 program")
})

// Proves navigation: clicking a show opens its page (heading with the show title, onNavigate writes "show" to the state
// line) and its three episodes are listed.
test("programa tıklayınca program sayfası açılır; onNavigate yazılır", async () => {
  const s = renderTest(() => <PodcastAppLab />)
  await s.flush()
  await s.click(".lab-app .m-pod-show-tile")
  await s.flush(2)
  expect(s.get(".lab-app .m-pod-heading")!.textContent).toBe("Lab Radyosu")
  expect(s.all(".lab-app .m-pod-ep").length).toBe(3)
  expect(s.get(".lab-state")!.textContent).toContain("show")
})

// Proves the search box on the show page: typing narrows the list to the matching episode.
test("arama bölümleri süzer", async () => {
  const s = renderTest(() => <PodcastAppLab />)
  await s.flush()
  await s.click(".lab-app .m-pod-show-tile")
  await s.flush(2)
  const input = s.get(".lab-app .m-pod-search input") as HTMLInputElement
  input.value = "ikinci"
  input.dispatchEvent(new Event("input", { bubbles: true }))
  await s.flush(2)
  expect(s.all(".lab-app .m-pod-ep").length).toBe(1)
  expect(s.get(".lab-app .m-pod-ep")!.textContent).toContain("İkinci bölüm")
})

// Proves the trimmed page: no search box, no top bar, no mini player; the custom rows are listed with sort="oldest",
// so the oldest episode comes first.
test("sade program sayfası: kontroller yok, kendi satır, en eski önce", async () => {
  const s = renderTest(() => <PodcastAppLab />)
  await s.flush(3)
  expect(s.get(".lab-trim .m-pod-search")).toBe(null)
  expect(s.get(".lab-trim .m-pod-bar")).toBe(null)
  expect(s.get(".lab-trim .m-pod-mini")).toBe(null)
  const rows = s.all(".lab-trim .lab-row")
  expect(rows.length).toBe(3)
  expect(rows[0]!.textContent).toBe("Birinci bölüm")
})

// Proves the custom header: it replaces the bar, shows the current page name from view(), and back() returns to the
// library after the show's tile was opened.
test("kendi üst çubuk: sayfa adını view() ile gösterir", async () => {
  const s = renderTest(() => <PodcastAppLab />)
  await s.flush(3)
  expect(s.get(".lab-custom .lab-page")!.textContent).toBe("shows")
  await s.click(".lab-custom .m-pod-show-tile")
  await s.flush(2)
  expect(s.get(".lab-custom .lab-page")!.textContent).toBe("show")
  await s.click(".lab-custom .lab-back")
  await s.flush(2)
  expect(s.get(".lab-custom .lab-page")!.textContent).toBe("shows")
})
