// CoinFlipTour: a creative, simple CodeWalkthrough. A three-step tour of a tiny "yazı tura" (heads or tails) app.
//
// What it shows and why: a walkthrough keeps the code in view while short notes explain it piece by piece. Each step
// names the lines it is about (`lines`); those light up and the rest dims. layout="stacked" puts the code on top and
// the notes below it, which fits a narrow card. The head says "Adım 1 / 3" and its arrows move between the steps;
// a click or Tab on a note makes it the active step too.
import { CodeWalkthrough } from "march/text"

// The code being explained: a real, small March component.
const CODE = `import { Button } from "march/ui"

export function CoinFlip() {
  let $side = "?"
  const flip = () => $side = Math.random() < 0.5 ? "Yazı" : "Tura"
  return <div>
    <p>{$side}</p>
    <Button on:click={flip}>At!</Button>
  </div>
}`

export function CoinFlipTour() {
  return <div sx={{ p: 3 }}>
    {/* - code / lang: the source as a string and its language, for the colours.
        - steps: { lines, title, body }; `lines` takes "3-5, 9", a number or a list.
        - layout="stacked": the code above the notes (the default "split" puts them side by side). */}
    <CodeWalkthrough code={CODE} lang="tsx" layout="stacked" steps={[
      { lines: "4", title: "Bir sinyal", body: "$side bir sinyaldir: değeri değişince onu okuyan metin kendiliğinden yenilenir." },
      { lines: "5", title: "Yazı mı tura mı?", body: "flip yarı yarıya şansla iki sonuçtan birini seçip sinyale yazar." },
      { lines: "7-8", title: "Görünüm", body: "Düğmeye basınca flip çalışır, paragraf yeni sonucu gösterir." },
    ]} />
  </div>
}
