// ContactsPhone: a real-life IndexRail. The contacts screen of a phone: a long, sorted list with letter headers and
// the A–Z rail at the edge that jumps to a letter.
//
// What it shows and why: the list and the rail are separate. We sort the names with the locale's rules, file each
// one under its index letter with `indexLetter` (the same helper the rail uses, so "Çağla" lands under Ç and
// "İpek" under İ), and give the rail the letters that have contacts (`available`). onPick scrolls the header of that
// letter into view; `value` keeps the rail's current letter in step with the scroll position.
// For a ready-made version of this whole screen, see GroupedList with `index`.
// Keyboard: the rail is one slider (arrows, Page Up / Down, typing a letter); the list itself scrolls normally.
import { IndexRail, indexLetter, alphabetOf } from "march/workspace"

// The names are Turkish, so the index uses the Turkish alphabet whatever the visitor's language is.
const TR = alphabetOf("tr")

const NAMES = ["Ahmet Kaya", "Ayşe Demir", "Burak Şahin", "Can Yılmaz", "Çağla Er", "Deniz Ak", "Ece Tunç", "Emre Koç",
  "Fatma Öz", "Gökhan Uz", "Hande Su", "Irmak Gül", "İpek Ay", "Kemal Taş", "Leyla Bal", "Mert Çelik", "Nazlı Ok",
  "Oğuz Acar", "Özge Kılıç", "Pınar Dağ", "Selin Ateş", "Şule Kurt", "Tolga Er", "Umut Sarı", "Ümit Yalın", "Zeynep Ulu", "112 Acil"]

export function ContactsPhone() {
  // Sort with Turkish rules, then group under each index letter (digits and symbols go under "#").
  const sorted = [...NAMES].sort((a, b) => a.localeCompare(b, "tr"))
  const letters = [...new Set(sorted.map((n) => indexLetter(n, TR, "tr")))]
  let list: HTMLElement | undefined
  let $at = letters[0] ?? ""
  // Scroll the letter's header to the top of the list.
  const jump = (l: string) => {
    $at = l
    const head = list?.querySelector(`[data-letter="${l}"]`) as HTMLElement | null
    if (head && list) list.scrollTop = head.offsetTop - list.offsetTop
  }
  // Follow the scroll: the last header above the list's top edge is the current letter.
  const follow = () => {
    if (!list) return
    for (const h of list.querySelectorAll<HTMLElement>("[data-letter]")) if (h.offsetTop - list.offsetTop <= list.scrollTop + 4) $at = h.dataset.letter ?? $at
  }
  return <div sx={{ flex: "row", gap: 1, p: 2 }} style={{ height: "28rem", maxWidth: "22rem", border: "1px solid var(--m-border)", borderRadius: "20px" }}>
    <div ref={(el: HTMLElement) => { list = el }} on:scroll={follow} style={{ flex: "1", overflowY: "auto" }}>
      {letters.map((l) => <section>
        <div data-letter={l} sx={{ px: 2, py: 1 }} style={{ position: "sticky", top: "0", background: "var(--m-surface)", fontWeight: "600" }}>{l}</div>
        {sorted.filter((n) => indexLetter(n, TR, "tr") === l).map((n) => <div sx={{ px: 2, py: 2 }}>{n}</div>)}
      </section>)}
    </div>
    {/* hash: a "#" before A for the number entries. The rail folds into dots by itself when it is short (compact "auto"). */}
    <IndexRail letters={TR} available={letters} hash value={() => $at} onPick={jump} />
  </div>
}
