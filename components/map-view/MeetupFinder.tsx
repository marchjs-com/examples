import { MapView, type MapMarker, type MapViewApi } from "march/location"
import { Button } from "march/ui"

// This week's HADİ meetups in İzmir: pick one from the list and the map flies there; pick a marker on the map and the
// list follows. Close markers join a count bubble at low zoom (clustering) and split apart as you zoom in.
// Use this list + map composition for any set of places: event venues, shops, offices, stops of a tour.

const MEETUPS: MapMarker[] = [
  { id: "kordon", lng: 27.1342, lat: 38.4326, label: "Kordon'da gün batımı", color: "brand-orange" },
  { id: "kemeralti", lng: 27.1326, lat: 38.4176, label: "Kemeraltı lezzet turu", color: "brand-gold" },
  { id: "bornova", lng: 27.2162, lat: 38.4621, label: "Bornova sabah koşusu", color: "brand-green" },
  { id: "bostanli", lng: 27.0948, lat: 38.4565, label: "Bostanlı kaykay buluşması", color: "brand-pink" },
  { id: "urla", lng: 26.7647, lat: 38.3226, label: "Urla bağ gezisi", color: "brand-purple" },
]

export function MeetupFinder() {
  // The selected marker's id, shared by the list and the map (bind:selected).
  let $picked: string | number | null = null
  // The map's controller arrives through `api` once the map is drawn: flyTo, fitBounds, zoomIn, view…
  let map: MapViewApi | undefined
  const pick = (m: MapMarker) => { $picked = m.id; void map?.flyTo([m.lng, m.lat], 14) }
  // MapView props:
  // - No `tiles`: MapView draws its own calm grid in theme colours, so the demo needs no map service. In your app give
  //   `tiles` (a URL template or a function of z, x, y) from the provider you use, and `attribution` for its credits.
  // - center / zoom: the start view; height: the map's height.
  // - markers + cluster: close markers join a bubble ("3 yer"); pressing a bubble zooms in.
  // - bind:selected + onMarkerSelect: a marker press selects it (aria-pressed) and we fly there.
  // - controls: the zoom buttons and "home" (back to the start view).
  // Motion: flyTo glides (zooming out mid-way on long flights); motion={{ fly: false }} would jump.
  return <div sx={{ flex: "col", gap: 2 }}>
    <div sx={{ flex: ["row", "wrap"], gap: 1 }}>
      {MEETUPS.map((m) => <Button size="sm" variant={$picked === m.id ? "primary" : "ghost"} pressed={$picked === m.id} on:click={() => pick(m)}>{m.label}</Button>)}
    </div>
    <MapView label="İzmir buluşmaları" center={[27.08, 38.42]} zoom={10.5} height={340} markers={MEETUPS} cluster
      bind:selected={$picked} onMarkerSelect={pick} controls={["zoom", "home"]} api={(a: MapViewApi) => { map = a }} />
  </div>
}
