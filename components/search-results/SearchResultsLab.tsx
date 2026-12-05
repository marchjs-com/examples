// SearchResultsLab: the full-featured SearchResults example; it uses every prop at least once.
//
// Props shown here: query (bind:query), onSearch, results, loading, total, took, types, type (bind:type), grouped,
// suggestion, vocabulary, onSuggest, saved, onSave, onRemoveSaved, hasMore, onMore, onOpen, row, highlight,
// searchBox, tips, labels, motion and class. Helpers: highlight() and didYouMean().
// Use it as a reference when you need one specific option: find the prop below, copy the line.
// SearchResultsLab.test.tsx (next to this file) checks this example; it runs in MarchIDE's Tests tab when you save.
import { Button } from "march/ui"
import { SearchResults, highlight, didYouMean, type SearchResult } from "march/workspace"

const DATA: SearchResult[] = [
  { id: "a", title: "Kedi maması seçimi", snippet: "Yavru ve yetişkin kediler için mama rehberi.", type: "doc", group: "Rehberler", meta: "5 dk" },
  { id: "b", title: "Kedi tırmalama tahtası", snippet: "Evde yapılabilen basit bir tahta.", type: "doc", group: "Rehberler" },
  { id: "c", title: "Kedim neden miyavlıyor?", snippet: "Topluluktan 18 yanıt.", type: "thread", group: "Topluluk", meta: "18 yanıt" },
]
const WORDS = ["kedi", "köpek", "mama", "tahta"]

export function SearchResultsLab() {
  // One signal per control: query, type, saved searches, loading, grouping, own rows and the event log.
  let $q = "kedi"
  let $type = ""
  let $saved: string[] = []
  let $busy = false
  let $grouped = true
  let $own = false
  let $log = "-"
  // The search itself: filter DATA by the query (and type), as a server would.
  const results = () => (DATA.filter((r) => (!$type || r.type === $type) && `${r.title} ${r.snippet}`.toLocaleLowerCase("tr").includes($q.toLocaleLowerCase("tr"))))
  return <div sx={{ flex: "col", gap: 2 }}>
    <div sx={{ flex: ["row", "wrap"], gap: 2 }}>
      <Button size="sm" on:click={() => $busy = !$busy}>{() => ($busy ? "Yüklemeyi bitir" : "Yükleniyor yap")}</Button>
      <Button size="sm" on:click={() => $grouped = !$grouped}>{() => ($grouped ? "Grupsuz" : "Gruplu")}</Button>
      <Button size="sm" on:click={() => $own = !$own}>{() => ($own ? "Hazır satırlar" : "Kendi satırlarım")}</Button>
    </div>
    {/* The two helpers on their own: highlight() marks words in any text, didYouMean() fixes a query. */}
    <p sx={{ text: "sm", color: "muted" }}>{highlight("Kedi ve köpek", "kedi")}{` · ${didYouMean("kdei", WORDS) ?? ""} · olay: `}{() => $log}</p>
    {/* The props, group by group:
        - class: our class (used by the tests).
        - bind:query / onSearch: the field's text both ways; onSearch runs when a search should happen.
        - results / loading / total / took: what to show, the skeleton, the count line ("3 sonuç (0,02 sn)").
        - types + bind:type: tabs with counts; bound, so filtering is ours (see results() above).
        - grouped: headers by each result's `group`.
        - suggestion: a fixed "Did you mean" (it wins); vocabulary: words it is worked out from; onSuggest: what a click does.
        - saved / onSave / onRemoveSaved: saved searches as chips, the star button saves the current query.
        - hasMore / onMore: "Load more"; onOpen: a result without href was activated.
        - row: your own row (here a plain line with the title marked); highlight: our own marker (a function).
        - searchBox: the field on top (false when your page has its own); tips: under the empty state.
        - labels: every text; motion: results slide in. */}
    <SearchResults class="lab-sr" bind:query={$q} onSearch={(q) => { $log = `ara: ${q}` }}
      results={results} loading={() => $busy} total={() => results().length} took={20}
      types={[{ value: "doc", label: "Rehber" }, { value: "thread", label: "Soru" }]} bind:type={$type}
      grouped={() => $grouped}
      suggestion={() => ($q === "kdei" ? "kedi" : undefined)} vocabulary={WORDS} onSuggest={(s) => { $q = s; $log = `öneri: ${s}` }}
      saved={$saved} onSave={(s) => { $saved = [...$saved, s] }} onRemoveSaved={(s) => { $saved = $saved.filter((x) => x !== s) }}
      hasMore onMore={() => { $log = "daha fazla" }} onOpen={(r) => { $log = `aç: ${r.id}` }}
      row={$own ? (r: SearchResult, q: string) => <div class="own-row" sx={{ p: 2 }}>{highlight(r.title, q)}</div> : undefined}
      highlight={(text, q) => highlight(text, q)} searchBox tips={<p>İpucu: "kedi" yazın.</p>}
      labels={{ region: "Sonuçlar", count: (n, ms) => `${n} sonuç${ms != null ? ` · ${Math.round(ms)} ms` : ""}`, didYouMean: "Şunu mu demek istediniz:", empty: (q) => `"${q}" bulunamadı`,
        save: "Kaydet", saved: "Kayıtlılar", more: "Devamını yükle", placeholder: "Evcil hayvan ara", types: "Türler", all: "Hepsi" }}
      motion />
  </div>
}
