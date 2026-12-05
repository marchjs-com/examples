// AddressPicker: a real checkout form — the delivery district, picked as country → city → district, where the
// districts come from a server only when a city is opened.
//
// What it shows:
// - Lazy levels: a city without `children` (and without `isLeaf`) has its districts loaded by `load(node, path)` the
//   first time it opens. The row shows a spinner meanwhile; a failed request shows "Could not load" with a Retry
//   button (here every third request fails on purpose, so you can see it). The loaded districts are kept: opening the
//   city again does not ask twice.
// - The search at the top of the panel finds a district from anywhere ("kadı" → Türkiye / İstanbul / Kadıköy) and
//   marks the matched text; it searches what is loaded so far.
// - Inside a Field the label names the field (no aria-label needed) and `invalid` + the Field's error mark it.
// When to use it: address and region pickers, product categories, any deep tree that is too big to send at once.
import { Cascader } from "march/entry"
import { Field, Button } from "march/ui"

type Place = { value: string; label: string; isLeaf?: boolean; children?: readonly Place[] | null }

const PLACES: Place[] = [
  { value: "tr", label: "Türkiye", children: [
    { value: "ist", label: "İstanbul" }, { value: "ank", label: "Ankara" }, { value: "izm", label: "İzmir" },
  ] },
  { value: "cy", label: "KKTC", children: [{ value: "lef", label: "Lefkoşa", isLeaf: true }, { value: "gir", label: "Girne", isLeaf: true }] },
]
const DISTRICTS: Record<string, string[]> = {
  ist: ["Kadıköy", "Beşiktaş", "Üsküdar", "Şişli"], ank: ["Çankaya", "Keçiören", "Yenimahalle"], izm: ["Karşıyaka", "Bornova", "Konak"],
}

export function AddressPicker() {
  let $where: string[] = []
  let $sent = false
  let calls = 0
  // A pretend server: 700 ms, every third call fails. In your app this is a fetch; the component only needs a promise.
  const load = (node: { value: string }): Promise<Place[]> => new Promise((ok, fail) => setTimeout(() => {
    if (++calls % 3 === 0) fail(new Error("Ağ hatası"))
    else ok((DISTRICTS[node.value] ?? []).map((label) => ({ value: label.toLocaleLowerCase("tr"), label, isLeaf: true })))
  }, 700))
  // a district is the third key of the path (or the second in KKTC): anything shorter is not finished
  const done = () => $where.length >= 2 && ($where[0] === "cy" || $where.length === 3)
  return <div sx={{ flex: "col", gap: 2 }} style={{ maxWidth: "26rem" }}>
    <Field label="Teslimat ilçesi" error={$sent && !done() ? "Bir ilçe seçin" : null}>
      <Cascader options={PLACES} bind:value={$where} load={load} invalid={$sent && !done()}
        labels={{ placeholder: "Ülke, il, ilçe", search: "İlçe ara", failed: "Yüklenemedi", retry: "Yeniden dene" }} />
    </Field>
    <Button variant="primary" on:click={() => { $sent = true }}>Siparişi tamamla</Button>
    <p sx={{ text: "sm", color: "muted" }}>{() => ($sent && done() ? `Gönderilecek: ${$where.join(" / ")}` : "İl açılınca ilçeleri sunucudan gelir.")}</p>
  </div>
}
