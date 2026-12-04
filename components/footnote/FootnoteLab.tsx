// FootnoteLab: the full-featured Footnote example; it uses every prop at least once.
//
// Props shown here: note, mode, marker, open (bind:open), onOpenChange, wideFrom, labels, motion, class and content
// (children).
// Use it as a reference when you need one specific option: find the prop below, copy the line.
// FootnoteLab.test.tsx (next to this file) checks this example; it runs in MarchIDE's Tests tab when you save.
import { Button } from "march/ui"
import { Footnote } from "march/text"

// The three modes the Lab cycles through. The Lab starts with "inline" so it behaves the same on every screen width
// ("side" depends on the width: beside the text on wide screens, in place on narrow ones).
const MODES = ["inline", "tip", "side"] as const

export function FootnoteLab() {
  // One signal per control: the open state (two-way bound), how often the number changed it (onOpenChange), the mode,
  // whether a sign replaces the counted number, and whether motion is on.
  let $open = false
  let $changes = 0
  let $mode = 0
  let $dagger = false
  let $motion = true
  return <div sx={{ flex: "col", gap: 2 }}>
    <div sx={{ flex: ["row", "wrap"], gap: 2 }}>
      <Button size="sm" on:click={() => $open = !$open}>{() => ($open ? "Notu kapat" : "Notu aç")}</Button>
      <Button size="sm" on:click={() => $mode = ($mode + 1) % MODES.length}>{() => `Biçim: ${MODES[$mode]}`}</Button>
      <Button size="sm" on:click={() => $dagger = !$dagger}>İşareti değiştir</Button>
      <Button size="sm" on:click={() => $motion = !$motion}>{() => ($motion ? "Hareketi kapat" : "Hareketi aç")}</Button>
    </div>
    {/* The visible output of the bound open state and of onOpenChange's counter. */}
    <p sx={{ text: "sm", color: "muted" }}>{() => `Not: ${$open ? "açık" : "kapalı"} · değişim: ${$changes}`}</p>
    {/* data-m-notes: the numbering scope; footnotes count themselves in reading order inside it. */}
    <div data-m-notes="" sx={{ p: 3 }}>
      {/* The props, group by group:
          - class: our class (used by the tests); children: the words the note belongs to.
          - note: the note itself; text here, nodes (links included) work too.
          - mode: "inline" opens after the words, "tip" in a floating panel, "side" beside the paragraph; an accessor.
          - marker: a sign or number of your own; undefined falls back to the counted number ("1").
          - bind:open / onOpenChange: two-way open state; the callback runs when the number opens or closes it.
          - wideFrom: from this width (px) a "side" note sits beside the text; narrower, it opens in place.
          - labels: the names screen readers hear for the number button and the note (functions get the marker).
          - motion: false (or reduced motion) opens without the small slide. */}
      <p>
        {"March'ın çekirdeği "}
        <Footnote class="lab-fn" note="Gzip ile sıkıştırılmış boyut; ikonlar ve bileşenler ayrı yüklenir."
          mode={() => MODES[$mode]} marker={() => ($dagger ? "†" : undefined)}
          bind:open={$open} onOpenChange={() => $changes++} wideFrom={800}
          labels={{ ref: (m) => `Kaynak ${m}`, note: (m) => `Kaynak notu ${m}` }}
          motion={() => $motion}>12 KB'tan küçüktür</Footnote>
        {" ve bağımlılığı yoktur."}
      </p>
    </div>
  </div>
}
