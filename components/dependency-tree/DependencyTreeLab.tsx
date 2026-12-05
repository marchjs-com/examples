// DependencyTreeLab: the full-featured DependencyTree example; it uses every prop at least once.
//
// Props shown here: data, depth, statuses, filter (bind:filter), onSelect, toolbar, summary, dedupe, height, meta,
// labels, motion and class.
// Use it as a reference when you need one specific option: find the prop below, copy the line.
// DependencyTreeLab.test.tsx (next to this file) checks this example; it runs in MarchIDE's Tests tab when you save.
import { DependencyTree, type Dependency } from "march/workspace"
import { Button, Badge } from "march/ui"

const shared: Dependency = { name: "logger", version: "1.0.0" }
const BUILD: Dependency = { name: "release", version: "v3", dependencies: [
  { name: "compile", status: "ok", dependencies: [shared, { name: "lint", status: "slow", note: "48 s" }] },
  { name: "test", status: "ok", dependencies: [shared, { name: "e2e", status: "flaky" }] },
  { name: "deploy", status: "missing", note: "anahtar yok" },
] }

export function DependencyTreeLab() {
  // One signal per control: the filter (two-way bound), the chosen task's path, dedupe, the toolbar and the summary.
  let $q = ""
  let $path = "—"
  let $dedupe = true
  let $tools = true
  let $sum = true
  return <div sx={{ flex: "col", gap: 2 }}>
    <div sx={{ flex: ["row", "wrap"], gap: 2 }}>
      <Button size="sm" on:click={() => $q = $q ? "" : "e2e"}>{() => ($q ? "Süzgeci temizle" : "“e2e” süz")}</Button>
      <Button size="sm" on:click={() => $dedupe = !$dedupe}>{() => ($dedupe ? "Tekrarları aç" : "Tekrarları işaretle")}</Button>
      <Button size="sm" on:click={() => $tools = !$tools}>{() => ($tools ? "Araç çubuğunu gizle" : "Araç çubuğunu göster")}</Button>
      <Button size="sm" on:click={() => $sum = !$sum}>{() => ($sum ? "Özeti gizle" : "Özeti göster")}</Button>
    </div>
    {/* The visible output of bind:filter and onSelect. */}
    <p sx={{ text: "sm", color: "muted" }}>{() => `Süzgeç: ${$q || "yok"} · yol: ${$path}`}</p>
    {() => (
      /* The props, group by group (the tree is drawn again when dedupe / toolbar / summary change):
         - class: our class (the tests find the tree by it).
         - data: a build pipeline instead of packages; depth: levels open at first.
         - statuses: our own "slow" and "flaky" next to the built-in ok / missing (label and dot tone).
         - bind:filter: the filter text, shared with the toolbar's field and the Lab's button.
         - onSelect: the chosen row and its path from the root.
         - toolbar, summary, dedupe: the filter bar, the counts line, marking repeats (logger is used twice).
         - height: the virtual list's height in px.
         - meta: our own row trail — a Badge with the status, or "hazır".
         - labels: every text; the tree's name and the summary's packages count here.
         - motion: false would turn off the opening and landing animations. */
      <DependencyTree class="lab-dep" data={BUILD} depth={2}
        statuses={{ slow: { label: "yavaş", tone: "warn" }, flaky: { label: "kararsız", tone: "danger" } }}
        bind:filter={$q} onSelect={(p) => { $path = p.path.join(" › ") }}
        toolbar={$tools} summary={$sum} dedupe={$dedupe} height={260}
        meta={(d) => <Badge>{d.status ?? "hazır"}</Badge>}
        labels={{ tree: "Yayın hattı", packages: (n) => `${n} görev` }} motion />
    )}
  </div>
}
