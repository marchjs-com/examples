// Tests for ConsentEmbedLab. They run in MarchIDE's Tests tab every time you save.
//
// How these tests are written (march/testing):
// - renderTest(() => <ConsentEmbedLab />) mounts the Lab in a fresh, isolated root and returns a handle `s`.
// - s.click("text") clicks the element that shows that text, like a user, and waits for the view to update;
//   s.flush() lets pending updates settle.
// - s.get(selector) returns an element; s.sees(text) says whether the page shows a text.
// - The region gets the Lab's class `lab-ce`; the frame is an `iframe` inside it, created only after consent. The
//   tests check what reaches the page: no frame before the click, a frame (with its title) after it.
// To adapt them: copy one test, change the button you click or the expected text.
import { test, expect, renderTest } from "march/testing"
import { ConsentEmbedLab } from "./ConsentEmbedLab.tsx"

// Nothing is framed before the click; the load button (labels.load) creates the frame and runs onActivate("frame").
test("tıklamadan çerçeve yok, yükle düğmesiyle çerçeve gelir", async () => {
  const s = renderTest(() => <ConsentEmbedLab />)
  expect(s.get(".lab-ce iframe")).toBe(null)
  await s.click("Sayfayı yükle")
  await s.flush()
  expect(s.get(".lab-ce iframe")?.getAttribute("title")).toBe("Örnek sayfa")
  expect(s.sees("etkinleşme: frame")).toBe(true)
})

// The card explains itself before loading: the region is named by the title and the load button is described by the
// notice.
test("kart yüklemenin anlamını anlatır", async () => {
  const s = renderTest(() => <ConsentEmbedLab />)
  expect(s.get(".lab-ce")?.getAttribute("aria-label")).toBe("Örnek sayfa")
  const id = s.get(".lab-ce .m-cembed-load")?.getAttribute("aria-describedby")
  expect(s.get(`#${id}`)?.textContent).toContain("Bu sayfayı yüklemek yalnızca bu siteye istek gönderir.")
})

// An address that is neither https nor this site's page is never framed: the card says so (labels.invalid).
test("güvensiz adres gömülmez", async () => {
  const s = renderTest(() => <ConsentEmbedLab />)
  await s.click("Güvensiz adres dene")
  await s.flush()
  expect(s.sees("Bu adres gömülemez")).toBe(true)
  expect(s.sees("embedSrc: geçersiz")).toBe(true)
  expect(s.get(".lab-ce iframe")).toBe(null)
})

// consent="always": the app already has consent, so the frame loads without a click.
test("onay her zaman ise çerçeve kendiliğinden yüklenir", async () => {
  const s = renderTest(() => <ConsentEmbedLab />)
  await s.click("Onay: ask")
  await s.flush(4)
  expect(s.get(".lab-ce iframe")).not.toBe(null)
})
