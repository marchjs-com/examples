// HelpCenterSearch: a real-life SearchResults. The search page of a help centre: articles, community threads and
// people, type tabs with counts, saved searches, a loading skeleton while the "server" answers, and "Load more".
//
// What it shows and why: a real search is asynchronous. onSearch sets `loading` (a skeleton replaces the results),
// waits for the answer (simulated with a timer here: put your fetch there), then sets `results`, `total` and `took`
// (the count line says "7 sonuç (0,32 sn)"). `types` adds tabs; because we bind `type`, the tabs ask us to search
// again for that type (a server-side filter); without bind:type the component filters the results itself.
// `saved` + `onSave` + `onRemoveSaved` keep a list of saved searches as chips under the field.
// `hasMore` + `onMore` show "Load more" for paging. Results with `href` are links; the others call onOpen.
// Keyboard: ArrowDown from the field into the results, arrows to walk them, Enter to open.
import { SearchResults, type SearchResult } from "march/workspace"
import { fileText, message, user } from "march/icons"

// The "server": every document, with its type and an icon.
const ALL: SearchResult[] = Array.from({ length: 14 }, (_, i) => {
  const kind = ["doc", "thread", "person"][i % 3] as string
  return {
    id: `r${i}`, type: kind, icon: kind === "doc" ? fileText : kind === "thread" ? message : user,
    title: ["Fatura nasıl indirilir", "İade süreci", "Kart güncelleme", "Fatura adresi değişikliği", "Kargo takibi", "Ayşe Demir — Faturalama"][i % 6] as string,
    snippet: "Hesabım sayfasındaki adımlarla fatura, iade ve ödeme işlemlerinizi birkaç dakikada tamamlayın.",
    meta: kind === "thread" ? `${(i * 7) % 30} yanıt` : undefined,
  }
})
const PAGE = 5

export function HelpCenterSearch() {
  let $q = "fatura"
  let $type = ""
  let $hits: SearchResult[] = []
  let $total = 0
  let $took = 0
  let $busy = false
  let $saved: string[] = ["iade", "kargo"]
  // Ask the "server": filter by words and type, answer after 400 ms with one page.
  const ask = (q: string, more = false) => {
    $busy = !more
    const t0 = performance.now()
    setTimeout(() => {
      const words = q.toLocaleLowerCase("tr").split(/\s+/).filter(Boolean)
      const all = ALL.filter((r) => (!$type || r.type === $type) && words.every((w) => `${r.title} ${r.snippet}`.toLocaleLowerCase("tr").includes(w)))
      $hits = all.slice(0, more ? $hits.length + PAGE : PAGE)
      $total = all.length
      $took = performance.now() - t0
      $busy = false
    }, 400)
  }
  ask($q)
  return <div sx={{ p: 4 }} style={{ maxWidth: "40rem" }}>
    <SearchResults bind:query={$q} onSearch={(q) => ask(q)} results={$hits} loading={$busy} total={$total} took={$took}
      types={[{ value: "doc", label: "Makaleler" }, { value: "thread", label: "Topluluk" }, { value: "person", label: "Kişiler" }]}
      type={$type} setType={(t) => { $type = t; ask($q) }}
      saved={$saved} onSave={(s) => { $saved = [...$saved, s] }} onRemoveSaved={(s) => { $saved = $saved.filter((x) => x !== s) }}
      hasMore={$hits.length < $total} onMore={() => ask($q, true)}
      onOpen={(r) => console.log("open", r.id)} />
  </div>
}
