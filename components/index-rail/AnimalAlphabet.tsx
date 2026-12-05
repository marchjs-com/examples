// AnimalAlphabet: a creative, simple IndexRail. A children's picture dictionary: slide a finger along the rail and the
// big card shows an animal for the letter under it.
//
// What it shows and why: IndexRail does not scroll anything itself, it reports letters. Here every reported letter
// (onPick) just changes which animal the card shows, so sliding along the rail flips through the alphabet like a
// flip-book. The rail follows the page's locale; our animals are Turkish, so we pin the Turkish alphabet with
// `letters={alphabetOf("tr")}` (Ç, Ğ, İ, Ö, Ş, Ü). `available` dims the letters we have no animal for; the rail skips them.
// Keyboard: the rail is a slider; arrow keys step through the letters, typing a letter jumps to it.
import { IndexRail, alphabetOf } from "march/workspace"

// One animal per letter (not every letter has one: those are dimmed on the rail).
const ANIMALS: Record<string, string> = {
  A: "🐝 Arı", B: "🐟 Balık", C: "🦌 Ceylan", Ç: "🦗 Çekirge", D: "🐫 Deve", E: "🐴 Eşek", F: "🐘 Fil", G: "🦍 Goril",
  H: "🐓 Horoz", K: "🐈 Kedi", L: "🐦 Leylek", M: "🐒 Maymun", P: "🐧 Penguen", S: "🐿️ Sincap", Ş: "🦅 Şahin",
  T: "🐇 Tavşan", Y: "🐬 Yunus", Z: "🦓 Zebra",
}

export function AnimalAlphabet() {
  // The letter the rail last reported; the card reads it.
  let $letter = "A"
  return <div sx={{ flex: "row", gap: 3, p: 4 }} style={{ height: "22rem" }}>
    {/* The card: one big letter and its animal. */}
    <div sx={{ flex: "col", gap: 2, p: 4 }} style={{ flex: "1", alignItems: "center", justifyContent: "center", borderRadius: "24px", background: "var(--m-surface-2)" }}>
      <strong style={{ fontSize: "4rem" }}>{() => $letter}</strong>
      <span style={{ fontSize: "1.5rem" }}>{() => ANIMALS[$letter] ?? ""}</span>
    </div>
    {/* available: the letters that have an animal; value: the current letter (highlighted on the rail);
        onPick: called for every letter the finger passes. */}
    <IndexRail letters={alphabetOf("tr")} available={Object.keys(ANIMALS)} value={() => $letter} onPick={(l) => { $letter = l }} />
  </div>
}
