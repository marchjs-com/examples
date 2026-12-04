import { PhotoEditor, type Editor } from "march/photo-editor"
import { formatFileSize } from "march/photo"
import { Button, Badge } from "march/ui"

// ProductRetouch: a shop's product-photo station. The editor opens the sample photo in the "photography" arrangement
// (histogram, navigator, adjustments, layers), and the page around it adds its own quick actions and an export list.
// It shows the three ways your page talks to the editor:
//   - api={(ed) => …} hands you the Editor controller once; keep it and call ed.run("<command id>") from your own
//     buttons. Every menu entry is a command with an id, so anything in the menus can be a button of yours too.
//   - onChange fires after every change of the document (live ones while dragging too), here to show how many steps
//     the history holds.
//   - onExport receives each exported file (File › Export As… or Quick Export), here listed with its size; in a real
//     shop you would upload the Blob instead.
// Use this pattern to embed the editor in a workflow: your buttons for the common steps, the editor for everything else.

export function ProductRetouch() {
  // The controller arrives through `api` after the editor is built; until then the buttons are disabled.
  let $editor: Editor | null = null
  // How many steps the document's history holds, and the exported files.
  let $edits = 0
  let $exports: { name: string; size: number }[] = []
  // Run a command of the editor by its id (the same ids the menus and the command palette use).
  const run = (id: string) => $editor?.run(id)
  return <div sx={{ flex: "col", gap: 2 }}>
    {/* Our own toolbar above the editor: three commands of the editor as one-click steps, and the history step counter. */}
    <div sx={{ flex: ["row", "wrap", "center"], gap: 2 }}>
      {/* image.autoTone: the engine reads the photo's histogram and picks levels / contrast for it, one undo step. */}
      <Button size="sm" disabled={!$editor} on:click={() => run("image.autoTone")}>Otomatik ton</Button>
      {/* image.autoColor: neutralizes a colour cast (auto white balance). */}
      <Button size="sm" disabled={!$editor} on:click={() => run("image.autoColor")}>Otomatik renk</Button>
      {/* file.quickExport: exports a PNG of the whole picture; it arrives in onExport below. */}
      <Button size="sm" variant="secondary" disabled={!$editor} on:click={() => run("file.quickExport")}>PNG olarak al</Button>
      {/* edit.undo: the editor's own history, the same as Ctrl+Z. */}
      <Button size="sm" variant="ghost" disabled={!$editor} on:click={() => run("edit.undo")}>Geri al</Button>
      <Badge>{`adım: ${$edits}`}</Badge>
    </div>
    <PhotoEditor
      // No documents: the editor opens its generated sample photo (sample defaults to true).
      workspace="photography"
      height="36rem"
      api={(ed) => { $editor = ed }}
      onChange={(doc) => { $edits = doc.history.steps.length }}
      onExport={(file, name) => { $exports = [...$exports, { name, size: file.size }] }}
      labels={{ editor: "Ürün fotoğrafı rötuşu" }}
    />
    {/* The export list: name and size of every file the editor handed over. */}
    <div sx={{ flex: "col", gap: 1 }} aria-live="polite">
      {$exports.length === 0 ? <span>Henüz dışa aktarılan dosya yok.</span> : null}
      {$exports.map((f) => <span>{`${f.name} · ${formatFileSize(f.size)}`}</span>)}
    </div>
  </div>
}
