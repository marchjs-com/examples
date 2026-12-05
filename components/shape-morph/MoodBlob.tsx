// MoodBlob: the smallest fun ShapeMorph — pick how you feel and a colour field flows into that mood's shape: calm is a
// circle, playful a flower, proud a star, sleepy a soft blob.
//
// What it shows:
// - `shape` is controlled: change it and the outline morphs into the new one (a spring on the motion engine; pressing
//   again half-way goes on from the outline on screen).
// - Without children ShapeMorph is a colour field; `color` picks a theme colour token for it.
// - `size` sets the box (px or a CSS length); `label` names it, so it is an image a screen reader can announce.
// - Under reduced motion the shape changes at once.
// When to use it: a playful, decorative reaction to a choice (a mood check-in, a quiz answer, a level-up).
import { ShapeMorph, type ShapeName } from "march/animation"
import { Segmented } from "march/ui"

// Each mood's shape and words. ShapeName keeps the names checked: a typo is a type error.
const MOODS: { value: string; label: string; shape: ShapeName }[] = [
  { value: "calm", label: "Sakin", shape: "circle" },
  { value: "playful", label: "Neşeli", shape: "flower" },
  { value: "proud", label: "Gururlu", shape: "star" },
  { value: "sleepy", label: "Uykulu", shape: "blob" },
]

export function MoodBlob() {
  let $mood = "calm"
  const mood = () => MOODS.find((m) => m.value === $mood) ?? MOODS[0]!
  return <div sx={{ flex: "col", gap: 3 }} style={{ alignItems: "center" }}>
    <ShapeMorph shape={() => mood().shape} color="brand-pink" size={140} label={() => `Ruh hâlim: ${mood().label}`} />
    <Segmented aria-label="Bugün nasılsın?" bind:value={$mood} options={MOODS.map((m) => ({ value: m.value, label: m.label }))} />
  </div>
}
