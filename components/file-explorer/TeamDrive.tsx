// TeamDrive: a real shared drive for a small architecture office. Folders per project, rows with size and date, a
// sort switch, renaming in place, Delete with an undo, files dropped from the desktop land in the open folder, and an
// opened file shows its details on the side.
//
// What it shows:
// - `view` and `sort` are ours: `bind:view` follows the explorer's own grid / list switch, and a Segmented above
//   changes the sort (folders always stay first; "file2" comes before "file10").
// - `onRename(item, name)` turns renaming on (F2, double click on the name, a slow second click). Returning a
//   rejected promise keeps the editor open: here a name with "/" is refused.
// - `onDelete(ids)` is the Delete key on the selection; we keep the removed items for "Geri al".
// - `onFiles(files, folder)` takes files dropped (or pasted) from the system; we only add them to the list here, a
//   real app would upload them first.
// - `onOpen(item)` is a file opened (double click or Enter); folders open in place by themselves.
// When to use it: any document storage, attachments area or asset library with folders.
import { FileExplorer, type FileItem, type FileSort } from "march/files"
import { Button, Card, Segmented } from "march/ui"

const START: FileItem[] = [
  { id: "p-kadikoy", name: "Kadıköy Konut", folder: true, modified: "2026-11-28" },
  { id: "p-urla", name: "Urla Bağ Evi", folder: true, modified: "2026-10-03" },
  { id: "brief", name: "Ofis kuralları.pdf", size: 182_000, modified: "2026-01-12", type: "application/pdf" },
  { id: "k-plan1", name: "kat-plani-1.dwg", parent: "p-kadikoy", size: 4_800_000, modified: "2026-11-27" },
  { id: "k-plan10", name: "kat-plani-10.dwg", parent: "p-kadikoy", size: 5_100_000, modified: "2026-11-28" },
  { id: "k-plan2", name: "kat-plani-2.dwg", parent: "p-kadikoy", size: 4_900_000, modified: "2026-11-20" },
  { id: "k-cost", name: "maliyet.csv", parent: "p-kadikoy", size: 12_400, modified: "2026-11-25", type: "text/csv" },
  { id: "u-render", name: "on-cephe.png", parent: "p-urla", size: 2_300_000, modified: "2026-10-01", type: "image/png" },
  { id: "u-notes", name: "musteri-notlari.md", parent: "p-urla", size: 3_100, modified: "2026-09-18", type: "text/markdown" },
]

export function TeamDrive() {
  let $items: FileItem[] = START
  let $folder: string | null = null
  let $view: "grid" | "list" = "list"
  let $sort: FileSort = "name"
  let $opened: FileItem | null = null
  // What the last Delete removed, so "Geri al" can bring it back.
  let $trash: FileItem[] = []

  const rename = (f: FileItem, name: string) => {
    if (name.includes("/")) return Promise.reject(new Error("Ad / içeremez"))
    $items = $items.map((x) => (x.id === f.id ? { ...x, name, modified: Date.now() } : x))
  }
  // Removing a folder removes what is inside it too (any depth).
  const remove = (ids: string[]) => {
    const gone = new Set(ids)
    let grew = true
    while (grew) { grew = false; for (const x of $items) if (x.parent && gone.has(x.parent) && !gone.has(x.id)) { gone.add(x.id); grew = true } }
    $trash = $items.filter((x) => gone.has(x.id))
    $items = $items.filter((x) => !gone.has(x.id))
  }
  // Files from the desktop: one item each, in the folder that was open when they were dropped.
  const add = (files: File[], to: string | null) => {
    const now = Date.now()
    $items = [...$items, ...files.map((f, i) => ({ id: `up-${now}-${i}`, name: f.name, parent: to, size: f.size, type: f.type, modified: now }))]
  }

  return <div sx={{ flex: "col", gap: 3 }}>
    <div sx={{ flex: "row", gap: 2 }} style={{ alignItems: "center", flexWrap: "wrap" }}>
      <Segmented size="sm" aria-label="Sırala" bind:value={$sort}
        options={[{ value: "name", label: "Ad" }, { value: "modified", label: "Tarih" }, { value: "size", label: "Boyut" }, { value: "kind", label: "Tür" }]} />
      {/* A new folder is just one more item with folder: true, in the open folder. */}
      <Button size="sm" icon="lucide:folder-plus" on:click={() => { $items = [...$items, { id: `f-${Date.now()}`, name: "Yeni klasör", folder: true, parent: $folder, modified: Date.now() }] }}>Yeni klasör</Button>
      {() => ($trash.length ? <Button size="sm" variant="ghost" icon="lucide:undo-2" on:click={() => { $items = [...$items, ...$trash]; $trash = [] }}>{`Geri al (${$trash.length})`}</Button> : null)}
    </div>
    <div sx={{ flex: ["row", "wrap"], gap: 3 }} style={{ alignItems: "flex-start" }}>
      <div style={{ flex: "2 1 22rem", minWidth: "0" }}>
        <FileExplorer items={$items} bind:folder={$folder} bind:view={$view} sort={() => $sort}
          labels={{ root: "Ekip sürücüsü", label: "Ekip dosyaları", drop: "Bırakın, bu klasöre eklensin" }}
          onOpen={(f: FileItem) => { $opened = f }} onRename={rename} onDelete={remove} onFiles={add}
          onMove={(ids: string[], to: string | null) => { $items = $items.map((x) => (ids.includes(x.id) ? { ...x, parent: to } : x)) }} />
      </div>
      {/* The details panel: the explorer told us which file was opened; a real app would show FilePreview here. */}
      {() => {
        const f = $opened
        return f ? <div style={{ flex: "1 1 14rem" }}>
          <Card title={f.name} subtitle="Dosya ayrıntıları" actions={[<Button size="sm" variant="ghost" on:click={() => { $opened = null }}>Kapat</Button>]}>
            <p sx={{ text: "sm" }}>{`Boyut: ${((f.size ?? 0) / 1_000_000).toFixed(2)} MB`}</p>
            <p sx={{ text: "sm", color: "muted" }}>{`Değişti: ${new Date(f.modified ?? 0).toLocaleDateString("tr-TR")}`}</p>
          </Card>
        </div> : null
      }}
    </div>
  </div>
}
