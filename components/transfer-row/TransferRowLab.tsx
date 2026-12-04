import { TransferRow, Card, type TransferLike, type TransferState } from "march/ui"
import { star, heart } from "march/icons"

// TransferRowLab: every TransferRow prop in one place, the full-featured reference example.
// Props shown here: task (plain values or accessors), direction, variant, thumb, kindIcons, badge, meta, directionIcon,
// actions, icons, onPause / onResume / onCancel / onRetry / onRemove, doneMotion, motion, labels and class.
// Use it to look up a prop, to see how one prop changes the row, and as the fixture TransferRowLab.test.tsx checks.
// The four rows below are four cases; the notes before each row say what its props do.
const MB = 1024 * 1024

export function TransferRowLab() {
  // The state of the first row. Its buttons change it, so you can walk through uploading, paused, canceled and error.
  let $state: TransferState = "uploading"
  // The last button that was pressed, printed under the first row.
  let $log = "—"
  // A task-like object. Each field is a plain value or an accessor (a function): `state` and `progress` are
  // functions, so the row follows them. `kind` picks the icon group, `loaded` / `total` are bytes, `speed` is bytes
  // per second, `eta` is seconds left, and `error` is the message a failed row shows.
  const video: TransferLike = {
    name: "kamp-ateşi-gece-çekimi-uzun-bir-dosya-adı.mp4", kind: "video", state: () => $state,
    progress: () => ($state === "done" ? 1 : 0.6), loaded: 6 * MB, total: 10 * MB, speed: 2 * MB, eta: 2, error: "Sunucu yanıt vermedi",
  }
  const say = (x: string) => { $log = x }
  return <div sx={{ flex: "col", gap: 3 }}>
    {/* Row 1, lab-main: the full row (variant="row") for an upload (direction="up").
        - onPause / onResume / onCancel / onRetry / onRemove are called instead of the task's own methods (this task
          has none); here they set the state and write to the log. The pause and resume buttons are one button that
          turns into the other, and the remove button only shows because onRemove is given.
        - labels: your own texts. pause and resume are functions of the file name (they name the buttons), uploading is
          the state badge, of / speed / left build the numbers line ("6 MB / 10 MB, 2 MB/s, 0:02 left").
        - icons: your own icons for the pause and resume buttons (here two text symbols). */}
    <TransferRow class="lab-main" task={video} direction="up" variant="row"
      onPause={() => { $state = "paused"; say("duraklatıldı") }} onResume={() => { $state = "uploading"; say("sürdürüldü") }}
      onCancel={() => { $state = "canceled"; say("iptal") }} onRetry={() => { $state = "error"; say("yeniden denendi, yine hata") }}
      onRemove={() => { $state = "done"; say("kaldırıldı") }}
      labels={{ pause: (n) => `${n} dursun`, resume: (n) => `${n} devam`, uploading: "Gidiyor", of: (a, b) => `${a} / ${b}`, speed: (x) => `${x}/sn`, left: (x) => `${x} kaldı` }}
      icons={{ pause: "⏸", resume: "▶" }} />
    <span class="lab-log">{$log}</span>

    {/* Row 2, lab-down: a download in the compact variant (one line, a thin bar, no numbers line).
        - badge: a function of the state returning your own node (here a bold word) instead of the built-in badge.
        - thumb: a node (or a function returning one) instead of the task's image or kind icon.
        - actions={["cancel"]}: only the cancel button may show. onCancel reports it in the log. */}
    <TransferRow class="lab-down" task={{ name: "harita-paketi.zip", state: "downloading", loaded: 1 * MB, total: 4 * MB, speed: 512 * 1024, eta: 6 }}
      direction="down" variant="compact" badge={(s) => <strong class="lab-badge">{s === "downloading" ? "İniyor" : s}</strong>}
      thumb={() => <span class="lab-thumb">🗺️</span>} actions={["cancel"]} onCancel={() => say("indirme iptal")} />

    {/* Row 3, lab-sound: a waiting (queued) sound file.
        - kindIcons: your own icon for each kind (here the audio kind gets a heart). directionIcon: your own arrow icon.
        - meta: a function of the task returning your own line instead of the numbers line.
        - actions={false}: no buttons at all. */}
    <TransferRow class="lab-sound" task={{ name: "kuş-sesleri.wav", kind: "audio", state: "queued", total: 2 * MB }}
      kindIcons={{ audio: heart }} directionIcon={star} meta={(t) => <em class="lab-meta">{String(t.name)} sırada bekliyor</em>} actions={false} />

    {/* Row 4, lab-done, on a dark theme: a finished file with every extra turned off. doneMotion={false}: no check
        animation. motion={false}: all of the row's motion off. thumb={false}: no thumbnail. meta={false}: no numbers
        line. */}
    <Card m:theme="night">
      <TransferRow class="lab-done" task={{ name: "rapor.pdf", state: "done", total: 300_000 }} doneMotion={false} motion={false} thumb={false} meta={false} />
    </Card>
  </div>
}
