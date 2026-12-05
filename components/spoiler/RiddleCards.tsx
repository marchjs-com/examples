// RiddleCards: a creative, simple Spoiler. Three riddles whose answers hide under a solid bar until you tap them.
//
// What it shows and why: a riddle is only fun if the answer stays hidden until you have guessed. variant="bar" covers
// the answer with a solid bar (the cover keeps the text's length, so nothing jumps when it opens), and `hideAgain`
// lets a second tap hide it again, so you can pass the screen to a friend.
// Keyboard: each hidden answer is a button (Tab, then Enter or Space); while hidden, a screen reader does not read it.
import { Spoiler } from "march/text"

// The riddles and their answers.
const RIDDLES = [
  { q: "Ağzı var dili yok, konuşur sesi yok. Nedir?", a: "Mektup" },
  { q: "Ben giderim o gider, ardımdan tin tin eder. Nedir?", a: "Gölge" },
  { q: "Kat kat esvabı var, açılmaz kapısı. Nedir?", a: "Lahana" },
]

export function RiddleCards() {
  return <div sx={{ flex: "col", gap: 3, p: 4 }}>
    {RIDDLES.map((r, i) => <p>
      <strong>{`${i + 1}. `}</strong>{r.q}{" Cevap: "}
      {/* labels: the names screen readers hear for the hidden and the shown state. */}
      <Spoiler variant="bar" hideAgain labels={{ show: "Cevabı göster", hide: "Cevabı gizle" }}>{r.a}</Spoiler>
    </p>)}
  </div>
}
