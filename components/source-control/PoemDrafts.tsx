// PoemDrafts: the creative-minimal SourceControl example.
//
// What it shows: a poem you write in a box; every "Save draft" is a git commit. The panel beside it is a real git
// repository living in memory: its History tab draws each draft on a commit graph, and clicking a draft shows what
// changed in it. Write, save, rewrite a line, save again, and travel through the drafts.
// When to use this pattern: any app that wants "versions" of a document for free. march/git keeps them in git's own
// format, so the same history could later be pushed to GitHub or opened by desktop git.
//
// The pieces:
// - march/fs `memoryFs()` is the file system (swap it for `idbFs("poems")` to keep the drafts after a reload).
// - march/git `initRepo(fs, { author })` makes the repository; `fs.writeFile` + `repo.add` + `repo.commit` save a draft.
// - SourceControl only needs the repository; `views` keeps the two sections this example needs.
//
// Animation: rows and diffs fade in on March's motion engine; `motion={false}` turns that off and the visitor's
// reduced-motion preference is always honoured.
// Accessibility: the textarea has a visible label, every row of the panel is a keyboard button (Enter / Space opens it)
// and the panel's busy line is a polite live region.
import { SourceControl } from "march/components/composite/source-control"
import { initRepo, type Repo } from "march/git"
import { memoryFs } from "march/fs"
import { signal } from "march"
import { Button, Field, Textarea } from "march/ui"

const FIRST = "Sabah erken, şehir uyurken\nbir fincan kahve, bir sokak lambası\n"

export function PoemDrafts() {
  // One file system and one repository for the whole example. The repository is a signal: SourceControl shows its
  // "no repository" state until it is ready, then the panel appears.
  const fs = memoryFs()
  const repo = signal<Repo | null>(null)
  const text = signal(FIRST)
  const saving = signal(false)

  // Save the poem as a commit. The message counts the drafts so the history reads like a diary.
  const save = async () => {
    const r = repo(); if (!r) return
    saving.set(true)
    await fs.writeFile("/poem.txt", text())
    await r.add("poem.txt")
    const n = (await r.log()).length + 1
    // commit throws a GitError with code "nothing" when the text did not change: that is fine, nothing to save
    await r.commit({ message: `Taslak ${n}` }).catch(() => {})
    saving.set(false)
  }

  // Make the repository with the first draft already in it.
  initRepo(fs, { author: { name: "Şair", email: "sair@example.test" } }).then(async (r) => {
    repo.set(r)
    await save()
  })

  return <div style={{ display: "grid", gridTemplateColumns: "minmax(0, 1fr) minmax(0, 1fr)", gap: "1rem", blockSize: "24rem" }}>
    <div style={{ display: "grid", gap: ".5rem", alignContent: "start" }}>
      {/* Field gives the textarea its visible label; value is the signal itself, so typing writes into it */}
      <Field label="Şiir"><Textarea value={text} rows={8} /></Field>
      <Button variant="primary" loading={saving} onClick={save}>Taslağı kaydet</Button>
    </div>
    {/* History first: the graph of drafts is the point of this example */}
    <SourceControl repo={repo} views={["history", "changes"]} view="history" />
  </div>
}
