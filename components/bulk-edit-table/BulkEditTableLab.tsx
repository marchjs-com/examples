// BulkEditTableLab: the full-featured BulkEditTable example; it uses every prop at least once.
//
// Props shown here: schema (columns, field types and validation), rows, columns, newRow, maxRows, onChange, onSave,
// tools, fillHandle, paste, grow, dirtyMarks, decimal, dateOrder, undo (a shared undo history), height, rowHeight,
// columnMenu, motion, labels, label, api (a handle to drive the table from outside) and class.
// Use it as a reference when you need one specific option: find the prop below, copy the line.
// BulkEditTableLab.test.tsx (next to this file) checks this example; it runs in MarchIDE's Tests tab when you save.
import { BulkEditTable, type BulkEditApi, type BulkChanges } from "march/components/entry/bulk-edit-table"
import { schema } from "march/schema"
import { undoHistory } from "march/managers/undo"
import { Button } from "march/ui"

// The schema is the single source of truth: it gives the table its columns (in this order), the editor of each cell,
// how pasted text is read and which values are errors. Each field has a `type`, a `label` (the column title) and rules
// such as `required`, `min` or `max`. "pick" fields list their `options` as { value, label }; pasted text matches an
// option by value OR label.
const Expense = schema({
  day: { type: "date", label: "Tarih", required: true },
  kind: { type: "pick", label: "Tür", required: true, options: [{ value: "travel", label: "Yol" }, { value: "meal", label: "Yemek" }, { value: "office", label: "Ofis" }] },
  amount: { type: "money", label: "Tutar", currency: "TRY", required: true, min: 0 },
  receipt: { type: "bool", label: "Fiş var" },
  note: { type: "text", label: "Açıklama", max: 80 },
}, {
  // A row rule: the schema's own `validate(values)` sees the whole row and returns { field: message } to flag cells.
  // Here a big amount needs a note, which a single-field rule cannot express.
  validate: (v) => (Number(v.amount) > 1000 && !v.note ? { note: "1000 TL üstüne açıklama yazın" } : null),
})
// The TypeScript shape of one record (the table hands you arrays of these).
type Expense = { day: string | null; kind: string | null; amount: number | null; receipt: boolean; note: string }
// The starting rows: dates are ISO strings, "kind" holds an option value, not its label.
const START: Expense[] = [
  { day: "2026-11-03", kind: "travel", amount: 240, receipt: true, note: "Havalimanı servisi" },
  { day: "2026-11-04", kind: "meal", amount: 385.5, receipt: true, note: "" },
  { day: "2026-11-06", kind: "office", amount: 90, receipt: false, note: "Yazıcı kâğıdı" },
]
// What the "Örnek yapıştır" button pastes: tab-separated lines like Excel copies them. It shows the paste reader at
// work: Turkish numbers ("212,40", "1.450"), option labels ("Yemek"), a Turkish date (10.11.2026), yes/no words
// ("evet", "hayır"), one unreadable amount ("bilinmiyor") and one big amount without a note.
const SAMPLE = "10.11.2026\tYemek\t212,40\tevet\t\n11.11.2026\tYol\t1.450\thayır\t\n12.11.2026\tOfis\tbilinmiyor\tx\tToner"

