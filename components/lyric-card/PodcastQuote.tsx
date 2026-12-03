import { Chip, Card } from "march/ui"
import { LyricCard } from "march/player"
import type { Cue } from "march/captions"

// PodcastQuote: a quote card from a podcast episode. The listener picks sentences from the transcript (each one is a
// chip), and the card next to it shows exactly those sentences in the tall "story" size, ready to share.
// Use this pattern when the card's content is a selection the user makes in another list: from and to are functions,
// so the card re-cuts itself whenever the selection changes.
// The transcript text is Turkish UI content and stays as it is.
const CUES: Cue[] = [
  { start: 0, end: 6, text: "Bugün sabah yürüyüşlerinin insana ne kattığını konuşuyoruz." },
  { start: 6, end: 12, text: "İlk adım hep en zoru; sonra yol seni taşıyor." },
  { start: 12, end: 18, text: "Telefonu evde bırakınca şehir yeniden duyulur oluyor." },
  { start: 18, end: 24, text: "Kuş sesi, fırının kokusu, bir selam: hepsi bir tür müzik." },
]

export function PodcastQuote() {
  // The selected time range, in seconds. It starts on the second sentence.
  let $from = 6
  let $to = 12
  // Clicking a chip: outside the current range it widens the range to include that sentence; inside the range it
  // narrows the selection down to just that sentence.
  const pick = (c: Cue) => {
    if (c.start < $from || c.start >= $to) { $from = Math.min($from, c.start); $to = Math.max($to, c.end) }
    else { $from = c.start; $to = c.end }
  }
  return <div sx={{ flex: ["row", "wrap"], gap: 4 }}>
    <Card title="Döküm">
      <div sx={{ flex: "col", gap: 1 }}>
        {/* One chip per sentence. selected is a function, so a chip lights up while its cue lies inside the range. */}
        {CUES.map((c) => <Chip selected={() => c.start >= $from && c.end <= $to} on:click={() => pick(c)}>{c.text}</Chip>)}
      </div>
    </Card>
    {/* The card: track + from + to cut the chosen range out of the cues (from and to are functions, so the card
        follows the selection). layout="story" is the tall phone format; title and artist are the credit line, cover
        gives the background and the palette, brand is the small signature, width fixes the card size. */}
    <LyricCard track={CUES} from={() => $from} to={() => $to} layout="story" title="Sabah Yürüyüşü · Bölüm 12" artist="Şehir Notları"
      cover="/media/cover-2.jpg" brand="sehirnotlari.test" width="15rem" />
  </div>
}
