import { FilterStrip, ImageView, type Look } from "march/photo"
import { rasterFrom } from "march/image"
import { look } from "march/image/looks"
import { samplePhoto } from "march/image/samples"

// MoodBoard: hover over the small thumbnails and the big photo takes on that mood; click one and it stays.
// The thumbnails are the photo itself run through each look, so you see the result before you choose it.
// Use this pattern for a "try before you pick" filter chooser: onPreview tells you which look is under the pointer or
// focus, and you show it live without committing to it.
// The photo is decoded once into a Raster (the pixel data march/image works on), outside the component.
const PHOTO = rasterFrom(samplePhoto("landscape", 900))

export function MoodBoard() {
  // Reactive state: $look is the picked look's id ("cinematic" to start with); $hover is the look under the pointer or
  // keyboard focus, and null when none is.
  let $look: string | null = "cinematic"
  let $hover = null as Look | null
  return <div sx={{ flex: "col", gap: 2 }}>
    {/* The big photo. ops takes the previewed look if there is one, otherwise the picked one, otherwise the empty id
        (no look). look(id) returns the list of operations of that look. ratio / fit="cover" give a wide 21:9 crop;
        compare="off" turns off hold-to-compare. */}
    <ImageView src={PHOTO} ops={look($hover?.id ?? $look ?? "")} ratio="21 / 9" fit="cover" compare="off" alt="Tepeler" />
    {/* The strip. source: the photo the thumbnails are made from. bind:value: the picked look (a click or Enter).
        onPreview: called with the look under the pointer or focus (null when it leaves): we keep it in $hover.
        slider={false}: no strength slider, the look is always applied in full. thumbSize: thumbnail size in px. */}
    <FilterStrip source={PHOTO} bind:value={$look} onPreview={(l) => $hover = l} slider={false} thumbSize={64} />
  </div>
}
