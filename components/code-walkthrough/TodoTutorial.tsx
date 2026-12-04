// TodoTutorial: a real-life CodeWalkthrough. A documentation page that teaches a to-do list component in five steps,
// with a progress line above it that follows the tour.
//
// What it shows and why: tutorials explain code best when the code stays put and the explanation moves. On a wide
// screen layout="auto" shows the code sticky beside the notes; as you scroll, the note that reaches the middle of the
// screen becomes the active step (scroll sync) and the code scrolls to its lines. On a narrow screen the code sits on
// top. `bind:step` shares the active step with the page, so the progress line above knows where the reader is.
// Accessibility: the notes are an ordered list, the active one has aria-current="step", and a polite live region
// announces "Adım 2 / 5: …" when the step changes.
import { Progress } from "march/ui"
import { CodeWalkthrough } from "march/text"

// The code being explained.
const CODE = `import { Button, TextInput } from "march/ui"
import { For } from "march"

export function Todos() {
  let $items = ["Süt al"]
  let $draft = ""
  const add = () => {
    if (!$draft.trim()) return
    $items = [...$items, $draft.trim()]
    $draft = ""
  }
  return <div>
    <TextInput bind:value={$draft} aria-label="Yeni iş" />
    <Button on:click={add}>Ekle</Button>
    <ul>
      <For each={$items}>{(item) => <li>{item}</li>}</For>
    </ul>
  </div>
}`

// The steps: `body` can be text or nodes (paragraphs, inline code…).
const STEPS = [
  { lines: "1-2", title: "İçe aktarma", body: "Bileşenler march/ui'den, liste döngüsü For ise march'tan gelir." },
  { lines: "5-6", title: "Durum", body: <p><code>$items</code> ve <code>$draft</code> iki sinyaldir; değişince yalnız onları okuyan yerler yenilenir.</p> },
  { lines: "7-11", title: "Ekleme", body: "Boş metin eklenmez; yeni dizi atanınca liste kendini günceller ve kutu temizlenir." },
  { lines: "13-14", title: "Girdi", body: "bind:value kutuyu $draft ile iki yönlü bağlar; düğme add'i çağırır." },
  { lines: "15-17", title: "Liste", body: "For, $items'taki her iş için bir satır çizer; yalnız değişen satırlar yenilenir." },
]

export function TodoTutorial() {
  // The active step, shared with the walkthrough through bind:step.
  let $step = 0
  return <div sx={{ flex: "col", gap: 3, p: 3 }}>
    <h2>Beş adımda yapılacaklar listesi</h2>
    <Progress value={() => $step + 1} max={STEPS.length} label="Öğretici ilerlemesi" />
    {/* - layout="auto": side by side from `splitFrom` px wide (default 860), stacked below that.
        - bind:step: the active step, written back when the reader scrolls, clicks a note or uses the arrows.
        - scrollSync is on by default: the note in the middle of the screen becomes active.
        - The CSS custom property --m-walk-top keeps the sticky code below a fixed top bar (here 1 rem). */}
    <div style={{ "--m-walk-top": "1rem" }}>
      <CodeWalkthrough code={CODE} lang="tsx" layout="auto" steps={STEPS} bind:step={$step} />
    </div>
  </div>
}
