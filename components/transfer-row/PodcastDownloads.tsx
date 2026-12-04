import { TransferRow, Button, Card, type TransferLike, type TransferState } from "march/ui"
import { signal } from "march"
import { memoryAdapter } from "march/media-lib/storage"

// PodcastDownloads: the real-life TransferRow example, the downloads screen of a podcast app.
// What it shows: TransferRow is not only for uploads. Each episode really downloads from an in-memory store (the
// progress comes from the store's `get` call and its onProgress callback), and the row shows the speed and the time
// left. "Pause" aborts the request and "resume" starts again from the beginning (this simple store cannot continue
// halfway), "cancel" stops for good, "retry" starts again, and the remove button takes the row off the list.
// Props / APIs shown here: task (your own task-like object with signals), direction="down" (the arrow and the bar's
// accessible name say "downloading"), onRemove (the remove button only shows when this is given).
// How to use it as a reference: copy the `download` function to turn any cancellable request into a task object.
// A task is just an object: each field may be a plain value or an accessor (a signal), and the row follows them.

// A store that serves bytes at a fixed speed (700 kB/s) after a short delay, so downloads take several seconds.
const store = memoryAdapter({ speed: 700_000, latency: 150 })
// The two episodes: a storage key, a title and a size in bytes.
const EPISODES = [
  { key: "pod/41.mp3", name: "41. bölüm: Şehirde bisiklet", size: 3_000_000 },
  { key: "pod/42.mp3", name: "42. bölüm: Mutfakta bilim", size: 4_500_000 },
]

// Builds one download task for an episode. State, bytes loaded and speed are signals, so the row updates by itself
// whenever they change; the rest are plain values or functions.
function download(ep: (typeof EPISODES)[number]): TransferLike & { start(): void } {
  const state = signal<TransferState>("queued"), loaded = signal(0), speed = signal(0)
  // The controller that cancels the running request (pause and cancel call abort on it).
  let ctrl: AbortController | null = null
  const t = {
    // name / kind: the label and the icon group (audio). total: the size in bytes. eta: seconds left, worked out
    // from the speed (Infinity while the speed is unknown, which the row shows as no estimate).
    name: ep.name, kind: "audio", state, loaded, total: ep.size, speed,
    eta: () => (speed() ? (ep.size - loaded()) / speed() : Infinity),
    // start: runs the request and feeds the signals. The speed is the bytes so far divided by the seconds so far
    // (at least 0.05 s, to avoid dividing by almost zero). When the request ends the state becomes "done"; if it
    // fails while still "downloading" the state becomes "error" (an abort from pause or cancel keeps its own state).
    start() {
      ctrl = new AbortController()
      state.set("downloading")
      const began = Date.now()
      store.get(ep.key, { signal: ctrl.signal, onProgress: (p) => { loaded.set(p.loaded); speed.set(p.loaded / Math.max(0.05, (Date.now() - began) / 1000)) } })
        .then(() => { state.set("done"); speed.set(0) }, () => { if (state() === "downloading") state.set("error") })
    },
    // The four methods the row's buttons call when no onPause / onResume / onCancel / onRetry prop is given.
    pause() { state.set("paused"); speed.set(0); ctrl?.abort() },
    resume() { loaded.set(0); t.start() },
    cancel() { state.set("canceled"); speed.set(0); ctrl?.abort() },
    retry() { loaded.set(0); t.start() },
  }
  return t
}

export function PodcastDownloads() {
  // The list of running downloads. The button fills it; a row's remove button takes its task out.
  let $list: (TransferLike & { start(): void })[] = []
  // Put both episodes into the store first (the downloads read them back); `ready` resolves when they are stored.
  const ready = Promise.all(EPISODES.map((ep) => store.put(ep.key, new Blob([new Uint8Array(ep.size)], { type: "audio/mpeg" }))))
  // Make one task per episode and start them all.
  const getAll = async () => {
    await ready
    $list = EPISODES.map(download)
    for (const d of $list) d.start()
  }
  return <Card>
    <div sx={{ flex: "col", gap: 2 }}>
      <Button icon="download" on:click={() => void getAll()}>Yeni bölümleri indir</Button>
      {/* One row per task. direction="down" turns the arrow and the bar's name into the download wording. onRemove
          makes the remove button appear on a finished, failed or canceled row and drops the task from the list. */}
      {() => $list.map((d) => <TransferRow task={d} direction="down" onRemove={() => { $list = $list.filter((x) => x !== d) }} />)}
    </div>
  </Card>
}
