// PoemDraft: the creative-but-minimal DiffViewer example.
//
// What it shows: two drafts of a short poem, compared word by word in one column. Rewrite a line in the text box and
// the comparison follows as you type: changed words are marked, unchanged stanzas fold away.
// When to use this pattern: "what did I change?" for any text people edit: a draft, a description, a message.
// DiffViewer only needs `before` and `after`.
//
// How it works: the diff is march/diff's (the same engine march/git uses). granularity="word" marks changed words
// inside a changed line; a line rewritten completely is shown as removed + added instead.
//
// Animation: when `after` changes, kept rows glide to their new place and new rows open, on the motion engine.
// Accessibility: every line is read with "added line 3:" / "removed line 3:" in front of it.
import { DiffViewer } from "march/office"
import { Textarea } from "march/ui"

const FIRST = `Sabah vapuru kalktı
martılar peşinde
simit kokusu güvertede
gün yeni başladı

Akşam vapuru döndü
ışıklar suda
çay bardakları elde
gün yavaş bitti
`

export function PoemDraft() {
  // The second draft starts with two small edits; type in the box below to change it.
  let $draft = FIRST.replace("martılar peşinde", "martılar hep peşinde").replace("gün yavaş bitti", "gün sessizce bitti")
  return <div sx={{ flex: "col", gap: 3 }}>
    {/* view="inline": one column reads like a page; toolbar={false} keeps it quiet. */}
    <DiffViewer before={FIRST} after={$draft} view="inline" granularity="word" toolbar={false} context={1} />
    <Textarea bind:value={$draft} rows={6} aria-label="İkinci taslak" />
  </div>
}
