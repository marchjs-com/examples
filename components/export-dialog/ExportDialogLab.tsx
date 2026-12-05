// ExportDialogLab: the full-featured ExportDialog example; it uses every prop at least once.
//
// Props shown here: open, onClose, rows, filtered, selected, columns, schema, formats, defaults, preview, download,
// onExport, labels, size, motion and class.
// Use it as a reference when you need one specific option: find the prop below, copy the line.
// ExportDialogLab.test.tsx (next to this file) checks this example; it runs in MarchIDE's Tests tab when you save.
import { schema } from "march/schema"
import { Button } from "march/ui"
import { ExportDialog, type ExportFile } from "march/workspace"

// A schema gives the columns their labels when `columns` is not given (the Lab uses both: see below).
const Plant = schema({
  name: { type: "text", label: "Bitki" },
  water: { type: "int", label: "Sulama (gün)" },
  sunny: { type: "bool", label: "Güneş sever" },
})
const PLANTS = [
  { name: "Aloe vera", water: 14, sunny: true },
  { name: "Paşa kılıcı", water: 21, sunny: false },
  { name: "Fesleğen", water: 2, sunny: true },
]

export function ExportDialogLab() {
  // One signal per control: open, which column list to use, and what onExport received.
  let $open = false
  let $own = false
  let $file = "—"
  return <div sx={{ flex: "col", gap: 2 }}>
    <div sx={{ flex: ["row", "wrap"], gap: 2 }}>
      <Button size="sm" on:click={() => $open = true}>Aç</Button>
      <Button size="sm" on:click={() => $own = !$own}>{() => ($own ? "Şema sütunları" : "Kendi sütunlarım")}</Button>
    </div>
    <p sx={{ text: "sm", color: "muted" }}>{() => `Dosya: ${$file}`}</p>
    {/* The props, group by group:
        - open / onClose: shown while true; onClose runs on Cancel, Escape, × and after an export.
        - rows / filtered / selected: every row, plus the two scopes the person may choose instead.
        - columns: our own list (when $own) or, without it, schema: the schema's fields and labels.
        - formats: which formats, in which order. defaults: the starting choices.
        - preview: how many rows the preview shows (false hides it).
        - download={false}: nothing is saved on the device; onExport gets the file instead.
        - labels: every text (here the title, the button and the summary).
        - size / motion: the dialog's width and entrance ("rise"; false would also stop the column glide).
        - class: our class, used by the tests. */}
    <ExportDialog class="lab-export" open={$open} onClose={() => $open = false}
      rows={PLANTS} filtered={PLANTS.filter((p) => p.sunny)} selected={[PLANTS[2]!]}
      columns={() => ($own ? [{ key: "name", label: "Ad" }, { key: "water", label: "Gün" }] : undefined)} schema={Plant}
      formats={["csv", "json", "xlsx"]} defaults={{ format: "json", filename: "bitkiler", header: true }}
      preview={3} download={false}
      onExport={(f: ExportFile) => { $file = `${f.name} (${f.rows} satır)` }}
      labels={{ title: "Bitkileri dışa aktar", export: "Oluştur", summary: (r, c) => `${r} bitki · ${c} alan` }}
      size="lg" motion="rise" />
  </div>
}
