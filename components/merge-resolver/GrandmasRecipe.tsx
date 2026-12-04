// GrandmasRecipe: the creative-but-minimal MergeResolver example.
//
// What it shows: two grandchildren each "improved" grandma's lentil soup recipe. One change merged by itself (the
// cooking time), two collide (the spice and the serving). Pick a side, take both, or write your own line; the
// family's final recipe is written under the resolver.
// When to use this pattern: any text two people edited from the same starting point (notes, a document, a config).
// MergeResolver needs `base`, `ours` and `theirs`; bind:value gives you the merged text.
//
// How it works: march/diff's three-way merge (diff3) compares both versions with the base; a part only one side
// changed is taken as it is, a part both changed differently is a conflict card.
//
// Animation: a decided card settles and its resolved lines open; the next open conflict comes into view and pulses.
// Keyboard: n / p walk the conflicts, o / t / b take ours / theirs / both.
import { MergeResolver } from "march/office"
import { CodeView } from "march/ui"

const BASE = `Mercimek çorbası
- 1 su bardağı kırmızı mercimek
- 1 soğan, 1 havuç
- Pul biber
- 1 kaşık salça
Pişirme: 30 dakika
Su: 6 su bardağı
Servis: limonla
`
const AYSE = `Mercimek çorbası
- 1 su bardağı kırmızı mercimek
- 1 soğan, 1 havuç
- Pul biber ve kimyon
- 1 kaşık salça
Pişirme: 25 dakika
Su: 6 su bardağı
Servis: limon ve sumakla
`
const CAN = `Mercimek çorbası
- 1 su bardağı kırmızı mercimek
- 1 soğan, 1 havuç
- Nane ve pul biber
- 1 kaşık salça
Pişirme: 30 dakika
Su: 6 su bardağı
Servis: kızarmış ekmekle
`

export function GrandmasRecipe() {
  let $recipe = ""
  return <div sx={{ flex: "col", gap: 3 }}>
    {/* labels name the two sides after the people; lang="md" colours the list marks. */}
    <MergeResolver base={BASE} ours={AYSE} theirs={CAN} bind:value={$recipe} lang="md"
      labels={{ ours: "Ayşe", theirs: "Can", useOurs: "Ayşe'ninki", useTheirs: "Can'ınki" }} />
    <CodeView code={$recipe} lang="md" label="Ailenin tarifi" />
  </div>
}
