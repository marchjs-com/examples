// DiffViewerLab: the full-featured DiffViewer example; it uses every prop at least once.
//
// Props shown here: before, after, json, lang, view (bind:view), onView, context, folding, wrap, ignoreWhitespace,
// ignoreCase, granularity, lineNumbers, minimap, toolbar, review, decisions (bind:decisions), onReview, height,
// asyncFrom, maxRows, renderLine, empty, labels, motion, api and class.
// Use it as a reference when you need one specific option: find the prop below, copy the line.
// DiffViewerLab.test.tsx (next to this file) checks this example; it runs in MarchIDE's Tests tab when you save.
//
// Animation: motion={{ duration: 220, easing: "out", stagger: 10 }} keeps the row glide, unfold and pulse short; they
// stay on the motion engine, so reduced motion and "Stop all" apply.
import { DiffViewer, type DiffDecision, type DiffView, type DiffViewerApi } from "march/office"
import { Button } from "march/ui"

const OLD = `export function selam(ad) {
  return "Merhaba " + ad;
}

const a = 1;
const b = 2;
const c = 3;
const d = 4;
const e = 5;
const f = 6;

export const SURUM = 1;
`
const NEW = `export function selam(ad, saat = 9) {
  return (saat < 12 ? "Günaydın " : "Merhaba ") + ad;
}

const a = 1;
const b = 2;
const c = 3;
const d = 4;
const e = 5;
const f = 6;

export const SURUM = 2;
`

export function DiffViewerLab() {
  let $view: DiffView = "split"
  let $decisions: Record<number, DiffDecision> = {}
  let $out = ""
  let $views = 0
  let api: DiffViewerApi | null = null
  return <div sx={{ flex: "col", gap: 3 }}>
    <div sx={{ flex: ["row", "wrap"], gap: 2 }}>
      {/* api: go to the next change from our own button; expandAll unfolds every hidden run. */}
      <Button size="sm" class="lab-next" on:click={() => api?.next()}>Sonraki değişiklik</Button>
      <Button size="sm" variant="ghost" class="lab-expand" on:click={() => api?.expandAll()}>Hepsini aç</Button>
    </div>
    {/* Every prop:
        - before / after: the two texts; json={false}: compare as text; lang: syntax colours.
        - bind:view + onView: the layout, counted when the toolbar changes it.
        - context / folding: two unchanged lines around a change, longer runs fold.
        - wrap, ignoreWhitespace, ignoreCase, granularity="char": how lines are compared and drawn.
        - lineNumbers, minimap, toolbar (only some tools): the parts around the rows.
        - review + bind:decisions + onReview: accept / reject each change, the resulting text comes back.
        - height, asyncFrom, maxRows: big inputs scroll, are compared in slices and drawn in parts.
        - renderLine: our own content for unchanged lines (undefined keeps the default colours and marks);
          empty: shown when the sides are equal; labels: our own texts; motion: shorter; api; class. */}
    <DiffViewer class="lab-diff" before={OLD} after={NEW} json={false} lang="js"
      bind:view={$view} onView={() => $views++} context={2} folding wrap={false}
      ignoreWhitespace={false} ignoreCase={false} granularity="char" lineNumbers minimap
      toolbar={["titles", "stats", "view", "nav"]} review bind:decisions={$decisions} onReview={(_d, text) => $out = text}
      height="360px" asyncFrom={8000} maxRows={2000}
      renderLine={(text, side, line) => line.kind === "same" ? <span class="lab-same">{text}</span> : undefined}
      empty={<span class="lab-empty">Aynı</span>}
      labels={{ before: "Dün", after: "Bugün", accept: "Al", reject: "Bırak", stats: (a, r) => `${a} eklendi, ${r} silindi` }}
      motion={{ duration: 220, easing: "out", stagger: 10 }} api={(a: DiffViewerApi) => api = a} />
    <span class="lab-status" sx={{ text: "sm", color: "muted" }}>Görünüm: {$view} ({$views}) · karar: {Object.keys($decisions).length}</span>
    <span class="lab-out" sx={{ text: "sm", color: "muted" }}>{() => ($out ? `İnceleme metni: ${$out.trim().split(/\r?\n/).length} satır` : "Henüz karar yok")}</span>
  </div>
}
