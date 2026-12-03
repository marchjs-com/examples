import { ZoomPan, type ZoomPanApi } from "march/photo"
import { Button, Toggle } from "march/ui"
import { samplePhoto } from "march/image/samples"

// ZoomPanLab: every ZoomPan prop in one place, so you can see what each one changes and copy the line you need.
// ZoomPan is a view that zooms and pans its content (a photo, a canvas). The wheel zooms at the cursor, a drag pans, two
// fingers pinch, a double-click toggles fit / 100 %, and the keys + - 0 1 and the arrows work too. Use it to inspect big
// pictures, maps or any content larger than its box.
//
// Props shown below: the content (children), contentWidth, contentHeight, zoom / bind:zoom, min, max, fit, controls, wheel,
// drag, pixelGrid, onZoom, motion, api, labels, class.
export function ZoomPanLab() {
  // Reactive state. $zoom is the zoom factor (1 = 100 %); null means "fit". Setting it from outside (the buttons) moves
  // the view, and user gestures write it back.
  let $zoom: number | null = null
  // onZoom count: how many times the zoom changed.
  let $events = 0
  // The switches that change how the view behaves.
  let $cover = false
  let $scroll = false
  let $drag = true
  let $grid = true
  let $still = false
  let $bar = true
  // The view's API (zoomTo, panBy…): the `api` prop hands it over after creation. Not reactive.
  let view: ZoomPanApi | undefined
  // The content: a 900 x 1200 sample photo, made once per component.
  const photo = samplePhoto("portrait", 900, 1200)
  return <div sx={{ flex: "col", gap: 3 }}>
    {/* The switches: fit mode, the wheel's job, dragging, the pixel grid, motion and the control bar. */}
    <div sx={{ flex: ["row", "wrap"], gap: 2 }}>
      <Toggle label="Doldur" bind:value={$cover} />
      <Toggle label="Tekerlek kaydırır" bind:value={$scroll} />
      <Toggle label="Sürükle" bind:value={$drag} />
      <Toggle label="Izgara" bind:value={$grid} />
      <Toggle label="Hareketsiz" bind:value={$still} />
      <Toggle label="Çubuk" bind:value={$bar} />
    </div>
    {/* Two ways to move the view from outside: assign the bound value ($zoom = 2, null for "fit"), or call the API
        (zoomTo(10) zooms to 10x, panBy(-40, 0) moves the content 40 px). */}
    <div sx={{ flex: ["row", "wrap"], gap: 2 }}>
      <Button size="sm" variant="ghost" on:click={() => { $zoom = 2 }}>2×</Button>
      <Button size="sm" variant="ghost" on:click={() => { $zoom = null }}>Sığdır</Button>
      <Button size="sm" variant="ghost" on:click={() => view?.zoomTo(10)}>API: 10×</Button>
      <Button size="sm" variant="ghost" on:click={() => view?.panBy(-40, 0)}>API: kaydır</Button>
    </div>
    {/* ZoomPan fills its parent, so the parent needs a height: 20rem here. */}
    <div style={{ "block-size": "20rem" }}>
      {/* The view, one line per prop:
          - class: the hook the tests use. contentWidth / contentHeight: the content's natural size in px, which the zoom
            is measured against (without them the child's own size is used).
          - bind:zoom: the two-way link to $zoom. min / max: the zoom limits (10 % to 1200 %).
          - fit: "contain" shows the whole content, "cover" fills the view and crops.
          - controls: the zoom bar's buttons (out, percent, in, actual size, fit), or false for no bar.
          - wheel: "zoom" (the wheel zooms) or "scroll" (the wheel scrolls and only Ctrl or Cmd + wheel zooms).
          - drag: dragging pans. pixelGrid: show the pixel grid at 8x and above. motion: fit and 100 % glide on a spring.
          - onZoom: called when the zoom changes. api: receives the view's API.
          - labels: your own texts (Turkish): the view's name, its spoken role, a hint, and the bar's buttons. */}
      <ZoomPan class="lab-zoom" contentWidth={900} contentHeight={1200} bind:zoom={$zoom} min={0.1} max={12}
        fit={$cover ? "cover" : "contain"} controls={$bar ? ["out", "percent", "in", "actual", "fit"] : false}
        wheel={$scroll ? "scroll" : "zoom"} drag={$drag} pixelGrid={$grid} motion={!$still}
        onZoom={() => { $events++ }} api={(a) => view = a}
        labels={{ view: "Portre", role: "büyüteç", hint: "Tekerlek ya da + − ile yakınlaştır", bar: "Yakınlık", zoom: "Oran", zoomIn: "Yaklaş", zoomOut: "Uzaklaş", fit: "Tamamı", actual: "Gerçek boyut" }}>
        {photo}
      </ZoomPan>
    </div>
    {/* The state: "oran" = zoom in percent ("sığdır" = fit), "olay" = number of onZoom calls. */}
    <small class="lab-state">oran: {$zoom == null ? "sığdır" : Math.round($zoom * 100)} · olay: {$events}</small>
  </div>
}
