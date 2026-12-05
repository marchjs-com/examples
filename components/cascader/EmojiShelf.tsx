// EmojiShelf: the smallest useful Cascader — find an emoji by walking a little shelf: mood → kind → the emoji itself.
//
// What it shows:
// - `options` is a tree of `{ value, label, icon, children }`. Each level opens as a new column next to the last one:
//   hover a row (or focus it, or press →) and its children appear; ← goes back.
// - A click or Enter on a leaf picks it: `bind:value` gets the whole key path (["happy", "faces", "grin"]) and the
//   field shows the labels joined.
// - `search={false}` here: three short levels are quicker to walk than to type; the panel opens straight on the
//   columns with the focus on the current emoji.
// When to use it: any choice that is naturally a path (place, category, folder) with a handful of options per level.
import { Cascader } from "march/entry"

const SHELF = [
  { value: "happy", label: "Neşeli", icon: "😄", children: [
    { value: "faces", label: "Yüzler", children: [{ value: "grin", label: "Sırıtan", icon: "😁" }, { value: "joy", label: "Gözyaşlı kahkaha", icon: "😂" }] },
    { value: "party", label: "Kutlama", children: [{ value: "tada", label: "Konfeti", icon: "🎉" }, { value: "cake", label: "Pasta", icon: "🎂" }] },
  ] },
  { value: "calm", label: "Sakin", icon: "😌", children: [
    { value: "nature", label: "Doğa", children: [{ value: "leaf", label: "Yaprak", icon: "🍃" }, { value: "wave", label: "Dalga", icon: "🌊" }] },
  ] },
]

export function EmojiShelf() {
  // The value: the key path of the picked emoji.
  let $pick: string[] = ["happy", "party", "tada"]
  // the emoji of the last key on the path, to show it big
  const emoji = () => {
    let list = SHELF as { value: string; icon?: string; children?: unknown[] }[], icon = ""
    for (const v of $pick) { const n = list.find((x) => x.value === v); if (!n) break; icon = n.icon ?? icon; list = (n.children ?? []) as typeof list }
    return icon
  }
  return <div sx={{ flex: "row", gap: 3 }} style={{ alignItems: "center", maxWidth: "26rem" }}>
    {/* separator joins the labels in the field; labels.placeholder is the text while nothing is picked */}
    <Cascader options={SHELF} bind:value={$pick} search={false} separator=" › " labels={{ placeholder: "Bir emoji seçin" }} aria-label="Emoji" />
    <span sx={{ text: "3xl" }} aria-hidden="true">{emoji}</span>
  </div>
}
