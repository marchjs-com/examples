// PenPalLetters: a creative, simple TranslatedText. Postcards from pen pals around the world, each one shown in
// Turkish with a "show original" switch.
//
// What it shows and why: when the translation is already known (written by a person, stored with the post), give it
// as `text`: nothing is fetched and the card is ready at once. `from` and `to` name the two languages, so each
// version carries its own `lang` (a screen reader pronounces the Arabic as Arabic) and its direction: the Arabic
// original is set right-to-left by itself. The line under the text says where the text came from (for the Arabic
// card: "Arapça dilinden çevrildi") and holds the switch, a real button.
import { Card } from "march/ui"
import { TranslatedText } from "march/text"

// Each pen pal: a flag, a name, the original text in its language and a Turkish translation.
const LETTERS = [
  { who: "🇪🇸 Lucía, Sevilla", from: "es", original: "¡Hoy vi flamencos en el río! Te mando un abrazo enorme.", text: "Bugün nehirde flamingolar gördüm! Sana kocaman sarılıyorum." },
  { who: "🇯🇵 Haruto, Kyoto", from: "ja", original: "桜が咲き始めました。次は一緒に見ましょう。", text: "Kiraz çiçekleri açmaya başladı. Bir dahakine birlikte izleyelim." },
  { who: "🇲🇦 Yasmin, Fes", from: "ar", original: "أرسلت لك بطاقة عليها جمل صغير. هل وصلت؟", text: "Sana üstünde küçük bir deve olan bir kart gönderdim. Ulaştı mı?" },
]

export function PenPalLetters() {
  return <div sx={{ flex: "col", gap: 3, p: 3 }}>
    {LETTERS.map((l) => <Card title={l.who}>
      {/* original / text: the two versions. from / to: their languages ("tr" here; by default the app's locale).
          The switch flips between them with a short crossfade (none with reduced motion). */}
      <TranslatedText original={l.original} text={l.text} from={l.from} to="tr" />
    </Card>)}
  </div>
}
