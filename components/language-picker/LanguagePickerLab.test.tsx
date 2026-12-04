// Tests for LanguagePickerLab. They run in MarchIDE's Tests tab every time you save.
//
// How these tests are written (march/testing):
// - renderTest(() => <LanguagePickerLab />) mounts the component in a fresh, isolated root and returns a handle `s`.
// - s.find(name) looks up an element by its accessible name (null when missing), s.get(selector) uses a CSS selector,
//   s.sees(text) says whether text is visible, and s.click(name) clicks like a user and waits for the view to update.
// - The pickers share the app's locale, so a test that changes it puts English back at the end.
import { test, expect, renderTest } from "march/testing"
import { setLocale } from "march"
import { LanguagePickerLab } from "./LanguagePickerLab.tsx"

// The menu's button carries the accessible name from `label`; with trigger="name" it shows the current language's own
// name next to the globe.
test("label names the menu button; trigger name shows the current language", async () => {
  await setLocale("en")
  const s = renderTest(() => <LanguagePickerLab />)
  const btn = s.find("Language of the page")
  expect(btn?.getAttribute("aria-haspopup")).toBe("menu")
  expect(btn?.textContent).toContain("English")
  expect(btn?.classList.contains("lab-menu")).toBe(true)
})

// The footer list marks the current language with aria-current; picking another applies it, calls onChange (the log)
// and moves the mark.
test("a footer link applies its language and onChange logs it", async () => {
  await setLocale("en")
  const s = renderTest(() => <LanguagePickerLab />)
  const nav = s.find("Footer languages")
  const links = [...(nav?.querySelectorAll(".m-langpick-link") ?? [])] as HTMLElement[]
  expect(links.map((l) => l.getAttribute("lang"))).toEqual(["de", "en", "tr"])
  links[2].click()
  await new Promise((r) => setTimeout(r, 0))
  expect(s.sees("onChange → tr")).toBe(true)
  expect(links[2].getAttribute("aria-current")).toBe("true")
  await setLocale("en")
})

// The select look is a native select named by its label, listing the languages in the current language.
test("the select lists the languages in the current language", async () => {
  await setLocale("en")
  const s = renderTest(() => <LanguagePickerLab />)
  const sel = s.find("Language (select)") as HTMLSelectElement | null
  expect(sel?.tagName).toBe("SELECT")
  expect([...(sel?.querySelectorAll("option") ?? [])].map((o) => o.textContent)).toEqual(["English", "Turkish", "German"])
})

// The search look loads on first use; its button is named "<label>: <current language>"; opening it shows the search
// field named by searchLabel, and typing an English name finds the language in its own script.
test("the search look: named button, our search label, finds a language by its English name", async () => {
  await setLocale("en")
  const s = renderTest(() => <LanguagePickerLab />)
  await s.wait(() => s.get(".m-langpick-trigger"))
  const btn = s.get(".m-langpick-trigger") as HTMLElement
  expect(btn.getAttribute("aria-label")).toBe("Language (search): English")
  await s.click(btn)
  await s.wait(() => s.get(".m-langpick-find input"))
  const field = s.get(".m-langpick-find input") as HTMLInputElement
  expect(field.getAttribute("placeholder")).toBe("Find a language")
  await s.type(field, "japanese")
  const rows = s.all(".m-langpick-options .m-option-list-row")
  expect(rows.length).toBe(1)
  expect(rows[0]!.textContent).toContain("日本語")
})
