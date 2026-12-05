// Tests for ContactFormLab. They run in MarchIDE's Tests tab every time you save.
//
// How these tests are written (march/testing):
// - renderTest(() => <ContactFormLab />) mounts the Lab and returns a handle `s`; s.get / s.all look in the whole
//   page, so every selector starts with the Lab's class `.lab-contact`. s.dispose() removes the Lab at the end.
// - s.type(element, text) fills a field; the fields are found by selector inside the Lab (name by its autocomplete,
//   e-mail by its type), so the tests do not depend on the label texts.
// - s.submit(".lab-contact form") sends the form the way the send button does (a submit event).
// - The Lab's onSubmit resolves or rejects at once (no timer); s.wait(…) waits for the thank-you or the Alert.
// To adapt them: copy one test, change what you type or the expected text.
import { test, expect, renderTest } from "march/testing"
import { ContactFormLab } from "./ContactFormLab.tsx"

// The Lab's Toggles: the switch inside the toggle whose text is `name` (a click on the switch itself works in every DOM).
const toggle = (s: { all(sel: string): Element[] }, name: string) =>
  s.all(".lab-contact-root .m-switch-wrap").find((el) => el.textContent?.trim() === name)?.querySelector(".m-switch") ?? name

type Screen = { get(sel: string): Element | null; all(sel: string): Element[]; type(target: string | Element, value: unknown): Promise<Element>; click(target: string | Element): Promise<Element> }
const el = (s: Screen, sel: string) => s.get(`.lab-contact ${sel}`) as Element
// Fills a valid message. The consent box is ticked the way the browser does it (checked, then a change event), which
// works in every DOM, including a headless one where a click does not tick a checkbox.
const fill = async (s: Screen) => {
  await s.type(el(s, "input[autocomplete=name]"), "Ayşe Yılmaz")
  await s.type(el(s, "input[type=email]"), "ayse@ornek.test")
  await s.type(el(s, "textarea"), "Fiyat listesini alabilir miyim?")
  const consent = el(s, "input[type=checkbox]") as HTMLInputElement | null
  if (consent) { consent.checked = true; consent.dispatchEvent(new Event("change", { bubbles: true })) }
}

// Sending an empty form shows our error texts and sends nothing; a bad e-mail gets its own message.
test("alanlar denetlenir", async () => {
  const s = renderTest(() => <ContactFormLab />)
  await s.submit(".lab-contact form")
  await s.flush()
  expect(s.sees("Bu alan zorunlu.")).toBe(true)
  expect(s.sees("En az 12 karakter.")).toBe(true)
  expect(s.sees("Onay kutusunu işaretleyin.")).toBe(true)
  expect(s.sees("gönderilen: 0")).toBe(true)
  await s.type(el(s, "input[type=email]"), "posta-degil")
  await s.submit(".lab-contact form")
  await s.flush()
  expect(s.sees("E-posta adresi geçersiz.")).toBe(true)
  s.dispose()
})

// A valid message with a topic reaches onSubmit and becomes the thank-you; "Yeni mesaj" brings the form back.
test("geçerli mesaj gönderilir", async () => {
  const s = renderTest(() => <ContactFormLab />)
  await s.flush()
  await fill(s)
  await s.click("Destek")
  await s.submit(".lab-contact form")
  await s.wait(() => s.sees("Teşekkürler!"))
  expect(s.sees("gönderilen: 1 · son: Ayşe Yılmaz · ayse@ornek.test · Destek · telefonsuz")).toBe(true)
  await s.click("Yeni mesaj")
  await s.flush()
  expect(s.get(".lab-contact form") === null).toBe(false)
  s.dispose()
})

// A rejected onSubmit shows the Alert with labels.failed and the error's message; nothing is counted as sent.
test("gönderim hatası gösterilir", async () => {
  const s = renderTest(() => <ContactFormLab />)
  await s.click(toggle(s, "Gönderim hata versin"))
  await s.flush()
  await fill(s)
  await s.submit(".lab-contact form")
  await s.wait(() => s.sees("Gönderilemedi."))
  expect(s.sees("Sunucu yanıt vermedi (deneme).")).toBe(true)
  expect(s.sees("gönderilen: 0")).toBe(true)
  s.dispose()
})

// The side panel: the map with the office, our address and the direct links; the toggles remove fields.
test("ofis paneli ve isteğe bağlı alanlar", async () => {
  const s = renderTest(() => <ContactFormLab />)
  await s.flush()
  expect(s.get(".lab-contact .m-map") === null).toBe(false)
  expect(s.sees("Çankaya, Ankara")).toBe(true)
  expect(s.get('.lab-contact [href="mailto:iletisim@ornek.test"]') === null).toBe(false)
  expect(s.get(".lab-contact input[type=tel]") === null).toBe(false)
  await s.click(toggle(s, "Telefon alanı"))
  await s.click(toggle(s, "Onay kutusu"))
  await s.flush()
  expect(s.get(".lab-contact input[type=tel]")).toBe(null)
  expect(s.get(".lab-contact input[type=checkbox]")).toBe(null)
  s.dispose()
})
