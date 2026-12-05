// FileExplorerLab: the full-featured FileExplorer example; it uses every prop at least once.
//
// Props shown here: items, folder (bind:folder → folder + setFolder), view (bind:view → view + setView), selected
// (bind:selected → selected + setSelected), sort, onOpen, onRename, onMove, onDelete, onFiles, toolbar, labels (root,
// empty, grid, list, name, size, modified, label, count, drop), empty, motion and class. The helper sortFiles is used
// once too.
// Use it as a reference when you need one specific option: find the prop below, copy the line.
// FileExplorerLab.test.tsx (next to this file) checks this example; it runs in MarchIDE's Tests tab when you save.
import { FileExplorer, sortFiles, type FileItem, type FileSort } from "march/files"
import { Button, Segmented, Toggle } from "march/ui"

const START: FileItem[] = [
  { id: "drafts", name: "Taslaklar", folder: true, modified: "2026-12-01" },
  { id: "empty", name: "Boş kutu", folder: true, modified: "2026-11-02" },
  { id: "logo", name: "logo.svg", size: 2_400, modified: "2026-11-30", type: "image/svg+xml" },
  { id: "plan", name: "plan.md", size: 900, modified: "2026-12-03", type: "text/markdown" },
  { id: "d1", name: "taslak-2.txt", parent: "drafts", size: 120 },
  { id: "d2", name: "taslak-10.txt", parent: "drafts", size: 80 },
]

export function FileExplorerLab() {
  // The Lab's state: the list, the three bound values, our sort, a "still" switch and a log of the hooks.
  let $items: FileItem[] = START
  let $folder: string | null = null
  let $view: "grid" | "list" = "grid"
  let $selected: string[] = []
  let $sort: FileSort = "name"
  let $still = false
  let $log = "—"
  const folderName = () => $items.find((x) => x.id === $folder)?.name ?? "kök"

  return <div class="lab-fexp-root" sx={{ flex: "col", gap: 3 }}>
    <div sx={{ flex: ["row", "wrap"], gap: 2 }} style={{ alignItems: "center" }}>
      <Segmented size="sm" aria-label="Sıralama" bind:value={$sort}
        options={[{ value: "name", label: "Ad" }, { value: "size", label: "Boyut" }, { value: "modified", label: "Tarih" }, { value: "kind", label: "Tür" }]} />
      {/* bind:selected is two-way: our buttons write the selection, the explorer's clicks and keys write it back. */}
      <Button size="sm" on:click={() => { $selected = $items.filter((x) => (x.parent ?? null) === $folder).map((x) => x.id) }}>Hepsini seç</Button>
      <Button size="sm" variant="ghost" on:click={() => { $items = START; $selected = []; $folder = null; $log = "geri yüklendi" }}>Geri yükle</Button>
      <Toggle label="Hareketsiz" bind:value={$still} />
    </div>
    <p sx={{ text: "sm", color: "muted" }} class="lab-fexp-log">{() => `Klasör: ${folderName()} · Görünüm: ${$view} · Son: ${$log}`}</p>
    {/* The props, group by group:
        - items: the flat list; folder / view / selected: bound to our signals (bind: gives the value and its setter).
        - sort: a function, so it follows our Segmented; folders always come first.
        - onOpen: a file opened (double click, Enter). onRename: renaming on; a rejected promise keeps the editor open.
        - onMove: dragging on (onto a folder or a crumb). onDelete: the Delete key. onFiles: files from the system.
        - toolbar: the path bar and the grid / list switch (true is the default; the second explorer turns it off).
        - labels: every text, including count(items, selected) for the line under the list.
        - empty: our own node for an empty folder (instead of labels.empty's text).
        - motion: true (pop in, glide, fade out) or "none" / false; a function, so the Toggle switches it live.
        - class: our class on the root (the tests find this explorer by it). */}
    <FileExplorer class="lab-fexp" items={$items} bind:folder={$folder} bind:view={$view} bind:selected={$selected}
      sort={() => $sort} toolbar motion={() => ($still ? "none" : true)}
      onOpen={(f: FileItem) => { $log = `açıldı ${f.name}` }}
      onRename={(f: FileItem, name: string) => {
        if (!name.includes(".") && !f.folder) return Promise.reject(new Error("Uzantı gerekli"))
        $items = $items.map((x) => (x.id === f.id ? { ...x, name } : x))
        $log = `yeni ad ${name}`
      }}
      onMove={(ids: string[], to: string | null) => { $items = $items.map((x) => (ids.includes(x.id) ? { ...x, parent: to } : x)); $log = `taşındı ${ids.join(",")}` }}
      onDelete={(ids: string[]) => { $items = $items.filter((x) => !ids.includes(x.id)); $selected = []; $log = `silindi ${ids.join(",")}` }}
      onFiles={(files: File[], to: string | null) => {
        $items = [...$items, ...files.map((f, i) => ({ id: `new-${Date.now()}-${i}`, name: f.name, size: f.size, type: f.type, parent: to, modified: Date.now() }))]
        $log = `eklendi ${files.length}`
      }}
      labels={{
        root: "Laboratuvar", empty: "Burada hiçbir şey yok", grid: "Kutucuklar", list: "Satırlar", name: "Ad", size: "Boyut",
        modified: "Değişti", label: "Laboratuvar dosyaları", drop: "Buraya bırak",
        count: (n: number, s: number) => (s ? `${s} / ${n} seçili` : `${n} öğe`),
      }}
      empty={<div sx={{ p: 4, text: "sm", color: "muted" }} class="lab-fexp-empty">📭 Bu klasör boş — bir dosya bırakın</div>} />
    {/* A bare explorer: toolbar={false} hides the path and the switch, motion={false} keeps it still; read only (no
        hooks), so it cannot rename, move or delete. sortFiles gives the same order outside the component. */}
    <FileExplorer class="lab-fexp-bare" items={START.filter((x) => x.parent === "drafts")} folder="drafts" view="list" toolbar={false} motion={false} />
    <p sx={{ text: "sm", color: "muted" }}>{`sortFiles: ${sortFiles(START.filter((x) => !x.parent), "size", "tr").map((x) => x.name).join(", ")}`}</p>
  </div>
}
