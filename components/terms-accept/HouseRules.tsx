// HouseRules: the smallest useful TermsAccept — a board-game café's house rules that guests read before booking a
// table. The rules are plain children; Accept unlocks once the last rule has been seen.
//
// What it shows:
// - Anything inside <TermsAccept> is the text: here a numbered list. The box scrolls, a thin line above it shows how
//   far it has been read, and "Scroll to the end" jumps there.
// - The end of the text is watched (an IntersectionObserver sentinel plus the scroll position), so the wheel, touch
//   and the keyboard all count: click into the box and press End or Page Down.
// - `height` sets the box height (any CSS length); a short text that fits is read at once.
// - onAccept gets the `version` you passed; announce-on-accept and the "Accepted on …" note come for free.
// When to use it: anything people must read before they agree: rules, waivers, terms, consent texts.
import { TermsAccept } from "march/account"

const RULES = [
  "Oyunları masanda aç, bitince kutusuna geri koy.",
  "Kartları ıslak bardaklardan uzak tut; her masada bardak altlığı var.",
  "Kayıp parça bulursan kasaya bırak, ödül olarak bir kurabiye senden.",
  "Yeni bir oyun mu öğrenmek istiyorsun? Görevlilerden kuralları anlatmalarını iste.",
  "Masa süresi 3 saattir; sırada bekleyen yoksa uzatabilirsin.",
  "Kazanmak güzel, ama herkesin eğlenmesi daha güzel. Kibar ol.",
]

export function HouseRules() {
  let $note = ""
  return <div sx={{ flex: "col", gap: 2 }} style={{ maxWidth: "30rem" }}>
    <TermsAccept title="Kutu Oyunları Kafe · Ev kuralları" version="2" height="9rem"
      onAccept={(version) => { $note = `Kurallar (sürüm ${version}) kabul edildi. Masan hazır!` }}>
      <ol sx={{ gap: 1 }} style={{ display: "grid", paddingInlineStart: "1.2rem" }}>{RULES.map((r) => <li>{r}</li>)}</ol>
    </TermsAccept>
    <p sx={{ text: "sm", color: "muted" }}>{() => $note}</p>
  </div>
}
