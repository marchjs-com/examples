// TranslationEditorLab: the full-featured TranslationEditor example; it uses every prop at least once.
//
// Props shown here: catalogs + setCatalogs (the long form of bind:catalogs), source, target (bind:target), filter (bind:filter), query
// (bind:query), samples, onEdit, labels (language, filter, all, missing, plural, search, done, needs, lacks, preview,
// empty, translation), motion and class.
// Use it as a reference when you need one specific option: find the prop below, copy the line.
// TranslationEditorLab.test.tsx (next to this file) checks this example; it runs in MarchIDE's Tests tab when you save.
import { TranslationEditor, pluralCategories, previewPlural, type Catalogs } from "march/configure"
import { Button, Segmented, Toggle } from "march/ui"

const START: Catalogs = {
  en: {
    "app.title": "Fish tank",
    "tank.fish": "{n, plural, one {# fish} other {# fish}}",
    "tank.empty": "Your tank is empty",
  },
  tr: {
    "app.title": "Akvaryum",
    // Turkish needs "one" and "other": this translation lacks "one", so the row counts as missing.
    "tank.fish": "{n, plural, other {# balık}}",
  },
  ar: {
    "app.title": "حوض السمك",
  },
}

export function TranslationEditorLab() {
  // Everything the editor can write back, as signals.
  let $catalogs: Catalogs = START
  let $target = "tr"
  let $filter: "all" | "missing" | "plural" = "all"
  let $query = ""
  // The Lab's own choices: which sample numbers the plural preview uses, motion, and the last edit.
  let $samples = "few"
  let $still = false
  let $last = "—"
  // The helpers the editor uses are exported too: the plural forms a language needs, and a formatted plural.
  const trForms = pluralCategories("tr").join(", ")
  const sample = previewPlural(START["en"]?.["tank.fish"] ?? "", 2, "en")
  return <div sx={{ flex: "col", gap: 3 }}>
    <div sx={{ flex: ["row", "wrap"], gap: 2 }} style={{ alignItems: "center" }}>
      <Segmented size="sm" aria-label="Hedef" bind:value={$target} options={[{ value: "tr", label: "Türkçe" }, { value: "ar", label: "Arapça" }]} />
      <Segmented size="sm" aria-label="Örnek sayılar" bind:value={$samples} options={[{ value: "few", label: "1, 2" }, { value: "many", label: "0–100" }]} />
      <Toggle label="Hareketsiz" bind:value={$still} />
      <Button size="sm" variant="ghost" on:click={() => { $query = ""; $filter = "all" }}>Süzgeci temizle</Button>
    </div>
    <p sx={{ text: "sm", color: "muted" }}>{() => `hedef: ${$target} · süzgeç: ${$filter} · arama: ${$query || "—"} · son: ${$last} · tr biçimleri: ${trForms} · örnek: ${sample}`}</p>
    {/* The props, group by group:
        - catalogs + setCatalogs: { lang: { key: text } }; every edit hands setCatalogs a new catalogs object.
          (catalogs is required, so it is written out as our signal and a setter instead of bind:catalogs.)
        - source: the language translated from (default the first); bind:target: the one being translated.
        - bind:filter: "all" | "missing" | "plural"; bind:query: the search over keys, source and translation.
        - samples: the numbers the plural preview of an open row is shown for.
        - onEdit(lang, key, text): every edit (save it, mark it unsaved…).
        - labels: every text; done, needs, lacks and translation are functions (translation names each field).
        - motion: false / "none": the bars fill and a finished row pops without motion; reduced motion does the same.
        - class: our class on the root (the tests find the Lab by it). */}
    <TranslationEditor class="lab-i18n" catalogs={$catalogs} setCatalogs={(v: Catalogs) => { $catalogs = v }} source="en" bind:target={$target} bind:filter={$filter}
      bind:query={$query} samples={() => ($samples === "few" ? [1, 2] : [0, 1, 2, 5, 11, 100])}
      onEdit={(lang: string, key: string, text: string) => { $last = `${lang} · ${key} = ${text}` }}
      motion={() => ($still ? "none" : true)}
      labels={{
        language: "Dil", filter: "Göster", all: "Tümü", missing: "Eksikler", plural: "Çoğullar", search: "Ara",
        done: (percent: string) => `${percent} çevrildi`, needs: (cats: string) => `Gereken biçimler: ${cats}`,
        lacks: (cats: string) => `Eksik biçimler: ${cats}`, preview: "Önizleme", empty: "Gösterilecek anahtar yok.",
        translation: (key: string) => `Çeviri: ${key}`,
      }} />
  </div>
}
