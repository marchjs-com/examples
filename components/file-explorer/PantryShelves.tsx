// PantryShelves: the smallest fun FileExplorer — a kitchen drawn as folders. The fridge, the cupboard and the basket
// are folders; the food is "files" with a picture. Drag a jar onto another shelf (or onto a crumb in the path) and it
// moves there; double click a shelf to look inside.
//
// What it shows:
// - The data is ours: one flat list of { id, name, folder, parent, thumb }. `parent` says which folder an item is in;
//   no parent means the top level.
// - `thumb` is any picture address; here each one is a tiny SVG drawing built in code (a blob: address), so no image
//   files are needed. Tiles (the default "grid" view) show the thumb; the list view shows the kind's icon.
// - `onMove(ids, folder)` turns dragging on. The explorer only reports the move; we change our list, and the tile
//   glides to its new place (the motion engine; reduced motion turns it off).
// - `bind:folder` keeps the open folder in our signal, so the text below can name it.
// When to use it: any "things in places" screen people already understand as folders: albums, boards, shelves.
import { FileExplorer, type FileItem } from "march/files"
import { Button } from "march/ui"

// A food picture: an emoji on a rounded coloured tile, as a blob: address. March lets blob: and PNG/JPEG/WebP data: addresses into an image, not SVG data: URLs (an SVG can carry script).
const food = (emoji: string, bg: string): string => URL.createObjectURL(new Blob([
  `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 64 64"><rect width="64" height="64" rx="14" fill="${bg}"/>` +
  `<text x="32" y="44" font-size="34" text-anchor="middle">${emoji}</text></svg>`], { type: "image/svg+xml" }))

const START: FileItem[] = [
  { id: "fridge", name: "Buzdolabı", folder: true },
  { id: "cupboard", name: "Kiler", folder: true },
  { id: "basket", name: "Meyve sepeti", folder: true },
  { id: "milk", name: "Süt", parent: "fridge", thumb: food("🥛", "#dbeafe") },
  { id: "cheese", name: "Peynir", parent: "fridge", thumb: food("🧀", "#fef3c7") },
  { id: "honey", name: "Bal", parent: "cupboard", thumb: food("🍯", "#fde68a") },
  { id: "pasta", name: "Makarna", parent: "cupboard", thumb: food("🍝", "#fee2e2") },
  { id: "apple", name: "Elma", parent: "basket", thumb: food("🍎", "#dcfce7") },
  { id: "banana", name: "Muz", parent: "basket", thumb: food("🍌", "#fef9c3") },
  // An item left on the counter (no parent): it sits at the top level next to the shelves.
  { id: "bread", name: "Ekmek", thumb: food("🍞", "#ffedd5") },
]

export function PantryShelves() {
  let $items: FileItem[] = START
  let $folder: string | null = null
  // The open shelf's name, for the sentence below (null = the kitchen itself).
  const shelf = () => $items.find((x) => x.id === $folder)?.name ?? "Mutfak"
  return <div sx={{ flex: "col", gap: 3 }}>
    {/* labels.root names the top of the path; everything else keeps the translated defaults. */}
    <FileExplorer items={$items} bind:folder={$folder} labels={{ root: "Mutfak", label: "Mutfak rafları" }}
      onMove={(ids: string[], to: string | null) => { $items = $items.map((x) => (ids.includes(x.id) ? { ...x, parent: to } : x)) }} />
    <div sx={{ flex: "row", gap: 2 }} style={{ alignItems: "center", flexWrap: "wrap" }}>
      <span sx={{ text: "sm", color: "muted" }}>{() => `Şu an: ${shelf()}`}</span>
      {/* Our list is the truth: putting it back to START tidies the kitchen. */}
      <Button size="sm" variant="ghost" icon="lucide:sparkles" on:click={() => { $items = START; $folder = null }}>Mutfağı topla</Button>
    </div>
  </div>
}
