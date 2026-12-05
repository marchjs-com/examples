// SettingsPageLab: the full-featured SettingsPage example; it uses every prop at least once.
//
// Props shown here: sections, value and setValue (through bind:value), onChange, saved, focus, search, onSearch, nav,
// height, offset, resetButtons, undo, changeMarks, header, footer, api, resetIcon, motion, labels and class.
// Use it as a reference when you need one specific option: find the prop below, copy the line.
// SettingsPageLab.test.tsx (next to this file) checks this example; it runs in MarchIDE's Tests tab when you save.
import { Button } from "march/ui"
import { SettingsPage, type SettingsPageApi, type SettingsSection } from "march/settings"
import { animate } from "march/motion"

// typed as SettingsSection[] so each row's `kind` keeps its literal type ("toggle", "choice"…)
const SECTIONS: SettingsSection[] = [
  { id: "editor", title: "Düzenleyici", icon: "lucide:code", description: "Kod yazarken", rows: [
    { key: "tabSize", label: "Sekme genişliği", kind: "choice", options: [{ value: 2, label: "2" }, { value: 4, label: "4" }, { value: 8, label: "8" }], default: 2, keywords: "girinti indent" },
    { key: "wordWrap", label: "Satır kaydır", description: "Uzun satırlar pencereye sığar", default: false },
    { key: "fontFamily", label: "Yazı tipi", placeholder: "JetBrains Mono", default: "", keywords: "font" },
  ] },
  { id: "files", title: "Dosyalar", icon: "lucide:folder", rows: [
    { key: "autoSave", label: "Otomatik kaydet", kind: "select", options: [{ value: "off", label: "Kapalı" }, { value: "focus", label: "Odak gidince" }, { value: "delay", label: "Biraz sonra" }], default: "off" },
    { key: "saveDelay", label: "Bekleme süresi", kind: "number", min: 100, max: 5000, step: 100, unit: "ms", default: 1000, hidden: (v: Record<string, unknown>) => v.autoSave !== "delay" },
  ] },
  { id: "ai", title: "Yardımcı", icon: "lucide:sparkles", rows: [
    { key: "suggestions", label: "Satır içi öneriler", default: true, disabled: () => false },
  ] },
]

export function SettingsPageLab() {
  // The Lab's own state: the settings, what counts as saved, the deep-linked key, the nav look, and a log.
  let $settings: Record<string, unknown> = { tabSize: 4 }
  let $saved: Record<string, unknown> = { tabSize: 4 }
  let $focus: string | null = null
  let $nav = "side"
  let $own = false
  let $log = "—"
  let page: SettingsPageApi | undefined
  // Our own deep-link effect: the row swells a little (march/motion's animate honours reduced motion).
  const swell = (row: HTMLElement) => animate(row, { transform: ["scale(1)", "scale(1.02)", "scale(1)"] }, { duration: 400 })
  return <div sx={{ flex: "col", gap: 2 }}>
    <div sx={{ flex: ["row", "wrap"], gap: 2 }}>
      <Button size="sm" on:click={() => $focus = "fontFamily"}>Yazı tipine git</Button>
      <Button size="sm" on:click={() => page?.focus("suggestions")}>Önerilere git (api)</Button>
      <Button size="sm" on:click={() => page?.resetAll()}>Hepsini sıfırla</Button>
      <Button size="sm" on:click={() => { $saved = { ...$settings } }}>Kaydedildi say</Button>
      <Button size="sm" on:click={() => $nav = $nav === "side" ? "tabs" : $nav === "tabs" ? "select" : "side"}>{() => `Gezinti: ${$nav}`}</Button>
      <Button size="sm" on:click={() => $own = !$own}>{() => ($own ? "Hazır parlama" : "Kendi hareketim")}</Button>
    </div>
    {/* The props, group by group:
        - class: our class (the tests find the page by it).
        - sections: the data; bind:value: all settings in one object (value + setValue); onChange: every new object.
        - saved: what the changed marks compare with (default: the value at start).
        - focus: a deep link; the page scrolls to the key, flashes it and focuses its control.
        - search / onSearch: the search field and its text as it changes.
        - nav: "auto" (default), "side", "tabs", "select" or false.
        - height / offset: the page's own scroll area, and the room left above a section scrolled to.
        - resetButtons / undo / resetIcon: the per-row reset (FieldReset), an Undo toast after it, its icon.
        - changeMarks: the dot of a changed row and of its section's tab.
        - header / footer: content above the search and after the last section.
        - api: focus(key), section(id), search(q), changes(), reset(key), resetAll().
        - motion: "flash" (default), "none" / false, or (row) => playback for a deep-linked row.
        - labels: every text (reset: the reset buttons' texts). */}
    <SettingsPage class="lab-settings" sections={SECTIONS} bind:value={$settings}
      onChange={(v: Record<string, unknown>) => { $log = `değişti: ${Object.keys(v).length} anahtar` }}
      saved={() => $saved} focus={() => $focus} search onSearch={(q: string) => { if (q) $log = `arama: ${q}` }}
      nav={() => $nav as "side"} height="20rem" offset={8} resetButtons undo changeMarks resetIcon="lucide:undo-2"
      header={<strong>Kod düzenleyici ayarları</strong>}
      footer={<p sx={{ text: "sm", color: "muted" }}>Ayarlar bu cihazda saklanır.</p>}
      api={(a: SettingsPageApi) => { page = a }}
      motion={() => ($own ? swell : "flash")}
      labels={{ page: "Düzenleyici ayarları", search: "Ayar ara", nav: "Ayar bölümleri", noResults: (q: string) => `“${q}” için ayar yok`,
        noResultsHint: "Ayar yok", clear: "Aramayı sil", results: (n: number) => `${n} ayar`, changed: "değişti", sectionChanged: "değişiklik var",
        reset: { tip: (s: string) => `Varsayılan: ${s}`, undo: "Geri al" } }} />
    <p sx={{ text: "sm", color: "muted" }}>{() => `Değişen: ${page?.changes().join(", ") || "yok"} · son: ${$log}`}</p>
  </div>
}
