// GreetingSwitch: the creative-minimal LanguagePicker example.
//
// A greeting card that speaks four languages. The picker in the corner lists them by their own names ("Türkçe",
// "Deutsch", "العربية"), and the card's text, its direction and even the page's <html lang dir> follow the choice. Use
// this shape for any widget that must read naturally in the visitor's language.
import { LanguagePicker, Card } from "march/ui"
import { messages, t, locale } from "march"

// Each language gets its texts with messages(locale, dict). The key is the English text; t`…` looks it up in the
// active locale and shows the key itself when a language has no entry (so English needs no dictionary of its own).
// Because these locales are registered, the picker finds them by itself (knownLocales): no `languages` prop needed.
messages("tr", { "Good morning!": "Günaydın!", "Have a bright day.": "Parlak bir gün dilerim." })
messages("de", { "Good morning!": "Guten Morgen!", "Have a bright day.": "Einen strahlenden Tag!" })
messages("ar", { "Good morning!": "صباح الخير!", "Have a bright day.": "أتمنى لك يومًا مشرقًا." })

export function GreetingSwitch() {
  // persist={false}: the example does not write to localStorage, so it leaves your next visit alone; in an app you
  // would keep the default (true) so a visitor's choice survives a reload. auto={false}: the example does not apply a
  // language on its own when it appears (in an app, the default `auto` picks the remembered or the browser's language).
  return <Card>
    <div sx={{ flex: ["row", "between"], gap: 3 }}>
      <span sx={{ text: "2xl" }}>☀️</span>
      {/* The default look: a small ghost button with a globe and the current code ("TR"). Its accessible name is
          "Language" (translated); the list inside is a menu of radio entries, each name tagged with its own `lang`
          so a screen reader pronounces "Deutsch" in German. Keyboard: Enter or ↓ opens, ↑ ↓ move, Enter picks, Esc closes. */}
      <LanguagePicker auto={false} persist={false} />
    </div>
    {/* t`…` inside JSX is reactive: when the locale changes, only these two texts are written again. dir="auto" lets
        the browser lay out Arabic right to left inside the card. */}
    <div sx={{ flex: "col", gap: 1, p: 2 }} dir="auto">
      <strong sx={{ text: "xl" }}>{t`Good morning!`}</strong>
      <span>{t`Have a bright day.`}</span>
      <small>{`locale(): ${locale()}`}</small>
    </div>
  </Card>
}
