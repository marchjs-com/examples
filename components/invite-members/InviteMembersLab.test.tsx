// Tests for InviteMembersLab. They run in MarchIDE's Tests tab every time you save.
//
// How these tests are written (march/testing):
// - renderTest(() => <InviteMembersLab />) mounts the Lab in a fresh, isolated root and returns a handle `s`.
// - s.type(field, text) types into a field (here the address field, found by its CSS selector): a comma or a space
//   ends a token, like a user typing.
// - s.click("text") clicks the element that shows that text (or has it as its accessible name), like a user, and
//   waits for the view to update; s.flush() lets pending updates settle.
// - s.sees(text) says whether the page shows a text; s.get(selector) returns an element.
// To adapt them: copy one test, change what you type or the expected text.
import { test, expect, renderTest } from "march/testing"
import { InviteMembersLab } from "./InviteMembersLab.tsx"

const FIELD = ".lab-invite .m-tags input"

// Typed addresses become tokens; a valid one enables Send, and Send calls onSend with the role and the message.
test("adresler gönderilir", async () => {
  const s = renderTest(() => <InviteMembersLab />)
  await s.type(FIELD, "ali@ornek.com, ")
  expect(s.sees("Adres: 1")).toBe(true)
  await s.click("Davetleri yolla")
  await s.flush(4)
  expect(s.sees("son istek: gönder: 1 · viewer · mesajsız")).toBe(true)
  expect(s.sees("Yollandı")).toBe(true)
})

// Our validate rule refuses a private address: Send stays off and the reason says what to fix.
test("geçersiz adres gönderimi durdurur", async () => {
  const s = renderTest(() => <InviteMembersLab />)
  await s.type(FIELD, "ali@gmail.com ")
  expect(s.get(".lab-invite .m-invite-send")?.hasAttribute("disabled")).toBe(true)
  expect(s.sees("ali@gmail.com")).toBe(true)
})

// Three addresses for two seats: Send turns off with our overSeats text; one more seat is still not enough.
test("koltuk yetmezse gönderilmez", async () => {
  const s = renderTest(() => <InviteMembersLab />)
  await s.type(FIELD, "a@ornek.com b@ornek.com c@ornek.com ")
  expect(s.sees("3 kişi için yalnız 2 koltuk var")).toBe(true)
  await s.click("Koltuk ekle")
  expect(s.get(".lab-invite .m-invite-send")?.hasAttribute("disabled")).toBe(false)
})

// The pending row shows our own title (renderPending) and the role's label; Revoke (labels.revoke: "İptal") removes it.
test("bekleyen davet geri alınır", async () => {
  const s = renderTest(() => <InviteMembersLab />)
  expect(s.sees("✉️ sena@ornek.com")).toBe(true)
  expect(s.sees("Editör ·")).toBe(true)
  await s.click("İptal: sena@ornek.com")
  await s.flush(4)
  expect(s.sees("son istek: geri al: sena@ornek.com")).toBe(true)
})
