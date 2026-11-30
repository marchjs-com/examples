// Sample activity for the live feeds: a generator that makes a new line on every call ("Elif joined an evening run").
//
// LiveFeed calls `next()` whenever it wants a new item, so activitySource() returns exactly such a function. The
// lines combine a person, an activity and a district by stepping through the lists below with different strides, so
// they vary without randomness (the same order every time, which keeps tests and screenshots stable).
// In a real site, replace this with your data: either keep `next` and return the next item from a queue your socket
// fills, or pass LiveFeed `items` (a reactive list, newest first) instead of `next`.
import type { FeedItem } from "march/landing";

const PEOPLE = ["Elif", "Mert", "Zeynep", "Can", "Deniz", "Ece", "Arda", "Selin", "Bora", "Leyla", "Kerem", "Defne"]
const CITIES = ["Kadıköy", "Beşiktaş", "Çankaya", "Karşıyaka", "Nilüfer", "Muratpaşa", "Ortahisar", "Tepebaşı"]
// [what happened, a detail]
const ACTS: [string, string][] = [
  ["akşam koşusuna katıldı", "5 km, tempo serbest"],
  ["tanışma yemeğinde yerini ayırdı", "6 kişilik masa"],
  ["bir kitap kulübü kurdu", "ilk buluşma pazar"],
  ["seramik atölyesine bilet aldı", "2 yer kaldı"],
  ["masa oyunu gecesine katıldı", "yeni başlayanlar hoş geldi"],
  ["bir hikâye paylaştı", "sahil yürüyüşünden"],
  ["fotoğraf yürüyüşü başlattı", "cumartesi 10:00"],
  ["dil kafesine katıldı", "İspanyolca masası"],
]
// The avatar colour of each line, cycling through the four brand colours of the theme.
const COLORS = ["brand-orange", "brand-blue", "brand-green", "brand-purple"] as const

/**
 * A source of sample activity: every call of the returned function gives a new FeedItem.
 * - id must be unique per item (the feed uses it to animate the right card).
 * - avatar: here the first letter of the name; title: the line; body: the second line; meta: the time label.
 * `from` starts the sequence elsewhere, so two feeds can show different lines.
 */
export function activitySource(from = 0): () => FeedItem {
  let i = from
  return () => {
    const k = i++, who = PEOPLE[(k * 5) % PEOPLE.length]!, [what, body] = ACTS[(k * 3) % ACTS.length]!, where = CITIES[(k * 7) % CITIES.length]!
    return { id: `a${k}`, avatar: who[0], title: `${who} ${what}`, body: `${where} · ${body}`, meta: "şimdi", color: COLORS[k % COLORS.length] }
  }
}
