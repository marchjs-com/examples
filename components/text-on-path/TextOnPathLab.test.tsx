// Tests for TextOnPathLab. They run in MarchIDE's Tests tab every time you save.
//
// How these tests are written (march/testing):
// - renderTest(() => <TextOnPathLab />) mounts the Lab in a fresh, isolated root and returns a handle `s`.
// - s.click("text") clicks the element that shows that text, like a user, and waits for the view to update;
//   s.flush() lets pending updates settle.
// - s.get(selector) returns an element; s.sees(text) says whether the page shows a text.
// - The root gets the Lab's class `lab-tp`, a class per shape (`m-tpath-circle`, `m-tpath-custom`…) and the role
//   "img" with the label as its name; the path is `.m-tpath-guide` and gets `is-shown` with showPath.
// To adapt them: copy one test, change the button you click or the expected text.
import { test, expect, renderTest } from "march/testing"
import { TextOnPathLab } from "./TextOnPathLab.tsx"

// A screen reader meets one image with one name (`label`), not a string of curved letters.
test("yazı tek bir görsel olarak adlandırılır", async () => {
  const s = renderTest(() => <TextOnPathLab />)
  const root = s.get(".lab-tp")
  expect(root?.getAttribute("role")).toBe("img")
  expect(root?.getAttribute("aria-label")).toBe("Laboratuvar yazısı yol üzerinde")
})

// showPath draws the path as a dashed guide.
test("yolu göster kılavuz çizgiyi açar", async () => {
  const s = renderTest(() => <TextOnPathLab />)
  expect(s.get(".lab-tp .m-tpath-guide")?.classList.contains("is-shown")).toBe(false)
  await s.click("Yolu göster")
  await s.flush()
  expect(s.get(".lab-tp .m-tpath-guide")?.classList.contains("is-shown")).toBe(true)
})

// On the circle the words are repeated with the separator to fill the ring.
test("dairede yazı ayraçla tekrarlanır", async () => {
  const s = renderTest(() => <TextOnPathLab />)
  await s.click("Şekil: yay")
  await s.click("Şekil: dalga")
  await s.flush()
  expect(s.get(".lab-tp")?.classList.contains("m-tpath-circle")).toBe(true)
  expect(s.get(".lab-tp .m-tpath-text")?.textContent).toContain("✦")
})

// Your own path data is drawn as given.
test("kendi yol verisi aynen çizilir", async () => {
  const s = renderTest(() => <TextOnPathLab />)
  for (const name of ["Şekil: yay", "Şekil: dalga", "Şekil: daire", "Şekil: çizgi"]) await s.click(name)
  await s.flush()
  expect(s.get(".lab-tp")?.classList.contains("m-tpath-custom")).toBe(true)
  expect(s.get(".lab-tp .m-tpath-guide")?.getAttribute("d")).toBe("M 10 150 C 120 20 280 180 390 40")
})
