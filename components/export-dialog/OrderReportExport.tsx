// OrderReportExport: a real-life ExportDialog. An order list with a filter and a selection, exported for the
// accountant: all orders, only the filtered ones or only the picked ones, with a computed "VAT included" column.
//
// What it shows and why:
// - `filtered` and `selected`: passing them adds the "Filtered" and "Selected" choices; the summary under the dialog
//   counts the rows of the chosen scope.
// - `columns`: labels for the headers, a computed column (`value(row)`) and one that starts unticked (`on: false`).
// - `defaults`: what the accountant's spreadsheet expects in Turkey: semicolons between cells and comma decimals.
// - `onExport(file)`: the app sees the file too (here a line in the history; it could be uploaded instead).
import { Button, Checkbox, Card } from "march/ui"
import { ExportDialog, type ExportFile } from "march/workspace"

const ORDERS = [
  { no: 1041, customer: "Ayşe Yılmaz", total: 1250.5, paid: true, date: "2026-11-02" },
  { no: 1042, customer: "Mert Kaya", total: 89.9, paid: false, date: "2026-11-03" },
  { no: 1043, customer: "Elif Demir", total: 432, paid: true, date: "2026-11-03" },
  { no: 1044, customer: "Can Öztürk", total: 2210, paid: true, date: "2026-11-05" },
]
type Order = (typeof ORDERS)[number]

// The columns: header labels, a computed one and a date that is off unless ticked.
const COLUMNS = [
  { key: "no", label: "Sipariş" },
  { key: "customer", label: "Müşteri" },
  { key: "total", label: "Tutar" },
  { key: "vat", label: "KDV dahil", value: (o: Order) => Math.round(o.total * 120) / 100 },
  { key: "paid", label: "Ödendi" },
  { key: "date", label: "Tarih", on: false },
]

export function OrderReportExport() {
  let $open = false
  let $onlyPaid = true
  let $picked: Order[] = [ORDERS[1]!]
  let $history: string[] = []
  return <Card title="Siparişler">
    <div sx={{ flex: ["row", "wrap"], gap: 2 }}>
      {/* The page's own filter: the dialog gets its result as `filtered`. */}
      <Checkbox bind:value={$onlyPaid} label="Yalnız ödenenler" />
      <Button size="sm" on:click={() => $picked = ORDERS.slice(2)}>Son ikisini seç</Button>
      <Button variant="primary" on:click={() => $open = true}>Muhasebeye aktar</Button>
    </div>
    <ExportDialog open={$open} onClose={() => $open = false} rows={ORDERS} columns={COLUMNS}
      filtered={() => ORDERS.filter((o) => !$onlyPaid || o.paid)} selected={() => $picked}
      defaults={{ filename: "siparisler-kasim", delimiter: ";", decimal: ",", scope: "filtered" }}
      onExport={(f: ExportFile) => { $history = [...$history, `${f.name} · ${f.rows} sipariş`] }} />
    {/* What onExport reported: one line per file written. */}
    <ul sx={{ m: 0, p: 3 }}>{() => $history.map((h) => <li>{h}</li>)}</ul>
  </Card>
}
