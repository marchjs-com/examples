// FishTankWords: the smallest fun TranslationEditor — the four texts of a tiny aquarium game, translated from English
// into Turkish and Arabic. Open a row to see the plural preview ("1 balık", "5 balık") and Arabic written right to left.
//
// What it shows:
// - `catalogs`: one object of key → text per language. The first language ("en") is the source by default, the
//   first other one ("tr") the target.
// - Plural messages in ICU form: {n, plural, one {# fish} other {# fish}}. Each language needs its own forms
//   (Intl.PluralRules): Turkish one + other, Arabic six. A translation that lacks one counts as missing and says which.
// - The bars on top fill with how much of each language is done; the rows of the target can be edited in place.
// - Nothing is bound: the editor keeps the edits itself (pass bind:catalogs to keep them, see the other example).
// When to use it: a small app's strings, a game's menus, a website with two or three languages.
import { TranslationEditor } from "march/configure"

const GAME = {
  en: {
    "tank.title": "My fish tank",
    "tank.fish": "{n, plural, one {# fish swims} other {# fish swim}}",
    "tank.feed": "Feed them",
    "tank.empty": "The tank is empty. Add a fish!",
  },
  tr: {
    "tank.title": "Akvaryumum",
    "tank.fish": "{n, plural, one {# balık yüzüyor} other {# balık yüzüyor}}",
    "tank.feed": "Yem ver",
  },
  ar: {
    "tank.title": "حوض أسماكي",
  },
}

export function FishTankWords() {
  // samples: the numbers the plural preview is shown for (default 0, 1, 2, 5, 21).
  return <TranslationEditor catalogs={GAME} samples={[1, 3, 11]}
    labels={{ missing: "Eksik", all: "Hepsi", plural: "Çoğul", search: "Anahtar ya da kelime ara" }} />
}
