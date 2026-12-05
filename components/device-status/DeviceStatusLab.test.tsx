// Tests for DeviceStatusLab. They run in MarchIDE's Tests tab every time you save.
//
// How these tests are written (march/testing):
// - renderTest(() => <DeviceStatusLab />) mounts the Lab in a fresh, isolated root and returns a handle `s`.
// - s.get(selector) returns an element (scoped here with the Lab's classes: .lab-full, .lab-battery-only…);
//   s.click("text") clicks the control with that text or accessible name and waits for the view to update.
// - The Lab feeds DeviceStatus its own battery and connection, so the tests never depend on the real device (the CI
//   browser may have no battery and no connection info at all).
// - s.dispose() at the end removes the Lab, so the next test starts on an empty page.
// To adapt them: copy one test, change the button you click or the expected text.
import { test, expect, renderTest } from "march/testing"
import { DeviceStatusLab } from "./DeviceStatusLab.tsx"

// The detail list shows our connection name, speed and latency with our labels; the bars say 3 for 4G.
test("ayrıntılı liste: ad, hız ve gecikme", async () => {
  const s = renderTest(() => <DeviceStatusLab />)
  const root = s.get(".lab-dstat .lab-full")!
  expect(root.getAttribute("role")).toBe("group")
  expect(root.textContent).toContain("İndirme hızı")
  expect(root.textContent).toContain("≈ 12 Mbit/s")
  expect(root.textContent).toContain("60 ms")
  expect(root.querySelector(".m-dstat-name")!.textContent).toBe("4G")
  expect(s.get(".lab-dstat .lab-bars")!.textContent).toBe("Çubuk sayısı: 3")
  s.dispose()
})

// Offline: the name says so in words (our labels.offline), the root gets is-offline and the bars drop to 0.
test("çevrimdışı olunca yazıyla söyler", async () => {
  const s = renderTest(() => <DeviceStatusLab />)
  await s.click("Çevrimiçi")
  await s.flush()
  const root = s.get(".lab-dstat .lab-full")!
  expect(root.classList.contains("is-offline")).toBe(true)
  expect(root.querySelector(".m-dstat-name")!.textContent).toBe("Bağlantı yok")
  expect(s.get(".lab-dstat .lab-bars")!.textContent).toBe("Çubuk sayısı: 0")
  s.dispose()
})

// battery={null}: "unknown", never a guess; show={["battery"]} draws no network part.
test("bilinmeyen pil ve yalnız pil gösterimi", async () => {
  const s = renderTest(() => <DeviceStatusLab />)
  expect(s.get(".lab-dstat .lab-battery-only .m-dstat-net")).toBe(null)
  expect(s.get(".lab-dstat .lab-battery-only .m-dstat-bat.is-unknown")).toBe(null)
  await s.click("Pili bilinmez yap")
  await s.flush()
  expect(s.get(".lab-dstat .lab-battery-only .m-dstat-bat.is-unknown")).toBeTruthy()
  expect(s.get(".lab-dstat .lab-full")!.textContent).toContain("Bilinmiyor")
  s.dispose()
})
