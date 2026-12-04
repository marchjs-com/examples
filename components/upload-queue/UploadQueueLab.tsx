import { Button, Card, type TransferLike, type TransferState } from "march/ui"
import { UploadQueue } from "march/library"
import { signal } from "march"
import { animate } from "march/motion"

// UploadQueueLab: every UploadQueue prop in one place, the full-featured reference example.
// Props shown here: tasks (your own list), variant (list, compact, floating), placement, collapsed / bind:collapsed,
// onCollapsedChange, direction, title, summary (your own summary), actions, onClear, onRemove, row (your own row),
// thumbs, empty, rowMotion (your own function), doneMotion, motion, labels, rowLabels and class.
// Use it to look up a prop, to compare the variants side by side, and as the fixture UploadQueueLab.test.tsx checks.
// The queues below are driven by tasks made by hand, not by the upload manager, so every state can be set exactly.
const MB = 1024 * 1024
// A hand-driven task: the state and the progress are signals, and the buttons the queue draws change them. The shape
// is the same one TransferRow reads (see its docs), plus an `id` for the queue's list. `loaded`, `speed` and `eta` are
// worked out from the progress, so the rows show believable numbers. 4 MB is the size of every task.
function task(name: string, kind: string, state: TransferState, p: number): TransferLike & { id: string } {
  const st = signal<TransferState>(state), prog = signal(p)
  return {
    id: name, name, kind, state: st, progress: prog, loaded: () => prog() * 4 * MB, total: 4 * MB, speed: () => (st() === "uploading" || st() === "downloading" ? MB : 0), eta: () => (1 - prog()) * 4,
    pause: () => st.set("paused"), resume: () => st.set(kind === "file" ? "downloading" : "uploading"), cancel: () => st.set("canceled"), retry: () => st.set("uploading"),
  }
}

export function UploadQueueLab() {
  // The list shown in the main queue: one running, one paused, one finished. The "add task" button appends a queued one.
  let $tasks = [task("deniz.png", "image", "uploading", 0.5), task("klip.mp4", "video", "paused", 0.25), task("not.wav", "audio", "done", 1)]
  // $folded: whether the floating tray is folded (shared with the queue). $log: the last event.
  let $folded = false
  let $log = "—"
  // A separate list for the compact download queue (a map package, 75 percent done).
  const downloads = [task("harita.zip", "file", "downloading", 0.75)]
  // A row animation of your own: `animate(element, keyframes, options)` from the motion engine. A row coming in
  // ("in") slides from the left while fading in; a row leaving ("out") fades out while sliding to the right.
  const swing = (el: HTMLElement, dir: "in" | "out") => animate(el, dir === "in"
    ? { opacity: [0, 1], transform: ["translateX(-24px)", "none"] } : { opacity: [1, 0], transform: ["none", "translateX(24px)"] }, { duration: 240 })
  return <div sx={{ flex: "col", gap: 3 }}>
    {/* Controls outside the queues: add a task, fold or open the tray, and the log line. The class names are hooks
        for UploadQueueLab.test.tsx. */}
    <div sx={{ flex: ["row", "wrap"], gap: 2 }}>
      <Button class="lab-add" size="sm" on:click={() => { $tasks = [...$tasks, task(`yeni-${$tasks.length}.png`, "image", "queued", 0)] }}>Görev ekle</Button>
      <Button class="lab-fold" size="sm" variant="ghost" on:click={() => { $folded = !$folded }}>Tepsiyi katla / aç</Button>
      <span class="lab-log">{$log}</span>
    </div>

    {/* 1. lab-list: the full list look.
        - tasks: your own list (so the queue does not follow the upload manager). variant="list": the normal rows.
        - title: the heading. actions: which bulk buttons may show ("pause all", "resume all", "clear finished"; each
          shows only when it has something to do).
        - onClear: called with the finished tasks when "clear finished" is pressed (needed with `tasks`, or the button
          stays hidden): the Lab drops them from its list. onRemove: a finished row's remove button, same idea.
        - rowMotion: your own row animation (`swing` above). doneMotion="fade": the check fades in instead of popping.
          thumbs: thumbnails in the rows.
        - labels: your own texts for the summary line (count, status for screen readers) and the "pause all" button.
        - rowLabels: texts passed to every row (the names of two states). */}
    <UploadQueue class="lab-list" tasks={$tasks} variant="list" title="Albüm yüklemesi" actions={["pauseAll", "resumeAll", "clearDone"]}
      onClear={(done) => { $tasks = $tasks.filter((t) => !done.includes(t)); $log = `${done.length} temizlendi` }}
      onRemove={(t) => { $tasks = $tasks.filter((x) => x !== t); $log = `${String(t.name)} kaldırıldı` }}
      rowMotion={swing} doneMotion="fade" thumbs
      labels={{ count: (d, n) => `${d}/${n} tamam`, pauseAll: "Hepsini durdur", status: (d, n) => `${n} dosyadan ${d} tamam` }}
      rowLabels={{ uploading: "Gidiyor", paused: "Bekliyor" }} />

    {/* 2. lab-compact: a download queue in one-line rows. direction="down": the rows say downloading. thumbs={false}:
        no thumbnails. summary: a function of the totals ({ progress: 0 to 1, count, done, speed... }) returning your
        own summary node. actions={false}: no bulk buttons. motion={false}: all motion off. */}
    <UploadQueue class="lab-compact" tasks={downloads} variant="compact" direction="down" thumbs={false}
      summary={(s) => <em class="lab-sum">%{Math.round(s.progress * 100)} indi</em>} actions={false} motion={false} />

    {/* 3. lab-empty: no tasks. empty: your own node shown instead of the built-in "nothing to upload" line.
        rowMotion={false}: no row animation. */}
    <UploadQueue class="lab-empty" tasks={[]} empty={<strong>Henüz dosya yok</strong>} rowMotion={false} />

    {/* 4. lab-own-row, on a dark theme: row draws every row yourself (a function of the task returning a node), so
        no TransferRow is used. title={false}: no heading. */}
    <Card m:theme="night">
      <UploadQueue class="lab-own-row" tasks={$tasks.slice(0, 1)} row={(t) => <span class="lab-row">{String(t.name)}</span>} title={false} />
    </Card>

    {/* 5. lab-float: the floating tray. placement="bottom-start": the bottom corner at the start side. bind:collapsed:
        the folded state is shared with the Fold button. onCollapsedChange: called on every fold or open (the Lab logs
        it). labels.expand / labels.collapse: the texts of the ring button and the fold button. */}
    <UploadQueue class="lab-float" tasks={$tasks} variant="floating" placement="bottom-start" bind:collapsed={$folded}
      onCollapsedChange={(c) => { $log = c ? "katlandı" : "açıldı" }} labels={{ expand: "Yüklemeleri aç", collapse: "Katla" }} />
  </div>
}
