// AppStringsDesk: the translation desk of a real app. The team's translator opens the "missing" filter, fills the
// gaps in the chosen language and every edit goes into an unsaved list; the save button sends them all at once.
//
// What it shows:
// - catalogs + setCatalogs: the catalogs are ours (the long form of bind:catalogs: catalogs is a required prop, so it
//   is passed as our signal and the setter takes every edit), so the page can save, diff or export them as JSON.
// - bind:target: the language being translated; our own heading names it ("Hedef dil: de").
// - filter="missing" to start: only the keys that still need work in the target language.
// - `onEdit(lang, key, text)`: runs on every edit; we collect "lang · key" pairs as unsaved changes.
// - langDir() tells the writing direction of a language, as the editor itself uses it for the fields.
// - Every translation field is named "Translation of cart.items" (labels.translation) and carries the target's
//   `lang` and `dir`, so screen readers and the caret follow the language.
// When to use it: an admin page for your app's strings, a content team's translation queue.
import { TranslationEditor, langDir, type Catalogs } from "march/configure"
import { Button, Badge } from "march/ui"

const START: Catalogs = {
  en: {
    "cart.title": "Your cart",
    "cart.items": "{n, plural, one {# item} other {# items}}",
    "cart.empty": "Your cart is empty",
    "checkout.pay": "Continue to payment",
    "order.shipped": "Shipped on {date}",
  },
  de: {
    "cart.title": "Dein Warenkorb",
    "cart.items": "{n, plural, other {# Artikel}}",
  },
  he: {
    "cart.title": "העגלה שלך",
  },
}

export function AppStringsDesk() {
  let $catalogs: Catalogs = START
  let $target = "de"
  let $unsaved: string[] = []
  let $saved = ""
  // Saving: a real page would send $catalogs to its server here; we only clear the unsaved list.
  const save = () => { $saved = `${$unsaved.length} değişiklik kaydedildi.`; $unsaved = [] }
  return <div sx={{ flex: "col", gap: 3 }}>
    <div sx={{ flex: ["row", "wrap"], gap: 2 }} style={{ alignItems: "center" }}>
      <h3>{() => `Hedef dil: ${$target} (${langDir($target) === "rtl" ? "sağdan sola" : "soldan sağa"})`}</h3>
      <Badge tone={() => ($unsaved.length ? "warn" : "success")}>{() => `${$unsaved.length} kaydedilmemiş`}</Badge>
      <Button size="sm" variant="primary" disabled={() => !$unsaved.length} on:click={save}>Kaydet</Button>
    </div>
    {() => ($saved ? <p role="status" sx={{ text: "sm", color: "muted" }}>{$saved}</p> : null)}
    <TranslationEditor catalogs={$catalogs} setCatalogs={(v: Catalogs) => { $catalogs = v }} source="en" bind:target={$target} filter="missing"
      onEdit={(lang: string, key: string) => { const id = `${lang} · ${key}`; if (!$unsaved.includes(id)) $unsaved = [...$unsaved, id]; $saved = "" }}
      labels={{ language: "Dil", filter: "Göster", all: "Tümü", missing: "Eksik", plural: "Çoğul", search: "Ara",
        translation: (key: string) => `Çeviri: ${key}`, empty: "Bu dilde eksik kalmadı 🎉" }} />
  </div>
}
