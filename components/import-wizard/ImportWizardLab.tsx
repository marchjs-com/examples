// ImportWizardLab: the full-featured ImportWizard example; it uses every prop at least once.
//
// Props shown here: schema, onImport, onDone, data, accept, excel, paste, header, maxRows, match, skipInvalid,
// decimal, dateOrder, step (bind:step), height, labels, motion and class.
// Use it as a reference when you need one specific option: find the prop below, copy the line.
// ImportWizardLab.test.tsx (next to this file) checks this example; it runs in MarchIDE's Tests tab when you save.
import { schema, type Field } from "march/schema"
import { Button } from "march/ui"
import { ImportWizard, matchScore, type ImportStep } from "march/workspace"
import { animate } from "march/motion"

const Product = schema({
  sku: { type: "text", label: "Stok kodu", required: true },
  name: { type: "text", label: "Ürün", required: true },
  price: { type: "money", label: "Fiyat", currency: "TRY", min: 0 },
  stock: { type: "int", label: "Stok", min: 0 },
})

// Our own matcher: suppliers call the stock code "SKU" or "Kod"; anything else falls back to the built-in score
// (matchScore: the folded name or label, then near spellings).
const match = (header: string, field: Field) => (field.name === "sku" && /^(sku|kod)$/i.test(header.trim()) ? 1 : matchScore(header, field))

// A supplier's price list. The last row has a negative stock, which the schema refuses (min: 0).
const SAMPLE = "SKU,Ürün,Fiyat,Stok\nK-01,Kurşun kalem,12.50,240\nD-02,Defter,48,85\nS-03,Suluboya,,-4"

export function ImportWizardLab() {
  // One signal per control: the bound step, the sample shown, and what the callbacks reported.
  let $step: ImportStep = "upload"
  let $data: string = SAMPLE
  let $result = "—"
  let $done = 0
  return <div sx={{ flex: "col", gap: 2 }}>
    <div sx={{ flex: ["row", "wrap"], gap: 2 }}>
      {/* bind:step drives the wizard from outside: this button jumps back to the first step. */}
      <Button size="sm" on:click={() => $step = "upload"}>Başa dön</Button>
      {/* data: a new value is read again, as if it had been pasted. */}
      <Button size="sm" on:click={() => $data = `${SAMPLE}\nP-04,Pastel boya,99,30`}>Bir satır daha</Button>
    </div>
    <p sx={{ text: "sm", color: "muted" }}>{() => `Adım: ${$step} · sonuç: ${$result} · bitiş: ${$done}`}</p>
    {/* The props, group by group:
        - schema / onImport: the records and where the valid rows go; ctx.skipped counts rows left out.
        - onDone: after a finished import, with the imported and skipped counts.
        - data: rows to start with (delimited text or rows of cells); an accessor, so the button above changes it.
        - accept / excel / paste: which files are offered, whether .xlsx is read, whether the paste box shows.
        - header: true / false / "auto" (guess from the file). maxRows: the most data rows read.
        - match: our own column matcher (above). skipInvalid={false}: the import waits until every error is fixed.
        - decimal / dateOrder: how "12.50" and 03/04/2026 are read.
        - bind:step: the current step, two-way. height: the review table's height in px.
        - labels: every text (here the step names, the Next button and the import button).
        - motion: our own step entrance (a short slide with march/motion's animate); "none" or false turns it off.
        - class: our class, used by the tests. */}
    <ImportWizard class="lab-import" schema={Product} data={() => $data}
      onImport={(rows, ctx) => { $result = `${rows.length} ürün, ${ctx.skipped} atlandı` }}
      onDone={(imported) => { $done = imported }}
      accept=".csv,.tsv,.xlsx" excel paste header="auto" maxRows={1000} match={match} skipInvalid={false}
      decimal="." dateOrder="dmy" bind:step={$step} height={220}
      labels={{ steps: { upload: "Dosya", map: "Eşle", review: "Düzelt", import: "Aktar" }, next: "Devam", importButton: (n) => `${n} ürünü ekle` }}
      motion={(el) => { animate(el, { opacity: [0, 1], transform: ["translateX(12px)", "translateX(0px)"] }, { duration: 240 }) }} />
  </div>
}
