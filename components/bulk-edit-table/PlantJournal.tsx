// PlantJournal: a creative, simple BulkEditTable. The plants on a balcony live in one small table.
//
// What it shows and why: a schema alone is enough to get a spreadsheet. Select a column and drag the little square at
// the corner of the selection downwards: the watering days continue as a series (1, 2 -> 3, 4...). Typing "evet" or
// "hayır" fills the yes/no column, and a date can be typed as 05.12.2026 or 2026-12-05; both are read.
import { BulkEditTable } from "march/components/entry/bulk-edit-table"
import { schema } from "march/schema"

// The schema describes one row. `type` picks the cell editor and how text is read: "text", "int" (whole number, with
// min / max), "date" and "bool" (a checkbox that also understands yes/no words). `label` is the column title and
// `required` marks the cell as an error while it is empty.
const Plant = schema({
  plant: { type: "text", label: "Bitki", required: true },
  every: { type: "int", label: "Kaç günde bir", min: 1, max: 30 },
  last: { type: "date", label: "Son sulama" },
  sunny: { type: "bool", label: "Güneşte" },
})

export function PlantJournal() {
  // - schema: the field definitions above (columns appear in the same order).
  // - label: the grid's accessible name for screen readers.
  // - height: the scrolling area in px; the table draws only the rows in view.
  // - tools: turn single toolbar tools off; there is nothing to save to, so the save button and the count are hidden.
  // - rows: the starting records; they are plain objects keyed by the schema's field names (dates are ISO strings).
  return <BulkEditTable schema={Plant} label="Saksılar" height={260} tools={{ save: false, count: false }}
    rows={[
      { plant: "Fesleğen", every: 1, last: "2026-11-24", sunny: true },
      { plant: "Biberiye", every: 3, last: "2026-11-22", sunny: true },
      { plant: "Paşa kılıcı", every: 14, last: "2026-11-10", sunny: false },
      { plant: "Lavanta", every: 5, last: "2026-11-20", sunny: true },
    ]} />
}
