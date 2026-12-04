// MergeResolverLab: the full-featured MergeResolver example; it uses every prop at least once.
//
// Props shown here: base, ours, theirs, lang, value (bind:value), onChange, onResolve, picks (bind:picks), choices,
// showBase, context, words, toolbar, minimap, readonly, height, labels, motion, api and class.
// Use it as a reference when you need one specific option: find the prop below, copy the line.
// MergeResolverLab.test.tsx (next to this file) checks this example; it runs in MarchIDE's Tests tab when you save.
//
// Animation: motion={{ duration: 240, easing: "out" }} keeps settle, unfold and pulse short; they stay on the motion
// engine, so reduced motion and "Stop all" apply.
import { MergeResolver, type Resolution, type MergeResolverApi } from "march/office"
import { Button, Toggle } from "march/ui"

const BASE = `{
  "ad": "Kafe",
  "acilis": "08:00",
  "kapanis": "22:00",
  "wifi": false,
  "adres": "Moda Cad. 12",
  "menu": ["çay", "simit"]
}
`
const OURS = `{
  "ad": "Kafe",
  "acilis": "07:30",
  "kapanis": "22:00",
  "wifi": true,
  "adres": "Moda Cad. 12",
  "menu": ["çay", "simit", "kurabiye"]
}
`
const THEIRS = `{
  "ad": "Kafe",
  "acilis": "09:00",
  "kapanis": "23:00",
  "wifi": false,
  "adres": "Moda Cad. 12",
  "menu": ["çay", "simit", "poğaça"]
}
`

export function MergeResolverLab() {
  let $text = ""
  let $picks: (Resolution | null)[] = []
  let $changes = 0
  let $done = false
  let $readonly = false
  let api: MergeResolverApi | null = null
  return <div sx={{ flex: "col", gap: 3 }}>
    <div sx={{ flex: ["row", "wrap"], gap: 2 }}>
      {/* api: settle everything the same way from our own button. */}
      <Button size="sm" class="lab-all" on:click={() => api?.resolveAll("theirs")}>Hepsi onlarınki</Button>
      <Toggle bind:value={$readonly}>Salt okunur</Toggle>
    </div>
    {/* Every prop:
        - base / ours / theirs: the three texts; lang: syntax colours.
        - bind:value + onChange: the merged text after every decision (counted); onResolve: once all are settled.
        - bind:picks: the decisions; choices: which buttons a conflict offers; showBase: the base inside the card.
        - context: one unchanged line around a conflict; words: mark changed words; toolbar / minimap: the parts.
        - readonly: look only; height: scroll area; labels: our own texts; motion: shorter; api; class. */}
    <MergeResolver class="lab-merge" base={BASE} ours={OURS} theirs={THEIRS} lang="json"
      bind:value={$text} onChange={() => $changes++} onResolve={() => $done = true} bind:picks={$picks}
      choices={["ours", "theirs", "both", "edit"]} showBase context={1} words toolbar minimap readonly={$readonly}
      height="460px" labels={{ ours: "Şube", theirs: "Merkez", conflict: (n) => `Çakışma #${n}`, done: "Bitti" }}
      motion={{ duration: 240, easing: "out" }} api={(a: MergeResolverApi) => api = a} />
    <span class="lab-status" sx={{ text: "sm", color: "muted" }}>{() => `değişiklik: ${$changes} · ${$done ? "çözüldü" : "açık"} · seçim: ${$picks.filter(Boolean).length}`}</span>
  </div>
}
