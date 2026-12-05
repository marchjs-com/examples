// CascaderLab: the full-featured Cascader example; it uses every prop at least once.
//
// Props shown here: options, value (bind:value), onChange, load, changeOnSelect, expandTrigger, search, searchLimit,
// separator, displayRender, placeholder, clearable, renderOption, expandIcon, clearIcon, size, motion, labels,
// onOpenChange, disabled, readonly, invalid, name, id, aria-label, describedby and class.
// Use it as a reference when you need one specific option: find the prop below, copy the line.
// CascaderLab.test.tsx (next to this file) checks this example; it runs in MarchIDE's Tests tab when you save.
import { Cascader } from "march/entry"
import { Button, Badge } from "march/ui"
import { animate } from "march/motion"

const CATALOG = [
  { value: "elec", label: "Elektronik", hint: "312", children: [
    { value: "phone", label: "Telefon", children: [{ value: "android", label: "Android" }, { value: "ios", label: "iOS" }] },
    { value: "pc", label: "Bilgisayar", children: [{ value: "laptop", label: "Dizüstü" }, { value: "desktop", label: "Masaüstü", disabled: true }] },
  ] },
  { value: "home", label: "Ev & Yaşam", hint: "128", children: [{ value: "kitchen", label: "Mutfak" }] },
  { value: "books", label: "Kitap", hint: "940", isLeaf: true },
]

export function CascaderLab() {
  let $cat: string[] = ["elec", "phone", "ios"]
  let $log = "—"
  let $any = false
  let $click = false
  let $locked = false
  return <div sx={{ flex: "col", gap: 2 }} style={{ maxWidth: "30rem" }}>
    <div sx={{ flex: ["row", "wrap"], gap: 2 }}>
      <Button size="sm" on:click={() => { $any = !$any }}>{() => ($any ? "Yalnız yaprak" : "Her düzey")}</Button>
      <Button size="sm" on:click={() => { $click = !$click }}>{() => ($click ? "Üstüne gelince aç" : "Tıklayınca aç")}</Button>
      <Button size="sm" on:click={() => { $locked = !$locked }}>{() => ($locked ? "Kilidi aç" : "Kilitle")}</Button>
    </div>
    {/* The props, group by group:
        - options: the tree; `hint` shows muted after a label, `disabled` turns a node off, `isLeaf` says "no children"
          (so `load` is not asked). Kitchen has no children and no isLeaf: `load` brings them.
        - bind:value: the key path; onChange hears every change too. onOpenChange: the panel opened / closed.
        - load(node, path): lazy children (a promise). changeOnSelect: any level can be the value.
        - expandTrigger: "hover" (default) or "click" opens the next column; focus always does (keyboard).
        - search / searchLimit: the search over every path and the most results; separator joins labels.
        - displayRender(labels, nodes): our own field text (here the last label bold, the rest muted).
        - placeholder, clearable, clearIcon, expandIcon: the field's empty text, the clear button and its icon, the
          branch arrow (it mirrors in right-to-left).
        - renderOption(node, { depth, branch, selected, active }): our own row (here a count Badge on the top level).
        - size "sm" | "md"; motion: "slide" (default), "fade", "none" / false or (el, depth) => playback (ours below,
          on march/motion's animate, which honours reduced motion).
        - labels: every text; disabled / readonly; invalid with describedby; name for a form post; id, aria-label,
          class on the field. */}
    <Cascader class="lab-casc" id="category" name="category" aria-label="Kategori" describedby="category-hint"
      options={CATALOG} bind:value={$cat}
      onChange={(v: string[]) => { $log = `değer: ${v.join("/") || "boş"}` }}
      onOpenChange={(open: boolean) => { $log = open ? "panel açıldı" : "panel kapandı" }}
      load={(node) => new Promise((ok) => setTimeout(() => ok(node.value === "kitchen" ? [{ value: "pot", label: "Tencere", isLeaf: true }, { value: "pan", label: "Tava", isLeaf: true }] : []), 400))}
      changeOnSelect={$any} expandTrigger={$click ? "click" : "hover"}
      search searchLimit={20} separator=" › "
      displayRender={(labels) => <span>{labels.slice(0, -1).map((l) => <span sx={{ color: "muted" }}>{`${l} › `}</span>)}<b>{labels[labels.length - 1]}</b></span>}
      placeholder="Kategori seçin" clearable clearIcon="lucide:eraser" expandIcon="lucide:chevron-right"
      renderOption={(node, st) => <span sx={{ flex: "row", gap: 2 }}>
        <span>{node.label}</span>{st.depth === 0 && node.hint ? <Badge tone="neutral">{node.hint as string}</Badge> : null}
      </span>}
      size="md"
      motion={(el: HTMLElement, depth: number) => { return animate(el, { opacity: [0, 1], transform: ["translateY(-6px)", "none"] }, { duration: 160 + depth * 40 }) }}
      labels={{ search: "Kategori ara", clear: "Seçimi sil", panel: "Kategoriler", empty: "Alt kategori yok", failed: "Yüklenemedi", retry: "Tekrar",
        loading: (l: string) => `${l} yükleniyor`, noMatch: (q: string) => `"${q}" bulunamadı`, column: (d: number) => `${d}. düzey` }}
      disabled={$locked} readonly={false} invalid={$cat.length === 0} />
    <p id="category-hint" sx={{ text: "sm", color: "muted" }}>{() => `Son olay: ${$log}`}</p>
  </div>
}
