import { MediaLibrary } from "march/library"
import { Picture } from "march/ui"
import { createMediaLibrary } from "march/media-lib"

// MoodBoard: the creative-simple MediaLibrary example, a mood board of eight colour gradients on a masonry wall.
// What it shows: MediaLibrary stripped down to a pure picture wall. Click any swatch to select it and the chosen
// ones line up as a strip of thumbnails underneath. Everything that makes the library a full manager (folders, tags,
// sorting, import, details, duplicates, actions) is switched off, so only the pictures and the search box remain.
// Props shown here: library, view="masonry", size, bind:value, folders, details, duplicates, import, sort, tags,
// actions, labels ({ library, search }). The Picture component draws the selected thumbnails.
// How to use it as a reference: copy this file when you want a read-only or pick-only gallery. Every `false` below
// is a prop that hides one part of the library; remove a `false` to bring that part back.

// Each mood is a name and a hue (0-360). The hue picks the colours of the gradient that is painted for it.
const MOODS: [string, number][] = [["Şafak", 18], ["Deniz", 200], ["Orman", 140], ["Lavanta", 270], ["Kum", 40], ["Gece", 235], ["Mercan", 350], ["Nane", 165]]
// An in-memory library: nothing is stored in the browser, and it starts empty on every load. `name` keeps this
// library separate from the others used by the examples.
const lib = createMediaLibrary({ store: "memory", name: "mood-board" })

// Each mood is a colour gradient painted on a canvas and turned into a PNG blob. The sizes differ on purpose
// (see the loop below): the masonry view keeps every picture's own shape and stacks the tiles in columns.
const swatch = (hue: number, w: number, h: number): Promise<Blob> => new Promise((done) => {
  const c = document.createElement("canvas")
  c.width = w; c.height = h
  const g = c.getContext("2d")!
  const grad = g.createLinearGradient(0, 0, w, h)
  grad.addColorStop(0, `hsl(${hue} 85% 70%)`); grad.addColorStop(1, `hsl(${(hue + 50) % 360} 70% 40%)`)
  g.fillStyle = grad; g.fillRect(0, 0, w, h)
  c.toBlob((b) => done(b!), "image/png")
})
// Fill the library once, when the module loads. Two of every three swatches are square (400x400), every third one is
// tall (400x640), so the wall shows two tile shapes. `lib.add(blob, meta)` stores the picture with its name.
void (async () => {
  for (const [i, [name, hue]] of MOODS.entries()) await lib.add(await swatch(hue, 400, i % 3 ? 400 : 640), { name: `${name}.png` })
})()

export function MoodBoard() {
  // `$ids` holds the ids of the selected pictures; `bind:value` keeps it in step with the library's selection.
  let $ids: string[] = []
  return <div sx={{ flex: "col", gap: 3 }}>
    {/* The wall. view="masonry": columns that keep each picture's shape. size="sm": narrow tiles, so more columns fit.
        bind:value: two-way link of the selected ids to `$ids`. The `false` props hide one part each: the folder
        tree, the details pane, the duplicates finder, the import button / drop zone, the sort menu, the tag chips and
        the action bar. labels replaces two built-in texts: the region's accessible name and the search box's text. */}
    <MediaLibrary library={lib} view="masonry" size="sm" bind:value={$ids} folders={false} details={false} duplicates={false}
      import={false} sort={false} tags={false} actions={false} labels={{ library: "Ruh hali panosu", search: "Renk ara" }} />
    {/* The selection strip. The function child re-runs whenever `$ids` changes and draws one small cover-fitted
        thumbnail per selected id; `lib.get(id)` reads the asset (its name and thumbnail) from the library. */}
    <div sx={{ flex: ["row", "wrap"], gap: 1 }}>
      {() => $ids.map((id) => <Picture src={lib.get(id)?.thumb} alt={lib.get(id)?.name} width={56} height={56} fit="cover" />)}
    </div>
  </div>
}
