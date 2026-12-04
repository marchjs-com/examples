// PriceListImport: a real-life BulkEditTable. A stationery shop's price list, updated from the supplier's Excel file.
//
// What it shows and why: copy columns from a spreadsheet and press Ctrl+V on the Fiyat column. Turkish numbers like
// "1.250,90", status names like "Yayında" and dates like 25.11.2026 are read correctly by the schema. A cell that cannot
// be read keeps what was typed and gets a red corner; "Sonraki hata" in the toolbar jumps to it. Save sends only the
// rows that changed, so the server call stays small.
import { BulkEditTable, type BulkChanges } from "march/components/entry/bulk-edit-table"
import { schema } from "march/schema"
import { Card, Alert } from "march/ui"

// The schema is both the column list and the validator.
// - `pattern` + `patternMessage`: the stock code must look like "KL-001"; the message is the tooltip of the red flag.
// - `readonly`: existing codes cannot be edited in place (new rows can still fill them).
// - `max`: longest text; `min`: smallest number. `money` reads currency marks and both decimal styles.
// - "pick" options are matched by value OR by label when pasted, ignoring case and accents.
const Product = schema({
  sku: { type: "text", label: "Stok kodu", required: true, pattern: /^[A-Z]{2}-\d{3}$/, patternMessage: "Biçim: KL-001", readonly: true },
  name: { type: "text", label: "Ürün", required: true, max: 60 },
  price: { type: "money", label: "Fiyat", currency: "TRY", required: true, min: 0 },
  stock: { type: "int", label: "Stok", min: 0 },
  status: { type: "pick", label: "Durum", options: [{ value: "live", label: "Yayında" }, { value: "draft", label: "Taslak" }, { value: "out", label: "Tükendi" }] },
  until: { type: "date", label: "Kampanya sonu" },
})

// The record type and the starting list (what the shop has today).
type Product = { sku: string; name: string; price: number | null; stock: number | null; status: string | null; until: string | null }
const LIST: Product[] = [
  { sku: "KL-001", name: "Kurşun kalem HB", price: 12.5, stock: 240, status: "live", until: null },
  { sku: "KL-002", name: "Tükenmez kalem mavi", price: 18, stock: 180, status: "live", until: null },
  { sku: "DF-010", name: "Spiralli defter A4", price: 48, stock: 85, status: "live", until: "2026-12-31" },
  { sku: "DF-011", name: "Kareli defter A5", price: 36, stock: 0, status: "out", until: null },
  { sku: "BY-100", name: "Suluboya 12 renk", price: 165, stock: 12, status: "draft", until: null },
  { sku: "BY-101", name: "Pastel boya 24 renk", price: 92, stock: 40, status: "live", until: null },
]

export function PriceListImport() {
  // The text of the result banner; a variable the markup below re-reads.
  let $result = "Henüz kaydedilmedi"
  // A pretend server call. onSave may return a promise: the table waits for it, and when it resolves the current values
  // become the new "saved" state (the change dots disappear). Throw inside to keep the changes instead.
  // `changes` = { added, updated, removed } lists only what differs from the last saved state.
  const save = (rows: Product[], changes: BulkChanges<Product>) => new Promise<void>((done) => setTimeout(() => {
    $result = `${changes.updated.length} ürün güncellendi, ${changes.added.length} eklendi, ${changes.removed.length} silindi (${rows.length} satır gönderildi)`
    done()
  }, 500))
  return <Card title="Fiyat listesi" subtitle="Tedarikçi dosyasından yapıştırın, kontrol edin, kaydedin">
    {/* The banner shows what the last save sent. */}
    <Alert tone="info" title="Son kayıt">{() => $result}</Alert>
    {/* - schema / rows / height: fields, starting records and the scrolling area in px.
        - decimal="," and dateOrder="dmy": ambiguous text ("1.250" or "03/04/2026") is read the Turkish way.
        - maxRows: pasting or adding stops at 500 rows.
        - newRow: new rows start as drafts, so nobody publishes an unfinished product by accident.
        - columns: order and options of the columns; `aggregate: "sum"` shows the price total in the footer.
        - onSave: makes the Save button appear and runs `save` above. */}
    <BulkEditTable schema={Product} rows={LIST} height={330} decimal="," dateOrder="dmy" maxRows={500}
      newRow={() => ({ status: "draft" })}
      columns={["sku", "name", { key: "price", aggregate: "sum", width: 150 }, "stock", "status", "until"]}
      onSave={save} />
  </Card>
}
