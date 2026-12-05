// PlaylistExport: a creative, simple ExportDialog. Save your road-trip playlist as a file you can share or open in a
// spreadsheet.
//
// What it shows and why: the dialog needs only `open`, `onClose` and `rows`. Without `columns` it takes them from
// the first row's keys; the person still picks the format (CSV, Excel, TSV, JSON), ticks and orders the columns and
// sees the first rows of the file before downloading it.
// Keyboard: the dialog traps focus and Escape closes it; in the column list, Space lifts a column, the arrow keys move
// it and Space drops it (each move is announced).
import { Button } from "march/ui"
import { ExportDialog } from "march/workspace"

// The playlist: plain objects, so their keys become the columns.
const SONGS = [
  { track: 1, title: "Yol Türküsü", artist: "Deniz", minutes: 3.4 },
  { track: 2, title: "Sahil Yolu", artist: "Ece", minutes: 4.1 },
  { track: 3, title: "Gece Otobüsü", artist: "Mert", minutes: 2.9 },
]

export function PlaylistExport() {
  // The dialog is shown while $open is true; onClose sets it back (Cancel, Escape, × and after the download).
  let $open = false
  return <div sx={{ flex: "col", gap: 2, p: 3 }}>
    <Button variant="primary" on:click={() => $open = true}>🎵 Listeyi kaydet</Button>
    {/* defaults: the starting file name; the format and everything else stay the person's choice. */}
    <ExportDialog open={$open} onClose={() => $open = false} rows={SONGS} defaults={{ filename: "yol-listesi" }} />
  </div>
}
