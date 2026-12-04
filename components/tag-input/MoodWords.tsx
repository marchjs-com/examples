// MoodWords: a creative, simple TagInput. Three words that describe today, and a sentence that writes itself.
//
// What it shows and why: `max={3}` turns the control into a tiny game with a limit (when full, it stops accepting
// words), `color="auto"` gives every word its own stable color, and `motion` picks how tags come and go. The list of
// words is ordinary data, so the sentence below is just a string built from it.
import { Field } from "march/ui"
import { TagInput } from "march/entry"

// Suggestions: a plain list of strings is enough; each suggestion becomes the tag with the same text.
const moods = ["neşeli", "meraklı", "sakin", "yorgun", "heyecanlı", "odaklı", "umutlu", "tembel", "cesur"]

export function MoodWords() {
  // The chosen words (starting with one).
  let $words = ["meraklı"]
  return <div sx={{ flex: "col", gap: 3 }}>
    {/* The field:
        - bind:value: two-way link to the list of words.
        - suggestions: the mood list opens while typing.
        - max={3}: at most three tags.
        - color="auto": a stable color per tag, picked from the theme's category colors.
        - motion: { enter, exit }: a new tag flips in and a removed one fades out.
        - placeholder: the hint in the empty field. */}
    <Field label="Bugün nasılsın? (üç kelime)">
      <TagInput bind:value={$words} suggestions={moods} max={3} color="auto" motion={{ enter: "flip", exit: "fade" }} placeholder="Bir kelime yaz" />
    </Field>
    {/* The sentence built from the words. */}
    <span sx={{ text: ["2xl", "bold"], color: "brand-purple" }}>{$words.length ? `Bugün ${$words.join(", ")} bir gün.` : "Bugün…"}</span>
  </div>
}
