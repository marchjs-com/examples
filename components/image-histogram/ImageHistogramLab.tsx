import { ImageHistogram, type HistogramMode, type ClipSide } from "march/photo"
import { Segmented, Toggle } from "march/ui"
import { rasterFrom } from "march/image"
import { samplePhoto } from "march/image/samples"

// ImageHistogramLab: every ImageHistogram prop in one place, so you can see what each one changes and copy the line you need.
// ImageHistogram draws the tones of a picture the way photo editors do: how many pixels are dark, middle or bright, per
// colour channel. Two warning buttons at the ends light up when shadows or highlights are clipped. Use it beside any
// exposure or curve control.
//
// Props shown below: the source (a Raster), the view (mode), the clip buttons (clipping, clip, onClip), the threshold,
// the height, the smoothing, the name (label), motion, your own texts (labels), the accessible name and class.

// Two sample photos as Rasters (the pixel data march/image works on), decoded once. The keys are Turkish UI text
// ("manzara" = landscape, "şehir" = city).
const PHOTOS = { manzara: rasterFrom(samplePhoto("landscape", 500)), şehir: rasterFrom(samplePhoto("city", 500)) }
// Your own texts: the names of the two clip buttons, and the function that builds the spoken summary from the shares of
// the picture that are in the middle tones and clipped ("ara tonlar" = midtones, "patlayan" = blown out).
const LABELS = {
  clipLow: "Kararan uçlar",
  clipHigh: "Patlayan uçlar",
  summary: (s: { midtones: number; clipHigh: number }) => `ara tonlar %${Math.round(s.midtones * 100)}, patlayan %${Math.round(s.clipHigh * 100)}`,
}

export function ImageHistogramLab() {
  // Reactive state: the photo, the view mode, two switches, which clip indicators are on, and a log of the last button.
  let $photo: keyof typeof PHOTOS = "manzara"
  let $mode: HistogramMode = "overlay"
  let $smooth = true
  let $motion = true
  let $clip = { low: false, high: false }
  let $last = "henüz yok"
  // onClip: called with the side that was pressed and whether its indicator is now on. We store it into $clip (a new
  // object, so the change is noticed) and write a short log line ("gölge" = shadow, "parlak" = highlight).
  const onClip = (side: ClipSide, on: boolean) => { $clip = { ...$clip, [side]: on }; $last = `${side === "low" ? "gölge" : "parlak"} ${on ? "açık" : "kapalı"}` }
  return <div sx={{ flex: "col", gap: 2 }}>
    {/* The controls: the photo, the view and the two switches. */}
    <div sx={{ flex: ["row", "wrap", "center"], gap: 2 }}>
      <Segmented options={Object.keys(PHOTOS)} bind:value={$photo} aria-label="Fotoğraf" />
      <Segmented options={[{ value: "overlay", label: "Hepsi" }, { value: "rgb", label: "RGB" }, { value: "luma", label: "Parlaklık" }, { value: "channels", label: "Kanallar" }]} bind:value={$mode} aria-label="Görünüm" />
      <Toggle label="Yumuşat" bind:value={$smooth} />
      <Toggle label="Hareket" bind:value={$motion} />
    </div>
    {/* The histogram, one line per prop:
        - source: the picture (a Raster; it may also be a counted histogram or an ImageData).
        - mode: "overlay" (RGB with a brightness line), "rgb", "luma" or "channels" (one row per channel).
        - clipping: show the two clip warning buttons. clip: which indicators are on (the buttons' pressed state).
          onClip: called when a button is pressed.
        - threshold: the share of pixels (0.002 = 0.2 %) from which an end counts as clipped and its button lights up.
        - height: the plot's height in px. smooth: soften the bins. motion: the bins morph to their new shape.
        - label: the picture's short name, used in the spoken summary. labels: your own texts.
        - aria-label and class: the accessible name and the hook the tests use. */}
    <ImageHistogram
      source={PHOTOS[$photo]}
      mode={$mode}
      clipping
      clip={$clip}
      onClip={onClip}
      threshold={0.002}
      height={110}
      smooth={$smooth}
      label="Laboratuvar histogramı"
      motion={$motion}
      labels={LABELS}
      aria-label="Laboratuvar histogramı"
      class="lab-hist"
    />
    {/* The log: "görünüm" = view, "son düğme" = the last button pressed. */}
    <span sx={{ text: "sm" }}>görünüm: {$mode} · son düğme: {$last}</span>
  </div>
}
