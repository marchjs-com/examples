import { ImageHistogram } from "march/photo"
import { Segmented } from "march/ui"
import { rasterFrom, histogram } from "march/image"
import { samplePhoto } from "march/image/samples"

// FourScenes: the fingerprints of four scenes. Pick another scene and the peaks flow into the shape of the new one.
// Each scene (sunset, portrait, city, breakfast) has its own spread of dark, middle and bright tones, and the histogram
// makes that visible without showing the picture at all.
// Use this pattern to compare pictures by their tones, or to feed a histogram from a number-only source: ImageHistogram
// accepts an already counted histogram, so you can count once and reuse it.
// The scene names are Turkish UI text; each maps to a sample photo id.
const SCENES = { "gün batımı": "landscape", portre: "portrait", şehir: "city", kahvaltı: "food" } as const
// Every scene is counted once, up front: histogram() turns a Raster into the bin counts, so switching scenes later costs nothing.
const PRINTS = Object.fromEntries(Object.entries(SCENES).map(([name, id]) => [name, histogram(rasterFrom(samplePhoto(id, 400)))]))

export function FourScenes() {
  // Reactive state: the name of the scene shown ("şehir" = city).
  let $scene = "şehir"
  return <div sx={{ flex: "col", gap: 2 }}>
    {/* The histogram. source can be a ready histogram (PRINTS[$scene]), and when it changes the bins morph to the new
        shape. mode="channels" draws red, green and blue in a row each; height={150} sets its height in px;
        clipping={false} removes the two clip warning buttons (this is a viewer, not an editor). label is the picture's
        accessible name ("... sahnesi" = "... scene"). */}
    <ImageHistogram source={PRINTS[$scene]} mode="channels" height={150} clipping={false} label={`${$scene} sahnesi`} />
    {/* The scene picker: its options are the keys of SCENES, and bind:value writes the choice into $scene. */}
    <Segmented options={Object.keys(SCENES)} bind:value={$scene} aria-label="Sahne" />
  </div>
}
