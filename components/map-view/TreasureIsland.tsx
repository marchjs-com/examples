import { MapView, type TileInfo, type LngLat } from "march/location"

// A treasure island: a playful MapView with no map service at all. The sea and the island are drawn on each tile's
// canvas by `renderTile`, three markers mark the ship, the cave and the gold, and a dashed route with a moving dot
// leads to the treasure.
// Use renderTile like this for anything that is not a street map: a game board, a festival ground, a floor, a fantasy
// world, or your own vector tiles (you decode them, MapView draws them).

// The island's outline as [lng, lat] points (GeoJSON order), around 0° / 0°.
const ISLAND: LngLat[] = [[-0.08, 0.02], [-0.05, 0.07], [0.01, 0.08], [0.07, 0.05], [0.09, -0.01], [0.05, -0.07], [-0.02, -0.08], [-0.07, -0.04]]

// renderTile is called once per tile (and cached): `project` turns a point into pixels inside THIS tile, `color` reads
// a theme token as a colour the canvas understands, so the drawing follows light and dark themes. A shape that crosses
// tile borders is simply drawn on every tile it touches; the canvas clips the rest.
const sea = (ctx: CanvasRenderingContext2D, { project, color, size }: TileInfo) => {
  ctx.fillStyle = color("brand-blue")
  ctx.globalAlpha = 0.35
  ctx.fillRect(0, 0, size, size)
  ctx.globalAlpha = 1
  ctx.fillStyle = color("brand-gold")
  ctx.beginPath()
  ISLAND.forEach((p, i) => { const [x, y] = project(p); if (i) ctx.lineTo(x, y); else ctx.moveTo(x, y) })
  ctx.closePath()
  ctx.fill()
}

export function TreasureIsland() {
  // MapView props:
  // - center / zoom: where the map starts (the Home key goes back here); zoom is fractional.
  // - height: px or a CSS length; label: the map's accessible name (role="application").
  // - renderTile: our drawing (it wins over `tiles`).
  // - markers: buttons named by `label`, shown as a tag on hover, focus and selection; `color` is a theme token.
  // - routes: a line that draws itself in; dash: true dashes it, moving: true runs a dot along it.
  // Keyboard: arrows pan, + / − zoom, Tab reaches the markers (arrow keys move between them, Escape back to the map).
  // Motion: tiles fade in, markers drop in, the route draws itself; motion={false} turns everything off.
  return <MapView label="Hazine adası" center={[0, 0]} zoom={11.5} height={320} renderTile={sea}
    markers={[
      { id: "ship", lng: -0.06, lat: -0.02, label: "Gemi", color: "brand-blue" },
      { id: "cave", lng: 0.02, lat: 0.05, label: "Mağara", color: "brand-purple" },
      { id: "gold", lng: 0.06, lat: -0.04, label: "Hazine", color: "brand-orange" },
    ]}
    routes={[{ id: "map", path: [[-0.06, -0.02], [-0.02, 0.02], [0.02, 0.05], [0.04, 0.0], [0.06, -0.04]], color: "brand-orange", dash: true, moving: true }]} />
}