export function BulkEditTableLab() {
  // State shown next to the table: the current rows, their count and the last save report.
  let $rows = START
  let $count = START.length
  let $saved = "—"
  // Two toggles driven by buttons: dense row height and an empty list (to see `labels.empty`).
  let $dense = false
  let $empty = false
  // The table's api object arrives through the `api` prop (see the bottom of the markup); the buttons call it.
  let api: BulkEditApi<Expense> | undefined
  // A history made by the Lab and given to the table through `undo`: because we own it, a button OUTSIDE the table
  // can undo what happens inside it (a paste, a fill, an edit), each as one step.
  const history = undoHistory({ limit: 50 })
  return <div sx={{ flex: "col", gap: 2 }}>
    {/* The control row. It only drives the table from outside:
        - "Örnek yapıştır" calls api.paste(text, at): `at.r = grid().table.rows().length` (the number of rows) means "after the last row", so the text is
          appended; the table grows (`grow`) and reads every cell by its field type.
        - "Sorunlu hücre" calls api.nextError(): the cursor jumps to the next invalid cell and the cell pulses.
        - "Geçmişten geri al" undoes one step of the shared `history`.
        - The last two flip the signals that `rowHeight` and `rows` read below. */}
    <div sx={{ flex: ["row", "wrap"], gap: 2 }}>
      <Button size="sm" on:click={() => api?.paste(SAMPLE, { r: api.grid().table.rows().length, c: 0 })}>Örnek yapıştır</Button>
      <Button size="sm" on:click={() => api?.nextError()}>Sorunlu hücre</Button>
      <Button size="sm" on:click={() => void history.undo()}>Geçmişten geri al</Button>
      <Button size="sm" on:click={() => $dense = !$dense}>{() => ($dense ? "Rahat satırlar" : "Sıkı satırlar")}</Button>
      <Button size="sm" on:click={() => $empty = !$empty}>{() => ($empty ? "Masrafları geri getir" : "Listeyi boşalt")}</Button>
    </div>
    {/* The visible output of the values the table reports through onChange and onSave. */}
    <p sx={{ text: "sm", color: "muted" }}>{() => `Kayıt: ${$count} · Son kayıt: ${$saved}`}</p>
    {/* The table itself, prop group by prop group:
        - schema / label / class / height: the field definitions, the accessible name of the grid, a class for your own
          styling and tests, and the height of the scrolling area in px.
        - rows: a getter, so the table reloads when the empty toggle flips (a new value also clears its own history).
        - columns: which fields to show and in which order. A string is a schema key; an object adds DataGrid column
          options: `aggregate: "sum"` writes a total in the footer, `width` sets the column width in px.
        - newRow: the values a freshly added row starts with (everything else uses the schema defaults).
        - maxRows: adding, duplicating and pasting stop at this many rows.
        - onChange: runs after every change with all rows; onSave: runs from the "Gönder" button with the rows and
          { added, updated, removed } so you can send only what changed. It is hidden when no onSave is given.
        - tools: an object turns single toolbar tools on or off (all on here).
        - fillHandle (drag the square at the corner of a selection), paste (Ctrl+V from a sheet), grow (a long paste
          adds rows) and dirtyMarks (dots on changed cells, a bar on new rows) are switches; all default to on.
        - decimal / dateOrder: how ambiguous pasted text is read ("1.450" as a thousand, "03/04" as day-month).
        - undo: the shared history made above. rowHeight: a getter, so it follows the "Sıkı satırlar" button.
        - columnMenu: the ⋮ menu in each column header (sort, pin, hide).
        - motion: each animation (added / removed rows, error shake, jump pulse) takes { duration } or false.
        - labels: replaces any text the table writes; some are functions of a count.
        - api: gives us the handle that the buttons above use. */}
    <BulkEditTable schema={Expense} label="Masraf formu" class="lab-bulk" height={300}
      rows={() => ($empty ? [] : $rows)}
      columns={["day", "kind", { key: "amount", aggregate: "sum", width: 150 }, "receipt", { key: "note", width: 220 }]}
      newRow={() => ({ day: "2026-11-25", receipt: false })}
      maxRows={20}
      onChange={(rows: Expense[]) => { $rows = rows; $count = rows.length }}
      onSave={(rows: Expense[], ch: BulkChanges<Expense>) => { $saved = `${rows.length} satır (${ch.added.length} yeni, ${ch.removed.length} silinen)` }}
      tools={{ add: true, duplicate: true, remove: true, fill: true, undo: true, errors: true, count: true, save: true }}
      fillHandle paste grow dirtyMarks decimal="," dateOrder="dmy"
      undo={history}
      rowHeight={() => ($dense ? 30 : 40)}
      columnMenu
      motion={{ added: { duration: 320 }, removed: { duration: 220 }, error: { duration: 420 }, jump: false }}
      labels={{ add: "Masraf ekle", save: "Gönder", errors: (n: number) => `${n} satırda sorun`, rows: (n: number) => `${n} masraf`, empty: "Masraf yok" }}
      api={(a: BulkEditApi<Expense>) => { api = a }} />
  </div>
}
