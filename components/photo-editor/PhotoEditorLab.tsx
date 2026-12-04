import { PhotoEditor, type Editor, type Plugin, type Workspace } from "march/photo-editor"
import { Segmented, Toggle, Button, Badge } from "march/ui"

// PhotoEditorLab: every PhotoEditor prop in one place, so you can see what each one changes and copy the line you need.
// PhotoEditor is a complete, layered photo editor (layers with blend modes and masks, selections, 60+ tools with a
// pressure brush engine, transforms, type, adjustment layers, filters, history, PSD and PNG/JPEG/WebP/TIFF export) on
// March's headless document core, march/image/doc. It is its own package entry (march/photo-editor), so pages that do
// not show it never load it.
//
// Props shown below:
//   documents    what to open: sizes ({ width, height, background }), image files / bytes, or ready ImageDocuments
//   sample       open the generated sample photo when no document is given (default true)
//   workspace    the panel arrangement: essentials, photography, painting or design
//   tools        which tools the toolbar shows, by id (default: all)
//   panels       which panels exist, by id (default: all)
//   menu, optionsBar, toolbar, statusBar, dock, workspaceSwitcher: each part of the window on or off
//   uiColor      dark (default), darker, medium or light
//   motion       the interface's animations (panels, tool switching, handles, marching ants); reduced motion always wins
//   prefs        preferences to start with (units, history steps, cursors, checkerboard…)
//   plugins      your own tools, panels, filters and commands ({ id, name, setup(api) })
//   api          receives the Editor controller (run commands, open documents, the scripting facade editor.api)
//   onChange / onExport / onSave: what happened, as events
//   labels       your own texts (the editor's name, the panel area…)
//   height, class
// workspace, uiColor and motion are read when the editor is built, so changing them builds a new editor (the function
// child below); the part switches are read live.

// A plugin: one command of ours, "Add watermark layer", shown in the Plugins menu and in the command palette (Ctrl+F).
// setup(api) runs once per editor; api.addCommand adds a command like the built-in ones (id, English label, menu path,
// run). Its run gets the editor: we add a layer through the scripting facade, as one undo step.
const watermark: Plugin = {
  id: "watermark", name: "Filigran",
  setup(api) {
    api.addCommand({
      id: "watermark.add", label: "Add Watermark Layer", menu: "Plugins",
      run: (ed) => { ed.api.doc?.layers.add("Filigran") },
    })
  },
}

// Tool sets for the "tools" prop (ids of the built-in tools).
const TOOL_SETS: Record<string, string[] | undefined> = {
  all: undefined,
  paint: ["brush", "pencil", "eraser", "paint-bucket", "gradient", "eyedropper", "hand", "zoom"],
  select: ["move", "marquee-rect", "lasso", "magic-wand", "quick-selection", "crop", "hand", "zoom"],
}

export function PhotoEditorLab() {
  // Settings that build a new editor when they change.
  let $workspace = "essentials" as Workspace
  let $ui = "dark" as "dark" | "darker" | "medium" | "light"
  let $motion = true
  let $tools = "all"
  let $blank = false
  // Part switches: read live by the editor.
  let $menu = true
  let $optionsBar = true
  let $toolbar = true
  let $statusBar = true
  let $dock = true
  let $switcher = true
  // What the events report.
  let $editor: Editor | null = null
  let $layers = 0
  let $exported = "yok"
  // Count the active document's layers (the scripting facade lists them).
  const recount = () => { $layers = $editor?.api.doc?.layers.list().length ?? 0 }
  return <div sx={{ flex: "col", gap: 2 }}>
    {/* The settings that rebuild the editor. */}
    <div sx={{ flex: ["row", "wrap", "center"], gap: 2 }}>
      <Segmented aria-label="Çalışma alanı" bind:value={$workspace} options={[
        { value: "essentials", label: "Temel" }, { value: "photography", label: "Fotoğraf" },
        { value: "painting", label: "Boyama" }, { value: "design", label: "Tasarım" }]} />
      <Segmented aria-label="Arayüz rengi" bind:value={$ui} options={[
        { value: "dark", label: "Koyu" }, { value: "darker", label: "Daha koyu" }, { value: "medium", label: "Orta" }, { value: "light", label: "Açık" }]} />
      <Segmented aria-label="Araçlar" bind:value={$tools} options={[
        { value: "all", label: "Tüm araçlar" }, { value: "paint", label: "Boyama" }, { value: "select", label: "Seçim" }]} />
      <Toggle label="Boş sayfa" bind:value={$blank} />
      <Toggle label="Hareket" bind:value={$motion} />
    </div>
    {/* The part switches. */}
    <div sx={{ flex: ["row", "wrap", "center"], gap: 2 }}>
      <Toggle label="Menü çubuğu" bind:value={$menu} />
      <Toggle label="Seçenekler çubuğu" bind:value={$optionsBar} />
      <Toggle label="Araç çubuğu" bind:value={$toolbar} />
      <Toggle label="Durum çubuğu" bind:value={$statusBar} />
      <Toggle label="Paneller" bind:value={$dock} />
      <Toggle label="Alan seçici" bind:value={$switcher} />
    </div>
    {/* Our own buttons driving the editor through its controller: the plugin's command and the built-in undo. */}
    <div sx={{ flex: ["row", "wrap", "center"], gap: 2 }}>
      <Button size="sm" class="lab-watermark" disabled={!$editor} on:click={() => { $editor?.run("watermark.add"); recount() }}>Filigran katmanı ekle</Button>
      <Button size="sm" variant="ghost" disabled={!$editor} on:click={() => { $editor?.run("edit.undo"); recount() }}>Geri al</Button>
      <Badge class="lab-layers">{`katman: ${$layers}`}</Badge>
      <Badge>{`dışa aktarılan: ${$exported}`}</Badge>
    </div>
    {/* A function child: it reads the rebuild settings, so a new editor is built when one of them changes. The part
        switches are passed as getters (props read live), so flipping them updates the same editor. */}
    {() => {
      const workspace = $workspace, ui = $ui, motion = $motion, tools = TOOL_SETS[$tools], blank = $blank
      return <PhotoEditor
        documents={blank ? [{ width: 1024, height: 768, background: "white", name: "Boş" }] : undefined}
        sample={!blank}
        workspace={workspace}
        uiColor={ui}
        motion={motion}
        tools={tools}
        menu={$menu}
        optionsBar={$optionsBar}
        toolbar={$toolbar}
        statusBar={$statusBar}
        dock={$dock}
        workspaceSwitcher={$switcher}
        // Preferences to start with: centimetres on the rulers, 50 history steps, a small checkerboard.
        prefs={{ units: "cm", historyStates: 50, checker: "small" }}
        plugins={[watermark]}
        // the controller arrives once; the layer count follows the documents it opens and switches to
        api={(ed) => { $editor = ed; ed.on("doc:open", () => queueMicrotask(recount)); ed.on("doc:active", () => queueMicrotask(recount)); queueMicrotask(recount) }}
        onChange={() => recount()}
        onExport={(_file, name) => { $exported = name }}
        height="34rem"
        class="lab-editor"
        labels={{ editor: "Fotoğraf laboratuvarı", panels: "Paneller", tools: "Araçlar" }}
      />
    }}
  </div>
}
