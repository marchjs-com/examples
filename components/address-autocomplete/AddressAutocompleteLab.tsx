import { AddressAutocomplete, type AddressSuggestion } from "march/location"
import { Badge } from "march/ui"
import { star, clock } from "march/icons"

// AddressAutocompleteLab: every AddressAutocomplete prop in one place, the full-featured reference example.
// Props used: search (honouring the abort signal), value + setValue (bind:value), onChange, onPick, debounce, minChars,
// limit, placeholder, recent (a starting list, and false), recentLimit, highlight, labels, icon, recentIcon,
// renderSuggestion, motion (own frames, a preset, false), id, name, class, disabled, readonly, required, invalid,
// describedby, aria-label, onFocus, onBlur.
// Use it to look up a prop and as the fixture AddressAutocompleteLab.test.tsx checks.

const PLACES: AddressSuggestion[] = [
  { id: 1, title: "Kordon Boyu", subtitle: "Alsancak, Konak, İzmir", lat: 38.4378, lng: 27.1428 },
  { id: 2, title: "Kadıköy İskelesi", subtitle: "Kadıköy, İstanbul", lat: 40.9917, lng: 29.023 },
  { id: 3, title: "Kızılay Meydanı", subtitle: "Çankaya, Ankara", lat: 39.9208, lng: 32.8541 },
  { id: 4, title: "Kaleiçi", subtitle: "Muratpaşa, Antalya", lat: 36.8841, lng: 30.7056 },
]
const fold = (s: string) => s.toLocaleLowerCase("tr").replace(/ı/g, "i")
// The fake service answers after 20 ms and aborts when a newer query replaces it.
const search = (q: string, { signal }: { signal: AbortSignal }) => new Promise<AddressSuggestion[]>((resolve, reject) => {
  const id = setTimeout(() => resolve(PLACES.filter((p) => fold(`${p.title} ${p.subtitle}`).includes(fold(q)))), 20)
  signal.addEventListener("abort", () => { clearTimeout(id); reject(new DOMException("aborted", "AbortError")) })
})
// A service that always fails: its message reaches our `searchFailed` text.
const failing = async (): Promise<AddressSuggestion[]> => { throw new Error("kota doldu") }
// Our own entrance for the suggestions: a small grow-in, 200 ms, 40 ms apart.
const grow = { frames: [{ opacity: 0, transform: "scale(.94)" }, { opacity: 1, transform: "none" }], duration: 200, stagger: 40 }

export function AddressAutocompleteLab() {
  // typed with `as`: a plain annotation would let TypeScript narrow the start value to null in the markup
  let $place = null as AddressSuggestion | null
  let $picked = "—"
  let $changes = 0
  let $focus = "dışarıda"
  return <div sx={{ flex: "col", gap: 3 }}>
    {/* .lab-addr, the full field:
        - id / name / class: the input's id ("lab-addr"), the form name and our hook.
        - bind:value + onChange + onPick: the picked suggestion, every change (null when cleared) and each pick.
        - search + debounce={30} + minChars={2} + limit={3}: our service, asked 30 ms after typing stops, from the
          second letter, at most three rows.
        - recent={[...]} + recentLimit={2}: a starting list of recent picks, shown while the field is empty; new picks
          join it, at most two are kept.
        - highlight: the typed text is marked in each row (Turkish-aware).
        - icon / recentIcon: our icons for the field and the recent rows.
        - motion: our own entrance frames; labels: every list text; required: the field is required;
          onFocus / onBlur: focus callbacks. */}
    <AddressAutocomplete id="lab-addr" name="adres" class="lab-addr" bind:value={$place} search={search}
      debounce={30} minChars={2} limit={3} placeholder="Yer ara" required
      recent={[PLACES[3]!]} recentLimit={2} highlight icon={star} recentIcon={clock} motion={grow}
      labels={{ searching: "Aranıyor…", noResults: "Böyle bir yer yok", recent: "Son", typeToSearch: "Yazmaya başla" }}
      onPick={(s: AddressSuggestion) => { $picked = s.title }} onChange={() => { $changes = $changes + 1 }}
      onFocus={() => { $focus = "içeride" }} onBlur={() => { $focus = "dışarıda" }} />
    <Badge class="lab-value" tone="info">{`Seçilen: ${$picked} · değer: ${$place?.subtitle ?? "—"} · değişiklik: ${$changes} · odak: ${$focus}`}</Badge>

    {/* Our own row (renderSuggestion gets the suggestion and { query, recent }), no highlight, no recent list, no
        motion. */}
    <AddressAutocomplete class="lab-own-field" aria-label="Kendi satırlı arama" search={search} debounce={30} recent={false} highlight={false} motion={false}
      renderSuggestion={(s: AddressSuggestion, c: { query: string }) => <span class="lab-own">{`${s.title} ← ${c.query}`}</span>} />

    {/* States: a failing service with our error text, no field icon and the "fade" preset; a disabled field; a
        read-only, invalid field described by the error line under it. */}
    <AddressAutocomplete class="lab-fail" aria-label="Hatalı servis" search={failing} debounce={30} icon={false} motion="fade"
      labels={{ searchFailed: (m: string) => `Servis cevap vermedi: ${m}` }} />
    <AddressAutocomplete class="lab-off" aria-label="Kapalı adres" search={search} disabled value={PLACES[0]!} />
    <AddressAutocomplete class="lab-ro" aria-label="Kilitli adres" search={search} readonly invalid describedby="addr-error" value={PLACES[1]!} />
    <span id="addr-error" sx={{ text: "xs", color: "danger" }}>Bu adrese kargo yok</span>
  </div>
}
