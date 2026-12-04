import { AddressAutocomplete, type AddressSuggestion } from "march/location"
import { Field, TextInput, Button, Card, toast } from "march/ui"
import { calendar } from "march/icons"

// Creating a HADİ event: a title and a venue. The venue search behaves like a real service: it answers after a short
// delay, and every new letter aborts the request of the letter before, so a slow answer never overwrites a newer one.
// Use this composition in any form that needs a place: the field sits in a Field with its label and help text, and the
// submit button waits until both parts are there.

const VENUES: AddressSuggestion[] = [
  { id: "v1", title: "Kültürpark Açıkhava Tiyatrosu", subtitle: "Konak, İzmir", lat: 38.4295, lng: 27.1452 },
  { id: "v2", title: "Bostanlı Gün Batımı Parkı", subtitle: "Karşıyaka, İzmir", lat: 38.4554, lng: 27.0975 },
  { id: "v3", title: "Moda Sahnesi", subtitle: "Kadıköy, İstanbul", lat: 40.9867, lng: 29.0271 },
  { id: "v4", title: "Maçka Parkı", subtitle: "Şişli, İstanbul", lat: 41.0445, lng: 28.9946 },
  { id: "v5", title: "Gençlik Parkı", subtitle: "Altındağ, Ankara", lat: 39.9372, lng: 32.8495 },
  { id: "v6", title: "Kuğulu Park", subtitle: "Çankaya, Ankara", lat: 39.9006, lng: 32.8618 },
]
// Turkish-aware folding so "kugulu" finds "Kuğulu" and "izmir" finds "İzmir".
const fold = (s: string) => s.toLocaleLowerCase("tr").replace(/ı/g, "i").normalize("NFD").replace(/[̀-ͯ]/g, "")
// A fake service with a 350 ms delay. It honours `signal`: when a newer query replaces this one, the timer is cleared
// and the promise rejects with an AbortError, exactly what fetch(url, { signal }) does.
const venues = (q: string, { signal }: { signal: AbortSignal }) => new Promise<AddressSuggestion[]>((resolve, reject) => {
  const id = setTimeout(() => resolve(VENUES.filter((v) => fold(`${v.title} ${v.subtitle}`).includes(fold(q)))), 350)
  signal.addEventListener("abort", () => { clearTimeout(id); reject(new DOMException("aborted", "AbortError")) })
})

export function EventVenue() {
  let $title = "Gün batımı konseri"
  let $venue: AddressSuggestion | null = null
  // AddressAutocomplete props:
  // - bind:value: the picked venue (or null); search: the hook above.
  // - placeholder: a hint with an example.
  // - labels: our own empty-result text and the tag of recent picks.
  // While the service is asked, a small busy ring shows and the field is aria-busy.
  return <Card title="Yeni etkinlik" subtitle="HADİ">
    <div sx={{ flex: "col", gap: 3 }}>
      <Field label="Başlık" required><TextInput bind:value={$title} /></Field>
      <Field label="Mekân" required help="Mekân, park ya da semt adı yaz">
        <AddressAutocomplete bind:value={$venue} search={venues} placeholder="Örn. Kültürpark"
          labels={{ noResults: "Bu adla bir mekân bulamadık", recent: "Son" }} />
      </Field>
      <div sx={{ flex: ["row", "end"] }}>
        <Button variant="primary" icon={calendar} disabled={!$title || !$venue}
          on:click={() => toast(`${$title} · ${$venue!.title}, ${$venue!.subtitle}`)}>Etkinliği oluştur</Button>
      </div>
    </div>
  </Card>
}
