// ElementLesson: a chemistry lesson page. The teacher picks today's topic (alkali metals, halogens, noble gases); the
// table marks that group, the students tap an element and its card opens beside the table with the facts.
//
// What it shows:
// - `highlight` as a test function: (el) => el.group === 17 marks a whole group without listing numbers. We wrap it in
//   a getter (() => test) so the group follows the topic switch; a test with its `el` parameter is never mistaken for
//   a getter.
// - `bind:selected` (the atomic number of the open card) and `onSelect(el)`: our page knows which element the student
//   looks at and writes a short note about it under the table.
// - `colorBy="state"`: cells coloured by solid / liquid / gas at room temperature, which is today's other question.
//   (The category chips only belong to colorBy="category", so they step aside by themselves.)
// - `labels`: the card's facts in our wording ("Atom no.", "Grup"…).
// - Keyboard: the arrow keys move across the grid by position (up from Li is H), Home / End jump to the row's ends,
//   Enter or Space opens the card; the close button is named by labels.close.
// When to use it: lessons, worksheets, a lab's safety page, a museum kiosk.
import { PeriodicTable, type ChemicalElement } from "march/calc"
import { Card, Segmented } from "march/ui"

type Topic = "1" | "17" | "18"
const TOPICS: { value: Topic; label: string; note: string }[] = [
  { value: "1", label: "Alkali metaller", note: "Suyla hızla tepkimeye girerler; yağ içinde saklanırlar." },
  { value: "17", label: "Halojenler", note: "Bir elektron alıp tuz oluşturmaya can atarlar." },
  { value: "18", label: "Soy gazlar", note: "Dış kabukları dolu; neredeyse hiç tepkimeye girmezler." },
]

export function ElementLesson() {
  let $topic: Topic = "18"
  let $selected: number | null = null
  let $picked = ""
  const topic = () => TOPICS.find((x) => x.value === $topic)
  return <Card title="Kimya · 9. sınıf" subtitle={() => `Bugünün konusu: ${topic()?.label ?? ""}`}>
    <div sx={{ flex: "col", gap: 3 }}>
      <Segmented size="sm" aria-label="Konu" bind:value={$topic} options={TOPICS.map(({ value, label }) => ({ value, label }))} />
      <p sx={{ text: "sm", color: "muted" }}>{() => topic()?.note ?? ""}</p>
      <PeriodicTable colorBy="state" bind:selected={$selected}
        highlight={() => { const g = Number($topic); return (el: ChemicalElement) => el.group === g }}
        onSelect={(el: ChemicalElement) => { $picked = `${el.symbol}: ${el.period}. periyot, ${el.group ?? "—"}. grup` }}
        labels={{ label: "Periyodik tablo", search: "Element ara", close: "Kartı kapat", number: "Atom no.", mass: "Atom kütlesi",
          category: "Tür", group: "Grup", period: "Periyot", block: "Blok", state: "20 °C'deki hali" }} />
      <p sx={{ text: "sm" }} role="status">{() => ($selected == null ? "Bir elemente dokun; kartı tablonun yanında açılır." : `Not defterine: ${$picked}`)}</p>
    </div>
  </Card>
}
