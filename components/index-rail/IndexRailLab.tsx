// IndexRailLab: the full-featured IndexRail example; it uses every prop at least once.
//
// Props shown here: onPick, letters, available, value (bind:value), hash, bubble, haptic, compact, labels, motion and
// class. Helpers: alphabetOf (a locale's letters) and indexLetter (the letter a text files under).
// Use it as a reference when you need one specific option: find the prop below, copy the line.
// IndexRailLab.test.tsx (next to this file) checks this example; it runs in MarchIDE's Tests tab when you save.
import { Button } from "march/ui"
import { IndexRail, alphabetOf } from "march/workspace"

const LOCALES = ["tr", "en", "es"] as const

export function IndexRailLab() {
  // One signal per control: the bound letter, how many picks happened, the alphabet, compact mode and motion.
  let $letter = "A"
  let $picks = 0
  let $loc = 0
  let $compact = false
  let $motion = true
  return <div sx={{ flex: "col", gap: 2 }}>
    <div sx={{ flex: ["row", "wrap"], gap: 2 }}>
      <Button size="sm" on:click={() => $loc = ($loc + 1) % LOCALES.length}>{() => `Alfabe: ${LOCALES[$loc]}`}</Button>
      <Button size="sm" on:click={() => $compact = !$compact}>{() => ($compact ? "Harfleri aç" : "Noktalara katla")}</Button>
      <Button size="sm" on:click={() => $motion = !$motion}>{() => ($motion ? "Hareketi kapat" : "Hareketi aç")}</Button>
    </div>
    {/* The visible output of bind:value and of onPick's counter. */}
    <p sx={{ text: "sm", color: "muted" }}>{() => `Harf: ${$letter} · seçim: ${$picks}`}</p>
    <div style={{ height: "24rem", display: "flex", justifyContent: "flex-end" }}>
      {/* The props, group by group:
          - class: our class (used by the tests).
          - letters: the alphabet; alphabetOf(locale) gives Turkish, Spanish or plain A–Z letters. An accessor here.
          - available: letters that have entries; the others are dimmed and skipped (here: no Q, W, X).
          - bind:value / onPick: the current letter both ways; onPick runs for each letter reached.
          - hash: "#" first, for entries that start with a digit or a symbol.
          - bubble: the big letter beside the finger; a function draws your own (here the letter in a frame).
          - haptic: a short tick per new letter ("selection"; false turns it off; or another kind).
          - compact: true folds the letters into dots, "auto" does it only when the rail is short, false never.
          - labels: the rail's name and how a letter is spoken.
          - motion: false keeps the bubble still. */}
      <IndexRail class="lab-rail" letters={() => alphabetOf(LOCALES[$loc])}
        available={() => alphabetOf(LOCALES[$loc]).filter((l) => !"QWX".includes(l))}
        bind:value={$letter} onPick={() => $picks++} hash
        bubble={(l) => <span style={{ border: "2px solid currentColor", borderRadius: "8px", padding: "0 6px" }}>{l}</span>}
        haptic="light" compact={() => $compact}
        labels={{ rail: "Rehber dizini", letter: (l) => (l === "#" ? "Rakamlar" : `${l} harfi`) }}
        motion={() => $motion} />
    </div>
  </div>
}
