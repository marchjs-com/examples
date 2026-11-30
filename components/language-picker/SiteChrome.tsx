// SiteChrome: the real-life LanguagePicker example.
//
// A product site's top bar and footer, each with a language switch: a compact globe button in the bar, a row of
// links in the footer. Both read and write the same locale signal, so a choice in one is seen in the other at once.
// This is the shape to copy for a multilingual site.
import { LanguagePicker, Button } from "march/ui"
import { messages, t } from "march"

// Every language registered with messages() is listed by the picker by itself: knownLocales() gives the language the
// texts are written in (English) plus every locale with messages or a lazy pack.
// On a real site, ship only the default language with the page and make the others lazy packs, so their texts
// download only when someone picks them:
//   import { loadLocale } from "march/i18n"
//   loadLocale("de", () => import("./locales/de.ts"))   // the picker lists "de" at once; the file loads on the pick
// (MarchIDE's preview has no march/i18n module, so this example registers all four with messages().)
messages("tr", { "Pricing": "Fiyatlar", "Docs": "Belgeler", "Start free": "Ücretsiz başla", "Build faster, ship calmer.": "Daha hızlı kur, daha sakin yayınla." })
messages("de", { "Pricing": "Preise", "Docs": "Doku", "Start free": "Kostenlos starten", "Build faster, ship calmer.": "Schneller bauen, gelassener ausliefern." })
messages("ja", { "Pricing": "料金", "Docs": "ドキュメント", "Start free": "無料で始める", "Build faster, ship calmer.": "より速く作り、落ち着いて届ける。" })

export function SiteChrome() {
  return <div sx={{ flex: "col", gap: 4 }}>
    {/* The top bar: brand, links and the picker. trigger="code" (the default) keeps it compact: a globe and "DE".
        auto={false} and persist={false} keep this example from changing your language or writing localStorage; on a
        real site leave both at their defaults: the first visit then starts in the browser's language (de-AT finds de)
        or in `default`, and a choice is remembered for the next visit. */}
    <header sx={{ flex: ["row", "between"], gap: 3, p: 2 }}>
      <strong>Nimbus</strong>
      <nav sx={{ flex: "row", gap: 3 }}>
        <Button variant="link" href="/pricing">{t`Pricing`}</Button>
        <Button variant="link" href="/docs">{t`Docs`}</Button>
      </nav>
      <LanguagePicker size="sm" auto={false} persist={false} default="en" />
    </header>
    <section sx={{ flex: ["col", "center"], gap: 3, p: 4 }}>
      <h2>{t`Build faster, ship calmer.`}</h2>
      <Button variant="primary">{t`Start free`}</Button>
    </section>
    {/* The footer: the same languages as links, each written in its own language (names="native"); the current one is
        marked with aria-current and shown stronger. order="name" sorts them by their shown names. */}
    <footer sx={{ flex: ["row", "center"], p: 2 }}>
      <LanguagePicker variant="list" names="native" order="name" auto={false} persist={false} />
    </footer>
  </div>
}
