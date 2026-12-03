import { ImageView, type ImageViewApi, type ImageViewRender } from "march/photo"
import { Button, Segmented, Toggle } from "march/ui"
import { imageDoc } from "march/image"
import { samplePhoto } from "march/image/samples"
import { look } from "march/image/looks"
import { exposure } from "march/image/ops/exposure"

// ImageViewLab: every ImageView prop in one place, so you can see what each one changes and copy the line you need.
// ImageView shows an image through an edit list (a list of operations) and is fast enough to follow a slider: colour
// operations run on the GPU, so a colour slider redraws the full image on every frame. Use it as the canvas of any photo
// editor, or just to show a photo with a filter.
//
// Props shown below: the source (src), the operation list (ops) or a document (doc), the renderer, the comparison
// (compare), dragging and the preview side (previewSide), the largest side (maxSide), the cross-fade (crossfade), motion,
// the ratio and fit, the LUT size (lutSize), the description (alt), the corner badges (badges), zoom (the ZoomPan
// options), events (onRender, onError), the API (api), your own texts (labels) and class.

const PHOTO = samplePhoto("portrait", 800)
// Your own texts: the Turkish values are the UI text, so they stay. image names the picture, original / edited name the
// two sides of a comparison, hint is the help line, loading / error are the states, role is the spoken role.
const LABELS = { image: "Portre", original: "Asıl", edited: "Yeni", hint: "Basılı tutunca asıl görünür", loading: "Yükleniyor…", error: "Açılamadı", role: "fotoğraf" }

export function ImageViewLab() {
  // Reactive state. $compare is the comparison style, $style the look picked, $useDoc whether the edit comes from an
  // editing document, $dragging simulates a slider drag, $zoomOn and $zoom are the zoom switch and the reported zoom.
  let $compare: "hold" | "split" | "side" | "off" = "hold"
  let $style = "cinematic"
  let $useDoc = false
  let $dragging = false
  let $zoomOn = false
  let $zoom = 0
  // The event log: how many frames were drawn, a description of the last one, and the last error ("" = none).
  let $renders = 0
  let $last = "henüz yok"
  let $error = ""
  // The view's API (showOriginal, toBlob…): the `api` prop hands it over after creation. Not reactive.
  let view: ImageViewApi | undefined
  // An editing document: a list of operations that can change over time. Here it holds one exposure op, and the switch
  // "Belgeyi göster" (show the document) makes the view use it instead of the look.
  const doc = imageDoc()
  doc.add(exposure(0.8))
  // onRender is called after each drawn frame with its size, which renderer drew it ("webgl", "canvas" or "css") and
  // whether it was a preview ("önizleme"). We count it and describe it.
  const rendered = (i: ImageViewRender) => { $renders++; $last = `${i.width}×${i.height} ${i.renderer}${i.preview ? " (önizleme)" : ""}` }
  return <div sx={{ flex: "col", gap: 2 }}>
    {/* The controls: the comparison style, the look, the three switches and a button that uses the API. */}
    <div sx={{ flex: ["row", "wrap", "center"], gap: 2 }}>
      <Segmented options={[{ value: "hold", label: "Basılı tut" }, { value: "split", label: "Ayırıcı" }, { value: "side", label: "Yan yana" }, { value: "off", label: "Kapalı" }]} bind:value={$compare} aria-label="Karşılaştırma" />
      <Segmented options={[{ value: "cinematic", label: "Sinematik" }, { value: "noir", label: "Kara film" }, { value: "none", label: "Yok" }]} bind:value={$style} aria-label="Stil" />
      <Toggle label="Belgeyi göster" bind:value={$useDoc} />
      <Toggle label="Sürükleniyor" bind:value={$dragging} />
      <Toggle label="Yakınlaştır" bind:value={$zoomOn} />
      {/* Calls the view's API: showOriginal(true) shows the original photo, as holding the \ key does. */}
      <Button size="sm" variant="ghost" on:click={() => view?.showOriginal(true)}>Aslını göster</Button>
    </div>
    {/* The view, one line per prop:
        - src: the photo. ops: the edit list (the picked look at 90 % strength). doc: an editing document instead, when
          the switch is on (undefined means "use ops").
        - renderer="auto": WebGL if available, else Canvas 2D, else a CSS filter.
        - compare: "hold" (press and hold to see the original), "split" (a divider), "side" (side by side) or "off".
        - dragging: while true a smaller preview raster is drawn, then the full one on release. previewSide: the preview's
          long side in px. maxSide: the cap on the decoded photo's long side.
        - crossfade: each new render fades over the last for 300 ms. motion: allow animations.
        - ratio / fit="cover": a 4:5 frame the photo fills without squashing. lutSize: the size of the 3D colour table
          the GPU uses (25 is a fine balance).
        - alt: the description for screen readers. badges: corner labels such as "original" while it is shown.
        - zoom: false (no zoom) or the ZoomPan options: the largest zoom, the buttons, and onZoom to report the zoom.
        - onRender / onError: events. api: receives the view's API. labels: your own texts. class: the test hook. */}
    <ImageView
      src={PHOTO}
      ops={look($style, 0.9)}
      doc={$useDoc ? doc : undefined}
      renderer="auto"
      compare={$compare}
      dragging={$dragging}
      previewSide={320}
      maxSide={800}
      crossfade={300}
      motion
      ratio="4 / 5"
      fit="cover"
      lutSize={25}
      alt="Pencere önünde bir kişi"
      badges
      zoom={$zoomOn ? { max: 6, controls: ["out", "percent", "in", "fit"], onZoom: (z: number) => $zoom = Math.round(z * 100) } : false}
      onRender={rendered}
      onError={(e) => $error = String(e)}
      api={(a) => view = a}
      labels={LABELS}
      class="lab-view"
    />
    {/* The log: "çizim" = drawn ("var" = yes, "yok" = not yet), "son" = last frame, "yakınlık" = zoom, "hata" = error. */}
    <span sx={{ text: "sm" }}>çizim: {$renders > 0 ? "var" : "yok"} · son: {$last}{$zoomOn ? ` · yakınlık: %${$zoom}` : ""}{$error ? ` · hata: ${$error}` : ""}</span>
  </div>
}
