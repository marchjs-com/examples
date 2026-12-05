// SpoilerLab: the full-featured Spoiler example; it uses every prop at least once.
//
// Props shown here: variant, revealed (bind:revealed), onRevealedChange, hideAgain, block, labels, reveal, motion,
// class and content (children).
// Use it as a reference when you need one specific option: find the prop below, copy the line.
// SpoilerLab.test.tsx (next to this file) checks this example; it runs in MarchIDE's Tests tab when you save.
import { Button } from "march/ui"
import { Spoiler } from "march/text"
import { animate } from "march/motion"

const VARIANTS = ["blur", "bar", "noise"] as const

export function SpoilerLab() {
  // One signal per control: the shown state (two-way bound), how often the reader changed it (onRevealedChange),
  // the cover, whether a second press hides it again, and whether motion is on.
  let $shown = false
  let $changes = 0
  let $variant = 0
  let $again = true
  let $motion = true
  return <div sx={{ flex: "col", gap: 2 }}>
    <div sx={{ flex: ["row", "wrap"], gap: 2 }}>
      <Button size="sm" on:click={() => $shown = !$shown}>{() => ($shown ? "Dışarıdan gizle" : "Dışarıdan göster")}</Button>
      <Button size="sm" on:click={() => $variant = ($variant + 1) % VARIANTS.length}>{() => `Örtü: ${VARIANTS[$variant]}`}</Button>
      <Button size="sm" on:click={() => $again = !$again}>{() => ($again ? "Tek yönlü yap" : "Yeniden gizlenebilir yap")}</Button>
      <Button size="sm" on:click={() => $motion = !$motion}>{() => ($motion ? "Hareketi kapat" : "Hareketi aç")}</Button>
    </div>
    {/* The visible output of the bound state and of onRevealedChange's counter. */}
    <p sx={{ text: "sm", color: "muted" }}>{() => `Durum: ${$shown ? "açık" : "gizli"} · değişim: ${$changes}`}</p>
    {/* The props, group by group:
        - class: our class (used by the tests); children: the hidden content (any nodes).
        - variant: the cover, "blur", "bar" or "noise"; an accessor, so the button switches it.
        - bind:revealed / onRevealedChange: two-way shown state; the callback runs when the reader opens or hides it.
        - hideAgain: a second press hides it again; an accessor here.
        - block: a block (paragraphs, a picture) with a hint in its middle, instead of inline text.
        - labels: every text: the hidden button's name, the shown button's name (with hideAgain) and the block's hint.
        - reveal: your own reveal animation; it gets the content element and { variant }. Here a small zoom with
          march/motion's animate. reveal={false} would show it with no animation.
        - motion: false (or reduced motion) reveals without any movement, custom or built-in. */}
    <Spoiler class="lab-sp" variant={() => VARIANTS[$variant]} bind:revealed={$shown}
      onRevealedChange={() => $changes++} hideAgain={() => $again} block
      labels={{ show: "Sonu göster", hide: "Sonu gizle", hint: "Dizinin sonu burada: görmek için dokun" }}
      reveal={(el) => { animate(el, { opacity: [0, 1], transform: ["scale(0.96)", "scale(1)"] }, { duration: 380 }) }}
      motion={() => $motion}>
      <p sx={{ p: 3 }}>Kahramanın yıllardır aradığı harita, aslında annesinin eski yemek kitabının arka kapağındaymış.</p>
    </Spoiler>
  </div>
}
