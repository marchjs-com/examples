// SettingsTransferLab: the full-featured SettingsTransfer example; it uses every prop at least once.
//
// Props shown here: value, onApply, fileName, space, schema, allowUnknown, wrap, unwrap, onExport, source, onCompare,
// paste, removals, exportable, keyLabel, format, labels, exportIcon, motion and class.
// Use it as a reference when you need one specific option: find the prop below, copy the line.
// SettingsTransferLab.test.tsx (next to this file) checks this example; it runs in MarchIDE's Tests tab when you save.
import { Button } from "march/ui"
import { SettingsTransfer, type SettingsChange } from "march/settings"
import { animate } from "march/motion"

const NAMES: Record<string, string> = { units: "Birim", map: "Harita", voice: "Sesli yönlendirme", avoidTolls: "Ücretli yoldan kaçın", zoom: "Yakınlık" }
// Three imports the buttons hand over through `source`: a good one, one with problems, and broken JSON.
const GOOD = { units: "mile", map: "satellite", voice: true, avoidTolls: true, zoom: 14 }
const BAD = { units: 5, map: "terrain", speedCams: true }
const BROKEN = "{ \"units\": "
// Our own entrance for the comparison rows (march/motion's animate honours reduced motion).
const slide = (row: HTMLElement, i: number) => animate(row, { opacity: [0, 1], transform: ["translateX(-8px)", "none"] }, { duration: 200, delay: i * 40 })
// How a value reads in the comparison: booleans as words, the zoom with its unit.
const format = (key: string, v: unknown) => (typeof v === "boolean" ? (v ? "açık" : "kapalı") : key === "zoom" ? `${v}x` : String(v))

export function SettingsTransferLab() {
  // The Lab's own state: the settings, the import handed over, switches for the options, and a log.
  let $settings: Record<string, unknown> = { units: "km", map: "standard", voice: false, zoom: 12 }
  let $source: unknown = null
  let $unknown = false
  let $removals = true
  let $own = false
  let $log = "—"
  let presses = 0
  // Hand an import over; a trailing space makes the same text a new value, so pressing twice reads it again.
  const hand = (data: unknown) => { $source = (typeof data === "string" ? data : JSON.stringify(data)) + " ".repeat(++presses % 2) }
  const source = () => $source as string | null
  const compared = (changes: SettingsChange[]) => { $log = `karşılaştırıldı: ${changes.map((c) => `${c.key}/${c.kind}`).join(", ")}` }
  const applied = (next: Record<string, unknown>, changes: SettingsChange[]) => new Promise<void>((ok) => setTimeout(() => {
    $settings = next; $log = `uygulandı: ${changes.map((c) => c.key).join(", ")}`; ok()
  }, 30))
  return <div sx={{ flex: "col", gap: 2 }}>
    <div sx={{ flex: ["row", "wrap"], gap: 2 }}>
      <Button size="sm" on:click={() => hand(GOOD)}>İyi dosya</Button>
      <Button size="sm" on:click={() => hand(BAD)}>Sorunlu dosya</Button>
      <Button size="sm" on:click={() => hand(BROKEN)}>Bozuk dosya</Button>
      <Button size="sm" on:click={() => $unknown = !$unknown}>{() => ($unknown ? "Bilinmeyeni atla" : "Bilinmeyeni al")}</Button>
      <Button size="sm" on:click={() => $removals = !$removals}>{() => ($removals ? "Kaldırılanları gizle" : "Kaldırılanları göster")}</Button>
      <Button size="sm" on:click={() => $own = !$own}>{() => ($own ? "Hazır hareket" : "Kendi hareketim")}</Button>
    </div>
    <p sx={{ text: "sm", color: "muted" }}>{() => `Ayarlar: ${JSON.stringify($settings)} · son: ${$log}`}</p>
    {/* The props, group by group:
        - class: our class (the tests find the section by it).
        - value: the current settings (an accessor: the comparison follows them). onApply(next, changes): the ticked
          changes applied to a copy; a promise makes Apply busy.
        - fileName / space / wrap / onExport / exportIcon / exportable: the Export part (onExport returning false
          would skip the download; here it only logs).
        - unwrap / schema / allowUnknown: reading an import: where the settings are in a file, which keys and types
          exist (a function checks a value), whether unknown keys are taken.
        - source / onCompare / paste: an import handed over by the app, the changes once one is checked, the paste box.
        - removals: list keys the import lacks as "removed" (unticked).
        - keyLabel / format: how keys and values read in the rows.
        - labels: every text (functions get the numbers or names).
        - motion: "rise" (default), "none" / false, or (row, index) => playback. */}
    <SettingsTransfer class="lab-transfer" value={() => $settings} onApply={applied}
      fileName="harita-ayarlari.json" space={4} wrap={(v: Record<string, unknown>) => ({ kind: "harita", settings: v })}
      onExport={(text: string, name: string) => { $log = `dışa aktarıldı: ${name} (${text.length} karakter)`; return false }}
      exportIcon="lucide:file-down" exportable
      unwrap={(d: unknown) => d} allowUnknown={$unknown}
      schema={{ units: "string", map: "string", voice: "boolean", avoidTolls: "boolean", zoom: (v: unknown) => typeof v === "number" && v >= 1 && v <= 20 }}
      source={source} onCompare={compared} paste removals={$removals}
      keyLabel={(k: string) => NAMES[k] ?? k} format={format}
      motion={() => ($own ? slide : "rise")}
      labels={{ region: "Harita ayarları aktarımı", pastePlaceholder: "{ \"units\": \"km\" }", export: "Dışa aktar", exportHint: "Harita ayarlarını dosyaya yaz", exportButton: "Dosyaya yaz", import: "İçe al", drop: "Ayar dosyasını bırak",
        paste: "Ya da JSON yapıştır", compare: "Karşılaştır", notJson: (r: string) => `JSON okunamadı: ${r}`, notObject: "Dosyada ayar nesnesi yok",
        unknown: (k: string) => `${k} bilinmiyor, atlandı`, wrongType: (k: string, e: string, g: string) => `${k}: ${e} bekleniyordu, ${g} geldi`,
        skipped: (n: number) => `${n} anahtar atlandı`, differences: (n: number) => `${n} fark`, selectAll: "Hepsi", selected: (n: number, t: number) => `${n}/${t} seçili`,
        added: "yeni", changed: "değişti", removed: "silindi", same: "Fark yok", apply: (n: number) => `${n} değişikliği uygula`, cancel: "Kapat",
        applied: (n: number) => `${n} ayar güncellendi`, failed: (r: string) => `Uygulanamadı: ${r}`, on: "açık", off: "kapalı", empty: "boş" }} />
  </div>
}
