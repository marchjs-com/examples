// AccountPreferences: a real account settings screen — appearance, notifications and privacy, with a sticky
// "unsaved changes" bar, links that jump to one setting, and a row with its own control.
//
// What it shows:
// - `saved` is what the server has. Rows that differ from it are marked (a dot, and a dot on their section's tab), and
//   the UnsavedChangesBar in `footer` counts them with the page's own `api.changes()` (a key missing from `saved`
//   counts as its default, so putting a value back to its default is no change). Save copies the draft into saved;
//   Discard copies it back. The bar also warns before the tab is closed while something is unsaved.
// - `api` hands us the page's controls: `focus(key)` scrolls to a setting, flashes it and puts the focus in it (a deep
//   link: an e-mail "change your notification time" or a search result elsewhere would call it, or pass `focus`).
// - `control` draws a row with any component: here a row of colour swatches for the accent. It gets value(),
//   setValue, the id for its field and the ids that name and describe it.
// - `hidden(values)` hides a sub-setting while its switch is off (the digest hour without the digest).
// When to use it: the settings page of a product; pair it with UnsavedChangesBar when changes are saved on purpose.
import { Button, Swatch } from "march/ui"
import { SettingsPage, UnsavedChangesBar, type SettingsPageApi, type SettingsSection } from "march/settings"

const ACCENTS = ["brand-orange", "brand-blue", "brand-green", "brand-purple"]

// typed as SettingsSection[] so each row's `kind` keeps its literal type ("toggle", "choice"…)
const SECTIONS: SettingsSection[] = [
  { id: "look", title: "Görünüm", icon: "lucide:palette", description: "Uygulama bu cihazda nasıl görünsün", rows: [
    { key: "theme", label: "Tema", kind: "choice", keywords: "karanlık gece koyu", default: "system",
      options: [{ value: "light", label: "Açık" }, { value: "dark", label: "Koyu" }, { value: "system", label: "Sistem" }] },
    // Our own control: a swatch per accent colour; p.value() is the current one, p.setValue writes it.
    { key: "accent", label: "Vurgu rengi", default: "brand-orange", control: (p: { value: () => unknown; setValue: (v: unknown) => void; labelledby: string }) =>
      <div role="radiogroup" aria-labelledby={p.labelledby} sx={{ flex: "row", gap: 1 }}>
        {ACCENTS.map((c) => <Swatch role="radio" color={c} label={c} selected={() => p.value() === c} onClick={() => p.setValue(c)} />)}
      </div> },
    { key: "fontSize", label: "Yazı boyutu", kind: "number", min: 12, max: 22, unit: "px", default: 15, keywords: "font büyük küçük" },
  ] },
  { id: "notify", title: "Bildirimler", icon: "lucide:bell", rows: [
    { key: "push", label: "Anlık bildirimler", description: "Mesaj ve bahsetmelerde", default: true },
    { key: "digest", label: "Günlük özet e-postası", default: false, keywords: "mail" },
    { key: "digestHour", label: "Özetin gönderileceği saat", kind: "select", options: ["07:00", "08:00", "09:00", "18:00"], default: "08:00",
      hidden: (v: Record<string, unknown>) => !v.digest },
  ] },
  { id: "privacy", title: "Gizlilik", icon: "lucide:shield", rows: [
    { key: "profileVisible", label: "Profilim aramada görünsün", default: true },
    { key: "activity", label: "Çevrim içi durumum", kind: "choice", default: "contacts",
      options: [{ value: "all", label: "Herkes" }, { value: "contacts", label: "Kişilerim" }, { value: "nobody", label: "Kimse" }] },
  ] },
]

export function AccountPreferences() {
  // What the server has, and the draft the page edits.
  let $saved: Record<string, unknown> = { theme: "dark", digest: true }
  let $draft: Record<string, unknown> = { ...$saved }
  let page: SettingsPageApi | undefined
  // A pretend save: 600 ms, then the draft is what the server has.
  const save = () => new Promise<void>((ok) => setTimeout(() => { $saved = { ...$draft }; ok() }, 600))
  return <div sx={{ flex: "col", gap: 2 }}>
    {/* Deep links: the page's api scrolls to a setting, flashes it and focuses it (a search that hides it is cleared). */}
    <div sx={{ flex: ["row", "wrap"], gap: 1 }}>
      <Button size="sm" variant="ghost" on:click={() => page?.focus("digestHour")}>→ Özet saati</Button>
      <Button size="sm" variant="ghost" on:click={() => page?.focus("activity")}>→ Çevrim içi durumum</Button>
    </div>
    {/* footer is drawn by the page after it called `api`, so `page` is set when the bar first reads its count. */}
    <SettingsPage sections={SECTIONS} bind:value={$draft} saved={() => $saved} height="26rem" api={(a: SettingsPageApi) => { page = a }}
      footer={<UnsavedChangesBar count={() => page?.changes().length ?? 0} name="Hesap ayarları" onSave={save}
        onDiscard={() => { $draft = { ...$saved } }} />} />
  </div>
}
