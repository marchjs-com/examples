// PolicyMerge: a real-life MergeResolver example: two editors changed the same help-centre article while offline.
//
// What it shows: the article as published (base), the support team's edit (ours) and the legal team's edit (theirs).
// Settle each conflict, then "Yayınla" saves the merged article. The button stays off while a conflict is open, and a
// short note tells how many are left.
// When to use this pattern: offline editing that syncs later, "someone changed this page while you were editing",
// pull requests in a content tool.
//
// How it works: bind:picks holds the decision of every conflict (null while open); api.open() counts the open ones.
// onResolve fires once every conflict is settled, with the final text: that is when saving makes sense.
// choices={["ours", "theirs", "edit"]} leaves out "both": two versions of a policy sentence side by side make no sense.
//
// Animation and keyboard as in every MergeResolver: decisions settle, n / p walk, o / t decide.
import { MergeResolver, type Resolution, type MergeResolverApi } from "march/office"
import { Button, Alert } from "march/ui"

const BASE = `# İade koşulları

Ürünü teslimden sonra 14 gün içinde iade edebilirsiniz.
Ürün kullanılmamış ve ambalajında olmalıdır.
İade kargo ücreti alıcıya aittir.

## Para iadesi

Ücret, ürün depomuza ulaştıktan sonra 7 iş günü içinde iade edilir.
`
const SUPPORT = `# İade koşulları

Ürünü teslimden sonra 30 gün içinde iade edebilirsiniz.
Ürün kullanılmamış ve ambalajında olmalıdır.
İade kargo ücreti bizden.

## Para iadesi

Ücret, ürün depomuza ulaştıktan sonra 3 iş günü içinde, kartınıza iade edilir.
`
const LEGAL = `# İade koşulları

Ürünü teslimden sonra 14 gün içinde, gerekçe göstermeden iade edebilirsiniz.
Ürün kullanılmamış ve ambalajında olmalıdır.
İade kargo ücreti alıcıya aittir.

## Para iadesi

Ücret, iade talebinizden sonra en geç 14 gün içinde iade edilir.
`

export function PolicyMerge() {
  let $article = ""
  let $picks: (Resolution | null)[] = []
  let $ready = false
  let $published = false
  let api: MergeResolverApi | null = null
  return <div sx={{ flex: "col", gap: 3 }}>
    <MergeResolver base={BASE} ours={SUPPORT} theirs={LEGAL} lang="md" bind:value={$article} bind:picks={$picks}
      choices={["ours", "theirs", "edit"]} labels={{ ours: "Destek ekibi", theirs: "Hukuk ekibi" }} height="420px"
      api={(a) => api = a} onResolve={() => $ready = true} />
    {/* $picks changes with every decision: reading it here keeps the note up to date. */}
    <div sx={{ flex: ["row", "wrap"], gap: 2 }}>
      <Button disabled={!$ready} on:click={() => $published = true}>Yayınla</Button>
      <span sx={{ text: "sm", color: "muted" }}>{() => { void $picks; const n = api?.open() ?? 0; return n ? `${n} çakışma açık` : "Hazır" }}</span>
    </div>
    {() => ($published ? <Alert tone="success" title="Yayınlandı">Makale {$article.split(/\r?\n/).length - 1} satır olarak kaydedildi.</Alert> : null)}
  </div>
}
