// ProjectRepo: the real-life SourceControl example.
//
// What it shows: the git panel of a small web project, the way MarchIDE's `layout: project` uses it. The project is
// kept in this browser (IndexedDB), opens as a git repository when it has one, offers "Initialize" and "Clone"
// when it does not, and talks to GitHub: sign in with a token (kept encrypted in the vault), create a repository and
// push, open a pull request.
// When to use this pattern: an editor, a CMS or a design tool whose users keep their work in git.
//
// The pieces:
// - march/fs `idbFs(name)`: a project kept in IndexedDB. `localFs(await pickFolder())` would use a folder on the
//   user's computer instead; march/git writes a normal `.git` there that desktop git understands.
// - march/git `openRepo`, `initRepo`, `clone`: the repository. `GITHUB_PROXY` is the CORS proxy a page needs for
//   github.com's git endpoints (GitHub's REST API needs none).
// - march/vault `createVault()`: tokens are stored encrypted with the user's passphrase; the panel asks for a token
//   only when a remote says no, and never shows it again.
// - `onFilesChanged` tells the host to re-read its files after a checkout, pull, merge or stash; `onOpenFile` opens a
//   file in the host's editor (here: a toast).
//
// Animation and accessibility are the component's own: rows fade in on the motion engine (off with motion={false},
// reduced motion honoured), every action is a labelled button reachable by keyboard, Ctrl+Enter commits.
import { SourceControl } from "march/components/composite/source-control"
import { openRepo, initRepo, clone, GITHUB_PROXY, type Repo } from "march/git"
import { idbFs } from "march/fs"
import { createVault } from "march/vault"
import { signal } from "march"
import { toast } from "march/ui"

const author = { name: "Ayşe Yılmaz", email: "ayse@hadi.example" }

export function ProjectRepo() {
  // The project's files live in IndexedDB under this name; the repository is opened when there is one.
  const fs = idbFs("hadi-site")
  const repo = signal<Repo | null>(null)
  openRepo(fs, { author }).then((r) => repo.set(r)).catch(() => repo.set(null))

  // A starter project for "Initialize": a couple of files, then the first commit, so the panel is not empty.
  const init = async () => {
    await fs.writeFile("/index.html", "<!doctype html>\n<title>HADİ</title>\n<script type=\"module\" src=\"/src/app.tsx\"></script>\n")
    await fs.writeFile("/src/app.tsx", "export default () => <h1>HADİ etkinlikleri</h1>\n")
    await fs.writeFile("/.gitignore", "dist/\nnode_modules/\n")
    const r = await initRepo(fs, { author })
    await r.add(".")
    await r.commit({ message: "Proje başlatıldı" })
    repo.set(r)
  }

  return <SourceControl
    repo={repo}
    author={author}
    vault={createVault()}
    corsProxy={GITHUB_PROXY}
    onInit={init}
    // clone gets the options the panel built: auth from the vault, the proxy, progress for the busy line
    onClone={async (url, o) => repo.set(await clone(fs, url, { ...o, author }))}
    onOpenFile={(path) => toast(`${path} düzenleyicide açılır`)}
    onFilesChanged={() => toast("Dosyalar değişti: gezgin yenilenir", { kind: "info" })}
    height="32rem" />
}
