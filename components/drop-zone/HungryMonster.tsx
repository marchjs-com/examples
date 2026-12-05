// HungryMonster: the smallest fun DropZone — a hungry monster that eats whatever you bring it. Drop files on it, pick
// them with "Yemek seç", or click it and paste (Ctrl / ⌘ + V) a screenshot or a few words: it chews and grows.
//
// What it shows:
// - onFiles gets the files that passed `accept` and `maxSize`; onText gets plain text dropped or pasted on it. Without
//   onText the zone leaves text alone, so give it only when text means something to you.
// - labels: every text of the zone is ours (title, hint, browse, the "taken" sentence). icon={false} removes the
//   upload arrow because the monster below is our own picture.
// - children: our own content inside the zone, under its texts (here the monster and its meal counter).
// - The zone lifts its icon while something is over it, pops when it lands and shakes on a refusal; with
//   reduced motion it stays still (motion={false} would do the same).
// When to use it: any playful "bring me something" moment: a mood board, a meme maker, a file-to-emoji toy.
import { DropZone } from "march/files"
import { Button } from "march/ui"

// What the monster says after each meal, picked by how much it has eaten.
const MOODS = ["😐", "🙂", "😋", "😄", "🤩", "🥴"]

export function HungryMonster() {
  // How many bites (files or texts) and how many bytes it has eaten so far.
  let $bites = 0
  let $bytes = 0
  let $last = "Henüz bir şey yemedi"
  const $mood = MOODS[Math.min($bites, MOODS.length - 1)]
  return <div sx={{ flex: "col", gap: 3 }}>
    {/* The DropZone is the monster's mouth. A plain text paste counts as a snack (onText). */}
    <DropZone icon={false}
      labels={{ title: "Canavarı besle", hint: "Bir dosya bırak ya da tıklayıp bir şey yapıştır", browse: "Yemek seç",
        over: "Ağzını açtı…", taken: (n: number) => `${n} lokma yedi`, text: "Bir kelime atıştırdı" }}
      onFiles={(files: File[]) => {
        $bites = $bites + files.length
        $bytes = $bytes + files.reduce((sum, f) => sum + f.size, 0)
        $last = `Son yemek: ${files.map((f) => f.name).join(", ")}`
      }}
      onText={(text: string) => { $bites = $bites + 1; $bytes = $bytes + text.length; $last = `Son yemek: “${text.slice(0, 30)}”` }}>
      {/* Our own picture inside the zone: the monster grows a little with each bite (capped so it stays in view). */}
      <div sx={{ flex: "col", gap: 1 }} style={{ alignItems: "center" }}>
        <span role="img" aria-label="Canavar" style={{ fontSize: `${Math.min(2.5 + $bites * 0.3, 5)}rem`, lineHeight: "1.1" }}>👾</span>
        <span sx={{ text: "sm", color: "muted" }}>{() => `${$mood} ${$bites} lokma · ${$bytes} bayt`}</span>
      </div>
    </DropZone>
    <div sx={{ flex: "row", gap: 2 }} style={{ alignItems: "center" }}>
      {/* aria-live: the last meal is read out, so the game also works without seeing the monster. */}
      <span sx={{ text: "sm", color: "muted" }} aria-live="polite">{() => $last}</span>
      <Button size="sm" variant="ghost" on:click={() => { $bites = 0; $bytes = 0; $last = "Diyete başladı" }}>Diyete sok</Button>
    </div>
  </div>
}
