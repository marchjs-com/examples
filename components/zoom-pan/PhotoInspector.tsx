import { ZoomPan, type ZoomPanApi } from "march/photo"
import { Button, Segmented } from "march/ui"
import { samplePhoto, type SampleId } from "march/image/samples"

// PhotoInspector: inspect a photo closely. Pick a scene, zoom with the wheel or two fingers, drag to pan; the buttons fly
// the view to fixed zoom levels (whole picture, 100 %, a 4x detail).
// Use this pattern when the user must look at details of a big picture: ZoomPan handles the gestures, and its API lets
// your own buttons move the view.
const SCENES = [{ value: "city", label: "Şehir" }, { value: "landscape", label: "Gün batımı" }, { value: "food", label: "Kahvaltı" }]

export function PhotoInspector() {
  // Reactive state: the chosen scene, and the zoom reported by the view (null means "fit", the whole picture).
  let $scene: SampleId = "city"
  let $zoom: number | null = null
  // The view's API (fit, actual, zoomTo, panBy): the `api` prop hands it over after creation. Not reactive, we only call it
  // from the buttons' click handlers.
  let view: ZoomPanApi | undefined
  return <div sx={{ flex: "col", gap: 2 }}>
    <div sx={{ flex: ["row", "wrap", "center"], gap: 2 }}>
      <Segmented options={SCENES} bind:value={$scene} aria-label="Sahne" />
      {/* "Tamamı" (whole): fit the picture in the view. "%100": one picture pixel on one screen pixel.
          "Ayrıntı (4×)" (detail): zoom to 4 times. All three glide on a spring unless reduced motion is on. */}
      <Button size="sm" variant="ghost" on:click={() => view?.fit()}>Tamamı</Button>
      <Button size="sm" variant="ghost" on:click={() => view?.actual()}>%100</Button>
      <Button size="sm" variant="ghost" on:click={() => view?.zoomTo(4)}>Ayrıntı (4×)</Button>
    </div>
    {/* ZoomPan fills its parent, so the parent needs a height: 22rem here. */}
    <div style={{ "block-size": "22rem" }}>
      {/* A function child: it reads $scene, so a new view is built for the new photo when the scene changes.
          bind:zoom: the zoom the user reaches by wheel, pinch or keys is written back (null while it is in "fit").
          api: receives the view's API. labels={{ view }}: your own accessible name for the view ("İncelenen fotoğraf" =
          the photo being inspected). The child is the content: a 1600 x 1067 photo; ZoomPan scales it to fit. */}
      {() => <ZoomPan bind:zoom={$zoom} api={(a) => view = a} labels={{ view: "İncelenen fotoğraf" }}>{samplePhoto($scene, 1600, 1067)}</ZoomPan>}
    </div>
    {/* The readout: "Yakınlaştırma" = zoom; "sığdır" = fit, otherwise the zoom as a percentage. */}
    <small>Yakınlaştırma: {$zoom == null ? "sığdır" : `${Math.round($zoom * 100)}%`}</small>
  </div>
}
