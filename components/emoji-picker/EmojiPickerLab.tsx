// EmojiPickerLab: the full-featured EmojiPicker example; it uses every prop at least once.
//
// Props shown here: onPick (the emoji plus info about it), skinTone as a signal + onSkinToneChange, skinTones, recent
// and our own store recents, storageKey, categories (a chosen and ordered subset), categoryIcons, search +
// placeholder, columns, version, load (our own small dataset in the same format), preview, motion, autoFocus, labels
// and class; at the bottom a second picker with the built-in data.
// Use it as a reference when you need one specific option: find the prop below, copy the line.
// EmojiPickerLab.test.tsx (next to this file) checks this example; it runs in MarchIDE's Tests tab when you save.
import { signal } from "march"
import { Card } from "march/ui"
import { EmojiPicker } from "march/entry"
import { clock, smile, heart } from "march/icons"

// Our own tiny dataset, so the Lab is fast and predictable. The built-in dataset has 1,900+ emoji; `load` lets you
// bring yours in the same text format: a line starting with "#" starts a category, and every other line is tab
// separated fields: emoji, English name, English keywords, Turkish name, Turkish keywords, emoji version, and a
// skin tone flag (see tools/gen-emoji-data.mjs in March). The page language decides which names are shown first.
const LINES = [
  "#smileys",
  "😀\tgrinning face\thappy,smile\tsırıtan yüz\tmutlu,gülümseme\t1\t",
  "😍\tsmiling face with heart-eyes\tlove\tkalp gözlü gülen yüz\taşk\t0.6\t",
  "#people",
  "👍\tthumbs up\tlike,yes\tbaşparmak yukarı\tbeğen,evet\t0.6\t0",
  "👏\tclapping hands\tapplause\talkışlayan eller\talkış\t0.6\t0",
  "#food",
  "☕\thot beverage\tcoffee,tea\tsıcak içecek\tkahve,çay\t0.6\t",
  "🍕\tpizza\tcheese,slice\tpizza\tdilim\t0.6\t",
].join("\n")
// `load` returns a promise of { EMOJI_LINES }; the 150 ms delay imitates a dataset that arrives over the network.
const load = () => new Promise<{ EMOJI_LINES: string }>((done) => setTimeout(() => done({ EMOJI_LINES: LINES }), 150))

export function EmojiPickerLab() {
  // Signals we own and hand to the picker: the skin tone (0 = default yellow, 1 to 5 = light to dark) and the list of
  // recently used emoji (starting with a coffee). Because we own them, the page can read what the picker changes.
  const tone = signal(0)
  const recents = signal<string[]>(["☕"])
  // What the page shows: the last picked emoji, its info and the name of the skin tone.
  let $last = "—"
  let $info = ""
  let $toneName = "varsayılan"
  return <div sx={{ flex: "col", gap: 3 }}>
    {/* The main picker, prop group by prop group:
        - load / version: our small dataset, and the newest emoji version to show (older systems draw newer emoji as
          empty boxes).
        - class / autoFocus / columns: our class (used by the tests), the search field takes the focus when the picker
          appears, and 5 emoji per row (the arrow keys move by it).
        - onPick: gets the chosen emoji with the skin tone applied, and an info object (name, tone, base emoji).
        - skinTone / onSkinToneChange: the tone signal and a callback; skinTones shows the tone button and its row of hands.
        - recent / recents / storageKey: keep the 6 most recently used emoji, in our own signal, and do not save
          anything to the browser (false). Without our signal the picker remembers under the `storageKey` name.
        - categories / categoryIcons: only these categories, in this order; each category button shows an icon from
          march/icons or an emoji of our own (the plate for food).
        - search / placeholder / preview / motion: the search box with our placeholder, the big preview of the emoji under
          the pointer or the focus, and the picker's animations.
        - labels: every text it writes: names for the picker, the search, the category bar and tone button, the
          no-results line, and the category names ("groups"). */}
    <EmojiPicker load={load} class="lab-main" autoFocus columns={5} version={15}
      onPick={(e: string, i: { name: string; tone: number }) => { $last = e; $info = `${i.name} · ton ${i.tone}` }}
      skinTone={tone} onSkinToneChange={(t: number) => $toneName = ["varsayılan", "açık", "orta açık", "orta", "orta koyu", "koyu"][t] ?? String(t)}
      skinTones recent={6} recents={recents} storageKey={false}
      categories={["food", "smileys", "people"]} categoryIcons={{ recent: clock, smileys: smile, people: heart, food: "🍽️" }}
      search placeholder="Kahve, pizza, alkış…" preview motion
      labels={{ picker: "Lab emojisi", search: "Lab araması", categories: "Lab kategorileri", skinTone: "Cilt tonu", noResults: "Yok ki", groups: { food: "Mutfak", recent: "Az önce" } }} />
    {/* Visible output of what the callbacks and signals report. */}
    <span class="lab-state">Son: {$last} · {$info} · ton: {$toneName} · son kullanılanlar: {recents().join(" ")}</span>
    {/* A second picker on a dark background with the built-in data: 9 columns, recents saved under the name "lab.emoji",
        and motion={false} for no animation. */}
    <Card m:theme="night">
      <EmojiPicker class="lab-full" columns={9} storageKey="lab.emoji" motion={false} onPick={(e: string) => $last = e} />
    </Card>
  </div>
}
