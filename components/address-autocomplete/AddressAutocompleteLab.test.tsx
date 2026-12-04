import { test, expect, renderTest } from "march/testing"
import { AddressAutocompleteLab } from "./AddressAutocompleteLab.tsx"

// Tests for AddressAutocompleteLab. They run in MarchIDE's Tests tab every time you save.
//
// How these tests are written (march/testing):
// - renderTest(() => <AddressAutocompleteLab />) mounts the Lab in a fresh root and returns a handle `s`.
// - Fields are found inside s.container by their class or name. The suggestion list opens in a floating panel at the
//   end of the page, so it is found through the input's aria-controls (the id of its listbox), never by a page-wide
//   search that could hit another copy of the Lab.
// - s.type(input, text) types like a user; the fake service answers after a debounce and 20 ms, so the tests wait
//   for the result with s.wait(() => …) (up to one second) instead of a fixed sleep.

type Screen = ReturnType<typeof renderTest>
const input = (s: Screen, sel: string) => s.container.querySelector(`${sel} input`) as HTMLInputElement
// The floating panel of a field's suggestion list (or null while it is closed).
const panel = (field: HTMLInputElement): Element | null => {
  const list = document.getElementById(field.getAttribute("aria-controls") ?? "")
  return list ? list.closest(".m-listbox") ?? list : null
}

// Proves search, highlight and pick: typing asks our service, the typed part is marked, Enter picks the first row,
// onPick and bind:value follow and the field shows the title.
test("typing asks the service, marks the match, Enter picks", async () => {
  const s = renderTest(() => <AddressAutocompleteLab />)
  const field = input(s, ".lab-addr")
  expect(field.id).toBe("lab-addr")
  await s.type(field, "kord")
  await s.wait(() => panel(field)?.querySelector(".m-addr-hit"))
  expect(panel(field)!.querySelector(".m-addr-hit")!.textContent).toBe("Kord")
  await s.press("Enter", field)
  expect(s.container.querySelector(".lab-value")!.textContent).toContain("Seçilen: Kordon Boyu · değer: Alsancak, Konak, İzmir")
  expect(field.value).toBe("Kordon Boyu")
})

// Proves recent picks and the empty text: clicking the empty field lists the recent picks with our tag; a query with
// no match shows our "no results" text.
test("an empty field lists recent picks; no match shows our text", async () => {
  const s = renderTest(() => <AddressAutocompleteLab />)
  const field = input(s, ".lab-addr")
  await s.click(field)
  await s.wait(() => panel(field)?.querySelector(".m-addr-row.is-recent"))
  expect(panel(field)!.querySelector(".m-addr-tag")!.textContent).toBe("Son")
  await s.type(field, "zzzz")
  await s.wait(() => panel(field)?.textContent?.includes("Böyle bir yer yok"))
})

// Proves renderSuggestion and the error text: our own row gets the suggestion and the query; a failing service shows
// our searchFailed message.
test("own rows from renderSuggestion; a failing service shows our message", async () => {
  const s = renderTest(() => <AddressAutocompleteLab />)
  const own = input(s, ".lab-own-field")
  await s.type(own, "kız")
  await s.wait(() => panel(own)?.querySelector(".lab-own"))
  expect(panel(own)!.querySelector(".lab-own")!.textContent).toBe("Kızılay Meydanı ← kız")
  await s.press("Escape", own)
  const fail = input(s, ".lab-fail")
  await s.type(fail, "abc")
  await s.wait(() => panel(fail)?.textContent?.includes("Servis cevap vermedi: kota doldu"))
})

// Proves the control props: disabled, readonly with a value (the title is shown), invalid and describedby.
test("disabled, read-only and invalid fields", () => {
  const s = renderTest(() => <AddressAutocompleteLab />)
  expect(input(s, ".lab-off").disabled).toBe(true)
  const locked = input(s, ".lab-ro")
  expect(locked.readOnly).toBe(true)
  expect(locked.value).toBe("Kadıköy İskelesi")
  expect(locked.getAttribute("aria-invalid")).toBe("true")
  expect(locked.getAttribute("aria-describedby")).toBe("addr-error")
})
