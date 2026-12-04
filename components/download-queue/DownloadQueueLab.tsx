// DownloadQueueLab: the full-featured DownloadQueue example; it uses every prop at least once.
//
// Props shown here: manager, group, sort (a signal kept in sync), sorter, header, quota, limit, persistButton,
// clearButton, empty, onOpen, onRemove, row, motion, labels and class.
// Use it as a reference when you need one specific option: find the prop below, copy the line.
// DownloadQueueLab.test.tsx (next to this file) checks this example; it runs in MarchIDE's Tests tab when you save.
//
// The files come from a pretend network (tones.ts), fast here (400 KB/s) so the test does not wait long. Each time
// the Lab is shown it removes what earlier runs saved (group "Lab kuyruğu"), so it always starts empty.
import { DownloadQueue } from "march/library"
import { Button } from "march/ui"
import { signal } from "march"
import { offline } from "march/managers/offline"
import { melody, addFile, slowNetwork } from "./tones.ts"

slowNetwork(400_000)
const GROUP = "Lab kuyruğu"
const A = melody([330, 392, 494], 2), B = melody([262, 330, 392, 523], 3)

export function DownloadQueueLab() {
  // Start empty: remove this group's files from earlier runs.
  for (const it of offline().items()) if (it.group === GROUP) void offline().remove(it.url)
  // Fresh URLs for this run (the pretend server serves them).
  const urlA = addFile(`media/lab-a-${Date.now()}.wav`, A), urlB = addFile(`media/lab-b-${Date.now()}.wav`, B)
  // sort as a signal: the queue's sort control writes it, and the Lab can read (or set) it.
  const sort = signal<"newest" | "oldest" | "name" | "size">("name")
  // What the callbacks reported.
  let $opened = "—"
  let $removed = 0
  const save = () => {
    offline().save(urlA, { title: "Bir", group: GROUP })
    offline().save(urlB, { title: "İki", group: GROUP })
  }
  return <div sx={{ flex: "col", gap: 2 }}>
    <Button class="lab-save" size="sm" variant="primary" on:click={save}>İndir</Button>
    {/* DownloadQueue:
          - manager: the OfflineManager it reads (the shared one here); group: only this group's files.
          - sort / sorter: the order of the saved files (a signal stays in sync with the control) and the control itself.
          - header: a node replaces the title and the count (false hides them).
          - quota / limit / persistButton: the quota bar, the bytes it counts against (here 5 MB) and the Make
            persistent button (hidden here).
          - clearButton: Remove all under the list; empty: your own empty state.
          - onOpen(item): a saved file's cover becomes a play button; onRemove(url): after a file was removed.
          - row: props for every TransferRow (here no state badge); motion={false}: no animation.
          - labels: every text; class: a class on the region. */}
    <DownloadQueue
      class="lab-queue"
      manager={offline()}
      group={GROUP}
      sort={sort}
      sorter
      header={<strong class="lab-head">Laboratuvar indirmeleri</strong>}
      quota
      limit={5_000_000}
      persistButton={false}
      clearButton
      empty={<p class="lab-empty">Henüz indirilen yok.</p>}
      onOpen={(item) => { $opened = item.title }}
      onRemove={() => { $removed++ }}
      row={{ badge: false }}
      motion={false}
      labels={{ title: "Laboratuvar", downloading: "Yolda", saved: "Cihazda", clear: "Hepsini sil", name: "Ad" }}
    />
    <p class="lab-log">{`açılan: ${$opened} · silinen: ${$removed} · sıra: ${sort()}`}</p>
  </div>
}
