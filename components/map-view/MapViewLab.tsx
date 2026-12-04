import { MapView, type MapMarker, type MapViewApi, type MapViewState, type DrawFeature, type TileInfo, type LngLat, type LngLatLike } from "march/location"
import { Badge, Button } from "march/ui"

// MapViewLab: every MapView prop in one place, the full-featured reference example.
// Props used: center + setCenter (bind:center), zoom + setZoom (bind:zoom), minZoom, maxZoom, maxBounds, label, height,
// tiles, subdomains, tileSize, maxTileZoom, renderTile (wins over tiles), attribution, markers (with color, weight and
// an own render), renderMarker, selected + setSelected (bind:selected), onMarkerSelect, cluster, heat, routes, shapes,
// draw, onDraw, controls, locate, interactive, onMove, motion, labels, api, class.
// Use it to look up a prop and as the fixture MapViewLab.test.tsx checks.
// Services are hooks and nothing here touches the network: tiles are drawn on canvas, the location is a fake function.

const PLACES: MapMarker[] = [
  { id: "a", lng: 27.134, lat: 38.433, label: "Kordon", color: "brand-orange", weight: 4 },
  { id: "b", lng: 27.143, lat: 38.437, label: "Alsancak", color: "brand-purple", weight: 3 },
  // A marker's own `render` wins over renderMarker.
  { id: "c", lng: 27.216, lat: 38.462, label: "Bornova", color: "brand-green", weight: 2, render: () => <span class="lab-own">★</span> },
]
// A fake basemap: paper with a thin border per tile, in theme colours.
const paper = (ctx: CanvasRenderingContext2D, { color, size }: TileInfo) => {
  ctx.fillStyle = color("surface-2")
  ctx.fillRect(0, 0, size, size)
  ctx.strokeStyle = color("border")
  ctx.strokeRect(0.5, 0.5, size - 1, size - 1)
}
// A tile URL function (the other form is a template "…/{z}/{x}/{y}.png" with {s} subdomains). It returns a tiny inline
// SVG, so even if it were used nothing would be fetched; here renderTile wins and it is never called.
const tileUrl = (z: number, x: number, y: number) => `data:image/svg+xml,${encodeURIComponent(`<svg xmlns="http://www.w3.org/2000/svg" width="256" height="256"><text x="8" y="20">${z}/${x}/${y}</text></svg>`)}`
// The "show my location" hook: your geolocation (or the LocationManager, the default). Here a fixed point in Alsancak.
const fakeLocate = async (): Promise<LngLatLike> => ({ lng: 27.14, lat: 38.43 })

export function MapViewLab() {
  let $center: LngLatLike = [27.15, 38.44]
  let $zoom = 12
  let $picked: string | number | null = null
  let $tool: "polygon" | false = false
  let $heat = false
  let $log = "—"
  let map: MapViewApi | undefined
  return <div sx={{ flex: "col", gap: 2 }}>
    <div sx={{ flex: ["row", "wrap"], gap: 2 }}>
      {/* The lab-… classes are hooks for MapViewLab.test.tsx. flyTo comes from the `api` controller. */}
      <Button class="lab-fly" size="sm" on:click={() => { void map?.flyTo([27.216, 38.462], 14) }}>Bornova'ya uç</Button>
      <Button class="lab-heat" size="sm" variant="ghost" pressed={$heat} on:click={() => { $heat = !$heat }}>Isı katmanı</Button>
      <Button class="lab-draw" size="sm" variant="ghost" on:click={() => { $tool = $tool ? false : "polygon" }}>{$tool ? "Çizimi bitir" : "Çokgen çiz"}</Button>
    </div>
    <Badge class="lab-log" tone="info">{`Yakınlık ${$zoom.toFixed(1)} · seçili: ${$picked ?? "yok"} · son olay: ${$log}`}</Badge>
    {/* MapView props, one idea each:
        - bind:center / bind:zoom: the view, written back once the map stops; a new value from outside flies there.
        - minZoom / maxZoom / maxBounds: the limits ([[west, south], [east, north]] keeps the centre around İzmir).
        - tiles + subdomains + tileSize + maxTileZoom: raster tiles (here a function); renderTile: our canvas drawing,
          which wins over tiles; attribution: the corner credit.
        - markers + renderMarker: our pin content for every marker ("● Kordon", "◆" when selected).
        - bind:selected + onMarkerSelect: the selected marker's id and a callback with the marker.
        - cluster: markers within 40 px join a bubble up to zoom 11, in our colour.
        - heat: a density layer of the markers by weight, with our colour ramp; false hides it.
        - routes: a line that draws itself, `moving` runs a dot along it in 5 s.
        - shapes: a circle (metres) and a dashed line.
        - draw + onDraw: the polygon tool; the drawn shape comes back as a GeoJSON Feature.
        - controls + locate: zoom, "my location" (our fake hook) and "home" buttons.
        - interactive: drag, wheel, pinch and keys move the map; onMove: once the map stops.
        - motion: every part on, with our own marker entrance (motion={false} would make everything jump).
        - labels: our texts for the buttons, the cluster name and the zoom announcement.
        - api: the controller (flyTo, fitBounds, jumpTo, zoomIn, view, project…). */}
    <MapView class="lab-map" label="Laboratuvar haritası" height={380}
      bind:center={$center} bind:zoom={$zoom} minZoom={8} maxZoom={17} maxBounds={[[26.5, 38.0], [27.6, 38.8]]}
      tiles={tileUrl} subdomains={["a", "b"]} tileSize={256} maxTileZoom={18}
      renderTile={paper} attribution="Kendi çizimimiz"
      markers={PLACES} renderMarker={(m: MapMarker, s: { selected: boolean }) => <span class="lab-pin">{`${s.selected ? "◆" : "●"} ${m.label}`}</span>}
      bind:selected={$picked} onMarkerSelect={(m: MapMarker) => { $log = `${m.label} seçildi` }}
      cluster={{ radius: 40, maxZoom: 11, color: "brand-blue" }}
      heat={$heat ? { radius: 30, max: 4, ramp: ["brand-blue", "brand-gold", "danger"], opacity: 0.8 } : false}
      routes={[{ id: "r", path: [[27.128, 38.419], [27.134, 38.433], [27.143, 38.437]], color: "brand-blue", width: 5, label: "Kordon rotası", moving: { duration: 5000 } }]}
      shapes={[{ type: "circle", center: [27.138, 38.419], radius: 400, color: "brand-orange" }, { type: "line", path: [[27.18, 38.45], [27.216, 38.462]], dash: [6, 4], color: "brand-green", width: 3 }]}
      draw={$tool} onDraw={(f: DrawFeature) => { $log = `${f.geometry.type} çizildi`; $tool = false }}
      controls={["zoom", "locate", "home"]} locate={fakeLocate}
      interactive onMove={(v: MapViewState) => { $log = `durdu (${v.zoom.toFixed(1)})` }}
      motion={{ inertia: true, fly: true, markerIn: [{ opacity: 0, transform: "scale(0)" }, { opacity: 1, transform: "none" }] }}
      labels={{ zoomIn: "Yaklaş", zoomOut: "Uzaklaş", locate: "Neredeyim?", home: "Başa dön", cluster: (n: number) => `${n} yer`, zoom: (z: number) => `Yakınlık ${z}` }}
      api={(a: MapViewApi) => { map = a }} />
  </div>
}
