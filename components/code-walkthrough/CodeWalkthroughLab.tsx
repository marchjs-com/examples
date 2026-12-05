// CodeWalkthroughLab: the full-featured CodeWalkthrough example; it uses every prop at least once.
//
// Props shown here: code, lang, steps, step (bind:step), onStepChange, layout, splitFrom, dim, lineNumbers, scrollSync,
// labels, motion and class.
// Use it as a reference when you need one specific option: find the prop below, copy the line.
// CodeWalkthroughLab.test.tsx (next to this file) checks this example; it runs in MarchIDE's Tests tab when you save.
import { Button } from "march/ui"
import { CodeWalkthrough } from "march/text"

// The code being explained: a small March counter.
const CODE = `import { Button } from "march/ui"

export function Counter() {
  let $count = 0
  const double = () => $count * 2
  return <div>
    <p>{() => \`\${$count} · iki katı \${double()}\`}</p>
    <Button on:click={() => $count++}>Artır</Button>
  </div>
}`

// Four steps; the last one has no `lines`, so it lights up the whole code.
const STEPS = [
  { lines: 1, title: "İçe aktarma", body: "Button, march/ui'den gelir." },
  { lines: "4-5", title: "Durum", body: "$count bir sinyal, double ondan türeyen bir değerdir." },
  { lines: [7, 8], title: "Görünüm", body: "Metin yalnız $count değişince yenilenir; düğme sayacı artırır." },
  { title: "Bütün", body: "Hepsi bu: on satırda tepkisel bir sayaç." },
]
const LAYOUTS = ["split", "stacked", "auto"] as const

export function CodeWalkthroughLab() {
  // One signal per control: the active step (two-way bound), how often the reader changed it (onStepChange), the
  // layout, whether other lines dim, and whether motion is on.
  let $step = 0
  let $changes = 0
  let $layout = 0
  let $dim = true
  let $motion = true
  return <div sx={{ flex: "col", gap: 2 }}>
    <div sx={{ flex: ["row", "wrap"], gap: 2 }}>
      <Button size="sm" on:click={() => $step = Math.min($step + 1, STEPS.length - 1)}>İleri</Button>
      <Button size="sm" on:click={() => $step = 0}>Başa dön</Button>
      <Button size="sm" on:click={() => $layout = ($layout + 1) % LAYOUTS.length}>{() => `Düzen: ${LAYOUTS[$layout]}`}</Button>
      <Button size="sm" on:click={() => $dim = !$dim}>{() => ($dim ? "Soluklaştırmayı kapat" : "Soluklaştır")}</Button>
      <Button size="sm" on:click={() => $motion = !$motion}>{() => ($motion ? "Hareketi kapat" : "Hareketi aç")}</Button>
    </div>
    {/* The visible output of the bound step and of onStepChange's counter. */}
    <p sx={{ text: "sm", color: "muted" }}>{() => `Etkin adım: ${$step + 1} · değişim: ${$changes}`}</p>
    {/* The props, group by group:
        - class: our class (used by the tests).
        - code / lang: the source and its language (CodeView colours it). lineNumbers: the gutter (on by default).
        - steps: { lines, title, body }; lines as a number, a "4-5" range string or a list; none lights the whole code.
        - bind:step / onStepChange: the active step; the callback runs when the reader moves (arrows, a note).
        - layout: "split" (side by side), "stacked" or "auto" (split from `splitFrom` px wide); an accessor here.
        - dim: dim the lines outside the step (they stay readable and selectable).
        - scrollSync: false here, so scrolling the page does not change the step (the Lab's buttons do); on by default.
        - labels: the head's "Adım 1/4" (a function gets the number and the count) and the arrows' names.
        - motion: false (or reduced motion): no fades, and scrolling jumps instead of gliding. */}
    <CodeWalkthrough class="lab-walk" code={CODE} lang="tsx" steps={STEPS}
      bind:step={$step} onStepChange={() => $changes++}
      layout={() => LAYOUTS[$layout]} splitFrom={720} dim={() => $dim} lineNumbers scrollSync={false}
      labels={{ step: (n, total) => `Adım ${n}/${total}`, prev: "Önceki not", next: "Sonraki not" }}
      motion={() => $motion} />
  </div>
}
