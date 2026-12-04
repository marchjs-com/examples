// LanguagePickerLab: every LanguagePicker prop in one place.
//
// Four pickers over the same languages: a menu with every option set, a select, a footer list and the searchable
// list. They share the app's locale, so they always agree. Below them a log shows each onChange. Use it to see how the props combine before
// you pick the few your app needs.
import { LanguagePicker, Card } from "march/ui"
import { globe } from "march/icons"
import { messages } from "march"

// Two locales with messages; the third language (en) is the fallback the texts are written in.
messages("tr", { "Language of the page": "Sayfanın dili" })
messages("de", { "Language of the page": "Sprache der Seite" })

// `languages` takes codes or objects: `label` replaces the shown name, `sub` the second line (false: none), `flag` a
// mark shown only when `flags` is on (flags stand for countries, so they are off by default).
const languages = [
  { code: "en", label: "English", sub: "Default", flag: "🇬🇧" },
  { code: "tr", flag: "🇹🇷" },
  { code: "de", flag: "🇩🇪" },
]

export function LanguagePickerLab() {
  let $log: string[] = []
  const note = (code: string) => { $log = [...$log.slice(-3), `onChange → ${code}`] }
  return <Card>
    <div sx={{ flex: "col", gap: 3 }}>
      {/* The menu with every prop:
          - variant "menu", trigger "name" (globe + the language's name), icon (your own icon; false removes it)
          - names "both" (own name, the current language's name under it), order "given", flags on
          - auto / detect / default / persist: at start the remembered language, else the browser's, else `default`;
            persist takes a storage key of your own (false: remember nothing). This Lab turns auto off so opening it
            does not change your language.
          - label (accessible name), size, placement, class, onChange (after the language is applied) */}
      <LanguagePicker languages={languages} variant="menu" trigger="name" icon={globe} names="both" order="given" flags
        auto={false} detect={true} default="en" persist="lab-locale" label="Language of the page" size="md" placement="bottom-start"
        class="lab-menu" onChange={note} />
      {/* The select look: a native select (good inside forms and on phones). names "local": each language in the
          current language ("Turkish" while English is active). */}
      <LanguagePicker languages={languages} variant="select" names="local" auto={false} persist={false} label="Language (select)" onChange={note} />
      {/* The list look for a footer: links in their own language, alphabetical (order "name"), the current one marked. */}
      <LanguagePicker languages={languages} variant="list" names="native" order="name" auto={false} persist={false} label="Footer languages" onChange={note} />
      {/* The search look for many languages: a button with the current language's own name opens a list with a search
          field (it finds a language by its own name, its name in the current language, its English name or its code).
          With no search the visitor's own languages (suggest, from the browser) and the last picks (recent) sit on top.
          It is its own part, loaded the first time it is drawn. searchLabel names the field. */}
      <LanguagePicker languages={["en", "tr", "de", "fr", "es", "it", "ja", "ar", "az"]} variant="search" recent={2} suggest
        searchLabel="Find a language" auto={false} persist={false} label="Language (search)" onChange={note} />
      <ul sx={{ flex: "col", gap: 1 }} aria-label="Change log">
        {$log.map((line) => <li>{line}</li>)}
      </ul>
    </div>
  </Card>
}
