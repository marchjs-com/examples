// BookShelfImport: a creative, simple ImportWizard. Paste your reading list from any spreadsheet and watch it land
// on a little bookshelf.
//
// What it shows and why: the smallest useful import. A schema says what a book is (a title is required, the year is
// a whole number, "read" is yes / no); the wizard does the rest: it finds the separator and the header row, matches
// the columns by name ("Kitap adı" finds `title` through its label), reads every cell as its field's type and lets the
// person fix a bad year in place before importing.
// `data` starts the wizard with a sample, as if it had been pasted, so the steps can be tried at once.
// Keyboard: every step is a form; after Next / Back the focus moves to the step's title, so a screen reader says where
// you are.
import { schema } from "march/schema"
import { Badge } from "march/ui"
import { ImportWizard } from "march/workspace"

// What one book is. The labels are what the column matching compares the file's headers with.
const Book = schema({
  title: { type: "text", label: "Kitap adı", required: true },
  author: { type: "text", label: "Yazar" },
  year: { type: "int", label: "Yıl", min: 1000, max: 2100 },
  read: { type: "bool", label: "Okudum" },
})

// A list as a spreadsheet copies it: tabs between the cells. "evet" / "hayır" are read as yes / no, and "bin
// dokuz yüz" is not a number, so the review step marks it for fixing.
const SAMPLE = "Kitap adı\tYazar\tYıl\tOkudum\nKürk Mantolu Madonna\tSabahattin Ali\t1943\tevet\nTutunamayanlar\tOğuz Atay\t1972\thayır\nİnce Memed\tYaşar Kemal\tbin dokuz yüz\tevet"

export function BookShelfImport() {
  // The imported books: each import adds them to the shelf.
  let $books: { title: string; year?: number | null }[] = []
  return <div sx={{ flex: "col", gap: 3, p: 3 }}>
    {/* onImport gets only the valid rows (rows with errors are skipped unless they were fixed in the review step).
        It may return a promise; here it simply keeps the books. */}
    <ImportWizard schema={Book} data={SAMPLE} onImport={(rows) => { $books = [...$books, ...rows] }} />
    {/* The shelf: one badge per imported book. */}
    <div sx={{ flex: ["row", "wrap"], gap: 1 }}>
      {() => $books.map((b) => <Badge>{`📘 ${b.title}${b.year ? ` (${b.year})` : ""}`}</Badge>)}
    </div>
  </div>
}
