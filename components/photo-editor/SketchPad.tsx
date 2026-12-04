import { PhotoEditor } from "march/photo-editor"

// SketchPad: the full photo editor trimmed down to a drawing pad. One blank white page, only the painting tools, no
// menu bar and no status bar, the light interface and the "painting" panel arrangement (brushes, colour, swatches,
// layers). Everything else of the editor is still there underneath: layers, undo (Ctrl+Z), the brush engine with
// pressure, so a pen tablet or a finger on a phone paints with soft, pressure-sensitive strokes.
// Use this pattern when your app needs a canvas to draw on (a signature, a sketch, a whiteboard) and the full
// editor would be too much: you choose which parts and which tools are visible.

// The tools the toolbar keeps, by id: brush, pencil, eraser, paint bucket, gradient, smudge, eyedropper, then the two
// view tools (hand to pan, zoom). Ids not listed here are simply not shown.
const TOOLS = ["brush", "pencil", "eraser", "paint-bucket", "gradient", "smudge", "eyedropper", "hand", "zoom"]

export function SketchPad() {
  return <PhotoEditor
    // One new document: 1200 × 800 pixels on a white background, named "Eskiz" (sketch). A size object makes a blank
    // page; a File, a Blob or bytes would open an image instead.
    documents={[{ width: 1200, height: 800, background: "white", name: "Eskiz" }]}
    tools={TOOLS}
    // "painting" puts the brushes, colour and swatches panels next to the layers.
    workspace="painting"
    // The light interface suits a drawing pad; "dark" (the default), "darker" and "medium" also exist.
    uiColor="light"
    // Hide the parts a drawing pad does not need. The options bar (brush size, opacity, flow) stays.
    menu={false}
    statusBar={false}
    workspaceSwitcher={false}
    // The editor fills its parent by default; here it gets a fixed height inside the page.
    height="34rem"
    // The editor's accessible name and the panel area's name, in the page's language.
    labels={{ editor: "Çizim defteri", panels: "Fırçalar ve renkler" }}
  />
}
