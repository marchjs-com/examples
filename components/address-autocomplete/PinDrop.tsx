import { AddressAutocomplete, type AddressSuggestion } from "march/location"
import { Card } from "march/ui"

// The simplest AddressAutocomplete: search a place, drop a pin, see its coordinates.
// The "service" is a small local list here; in your app it is your geocoder behind the same hook. March ships no
// address service and makes no request by itself.
// Use it like this wherever a place is typed: a delivery address, a meeting point, a "where are you" field.

const PLACES: AddressSuggestion[] = [
  { title: "Kordon Boyu", subtitle: "Konak, İzmir", lat: 38.4378, lng: 27.1428 },
  { title: "Galata Kulesi", subtitle: "Beyoğlu, İstanbul", lat: 41.0256, lng: 28.9742 },
  { title: "Kızılay Meydanı", subtitle: "Çankaya, Ankara", lat: 39.9208, lng: 32.8541 },
  { title: "Kaleiçi", subtitle: "Muratpaşa, Antalya", lat: 36.8841, lng: 30.7056 },
]
// The search hook: (query, { signal }) => suggestions or a Promise of them. Turkish-aware lower case, so "izmir"
// finds "İzmir". A real service would pass `signal` to fetch() so a replaced query is aborted.
const search = async (q: string) => PLACES.filter((p) => `${p.title} ${p.subtitle}`.toLocaleLowerCase("tr").includes(q.toLocaleLowerCase("tr")))

export function PinDrop() {
  // The value is the picked suggestion itself ({ title, subtitle, lat, lng, … }) or null.
  // typed with `as`: a plain annotation would let TypeScript narrow the start value to null in the markup
  let $place = null as AddressSuggestion | null
  // AddressAutocomplete props:
  // - bind:value: the picked place; search: the hook above.
  // - minChars={1}: ask the service from the first letter (default 2).
  // - placeholder, aria-label: the field's hint and accessible name.
  // The typed text is marked inside each suggestion, and while the field is empty the recent picks come first.
  // Keyboard: ↑ / ↓ move through the suggestions, Enter picks, Escape closes.
  // Motion: suggestions rise in one after another and the pin hops on a pick; motion={false} turns it off.
  return <div sx={{ flex: "col", gap: 3 }}>
    <AddressAutocomplete bind:value={$place} search={search} minChars={1} placeholder="Nereye gidiyoruz?" aria-label="Yer" />
    <Card>
      <span sx={{ text: "mono" }}>{$place ? `📍 ${$place.lat?.toFixed(4)}, ${$place.lng?.toFixed(4)}` : "Haritada henüz iğne yok"}</span>
    </Card>
  </div>
}
