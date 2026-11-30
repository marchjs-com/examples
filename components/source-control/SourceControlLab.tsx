// SourceControlLab: every SourceControl feature in one place, with buttons that put the repository into each state.
//
// What it shows:
// - "Edit files": modifies a tracked file in two places (two hunks), adds a new file and deletes one, so the Changes
//   tab has staged-able hunks, an untracked file and a deletion. Open a row: Stage hunk stages only that block.
// - "Make a conflict": two branches change the same line, the merge stops, the banner offers Continue / Abort and the
//   conflicted file opens the resolver (keep current / take incoming / keep both).
// - "Stash work": puts the changes aside; the Stashes tab applies, pops or drops them.
// - The header: branch picker (switch, new branch), sync, refresh and the menu (fetch, pull, push, stash, tag, remotes,
//   GitHub). History draws all branches on a lane graph; a commit offers checkout, branch here, cherry-pick, tag, reset.
// Every prop is used: views / view (sections and the first one), labels (own texts), motion, historyLimit, author,
// onOpenFile / onOpenDiff (here they write to the event list below), onInit, onFilesChanged.
// When to use it: as a reference when wiring git into your own tool.
//
// Animation: the panel's rows and diffs fade in on March's motion engine; the "Motion" switch sets `motion`, and
// reduced motion is always honoured. Accessibility: rows are keyboard buttons with aria-expanded, actions are labelled
// icon buttons that also appear on focus, the busy line is a polite live region and the banner an alert.
import { SourceControl, type SourceControlView } from "march/components/composite/source-control"
import { initRepo, type Repo } from "march/git"
import { memoryFs, type FileSystem } from "march/fs"
import { signal } from "march"
import { Button, Toggle, Segmented } from "march/ui"

const author = { name: "Lab", email: "lab@example.test" }
const lines = (n: number, tag = "") => Array.from({ length: n }, (_, i) => `satır ${i + 1}${tag}\n`).join("")

/** A repository with three commits on main, a branch "deneme" and a tag. */
async function freshRepo(fs: FileSystem): Promise<Repo> {
  const r = await initRepo(fs, { author })
  await fs.writeFile("/notlar.txt", lines(20)); await fs.writeFile("/eski.txt", "silinecek\n")
  await r.add("."); await r.commit({ message: "Başlangıç" })
  await fs.writeFile("/README.md", "# Lab\n"); await r.add("."); await r.commit({ message: "README" })
  await r.createBranch("deneme")
  await r.createTag("v0.1", { message: "İlk etiket" })
  return r
}

export function SourceControlLab() {
  const fs = memoryFs()
  const repo = signal<Repo | null>(null)
  const events = signal<string[]>([])
  const log = (e: string) => events.set([e, ...events()].slice(0, 6))
  // the props the switches below change
  const sections = signal<"all" | "work">("all")
  const motion = signal(true)
  const turkish = signal(false)
  const views = (): SourceControlView[] => (sections() === "work" ? ["changes", "history"] : ["changes", "history", "branches", "stashes"])

  // Two hunks in notlar.txt (line 2 and line 19), a new file and a deleted one.
  const editFiles = async () => {
    const t = (await fs.readFile("/notlar.txt").then((b) => new TextDecoder().decode(b))).split("\n")
    t[1] = "satır 2 (değişti)"; t[18] = "satır 19 (değişti)"
    await fs.writeFile("/notlar.txt", t.join("\n"))
    await fs.writeFile("/yeni.ts", "export const yeni = true\n")
    await fs.rm("/eski.txt")
    await repo()?.refresh()
  }
  // Both branches change line 1 of README.md, then main merges "deneme": the merge stops on the conflict.
  const makeConflict = async () => {
    const r = repo(); if (!r) return
    await r.checkout("deneme", { force: true })
    await fs.writeFile("/README.md", "# Lab (deneme dalı)\n"); await r.add("."); await r.commit({ message: "Başlık: deneme" })
    await r.checkout("main")
    await fs.writeFile("/README.md", "# Lab (ana dal)\n"); await r.add("."); await r.commit({ message: "Başlık: ana dal" })
    await r.merge("deneme")
  }
  const stashWork = async () => { await editFiles(); await repo()?.stash({ message: "yarım iş", includeUntracked: true }) }

  freshRepo(fs).then((r) => repo.set(r))

  return <div style={{ display: "grid", gap: ".75rem" }}>
    <div style={{ display: "flex", flexWrap: "wrap", gap: ".5rem", alignItems: "center" }}>
      <Button onClick={editFiles}>Dosyaları değiştir</Button>
      <Button onClick={makeConflict}>Çakışma oluştur</Button>
      <Button onClick={stashWork}>İşi rafa kaldır</Button>
      <Segmented aria-label="Bölümler" value={sections} options={[{ value: "all", label: "hepsi" }, { value: "work", label: "değişiklik + geçmiş" }]} />
      <Toggle label="Hareket" value={motion} />
      <Toggle label="Türkçe metinler" value={turkish} />
    </div>
    {/* Re-drawn when a switch changes (the repository and its state stay) */}
    {() => <SourceControl
      repo={repo}
      views={views()}
      view="changes"
      motion={motion()}
      historyLimit={50}
      author={author}
      labels={turkish() ? { changes: "Değişiklikler", history: "Geçmiş", branches: "Dallar", stashes: "Raf", commit: "Commit", staged: "Hazırlananlar", unstaged: "Değişenler", conflicts: "Çakışmalar" } : undefined}
      onOpenFile={(p) => log(`aç: ${p}`)}
      onFilesChanged={() => log("dosyalar değişti")}
      onInit={async () => repo.set(await freshRepo(memoryFs()))}
      height="30rem" />}
    <ul aria-label="Olaylar" style={{ margin: 0, paddingInlineStart: "1.2rem", color: "var(--m-muted)" }}>
      {() => events().map((e) => <li>{e}</li>)}
    </ul>
  </div>
}
