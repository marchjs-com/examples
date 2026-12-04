import { TransferRow, Button } from "march/ui"
import { uploads, type UploadTask } from "march/managers/upload"
import { memoryAdapter } from "march/media-lib/storage"

// PostcardSend: the creative-simple TransferRow example, sending one postcard.
// What it shows: the smallest useful TransferRow. A postcard is painted on a canvas and uploaded to an in-memory
// store with the upload manager; the row shows the progress, the speed and the time left, and when the upload
// finishes a check mark pops on the small picture. The row needs only `task`: the upload manager's task object
// already has everything a row reads (name, state, progress, speed, eta and the pause, resume, cancel, retry methods).
// Props / APIs shown here: uploads().upload(blob, { to, name, thumb }) and <TransferRow task={...} />.
// How to use it as a reference: copy `send` to start any upload and give the returned task straight to a row.

// A store that accepts bytes at 900 kB/s after a short delay, so the upload is slow enough to watch.
const store = memoryAdapter({ speed: 900_000, latency: 200 })

// Paints the postcard (sky, sun and sea) on a small canvas. The picture is a data URL used as the row's thumbnail.
// The blob that is uploaded is padded to 2.4 MB of zeros, only so the upload lasts a few seconds.
function postcard(): { blob: Blob; url: string } {
  const c = document.createElement("canvas"); c.width = 120; c.height = 80
  const g = c.getContext("2d")!
  const sky = g.createLinearGradient(0, 0, 0, 80); sky.addColorStop(0, "#7dd3fc"); sky.addColorStop(1, "#fef3c7")
  g.fillStyle = sky; g.fillRect(0, 0, 120, 80)
  g.fillStyle = "#f97316"; g.beginPath(); g.arc(90, 26, 12, 0, 7); g.fill()
  g.fillStyle = "#0e7490"; g.fillRect(0, 58, 120, 22)
  const url = c.toDataURL("image/png")
  // The file is enlarged so the upload takes a few seconds.
  return { blob: new Blob([new Uint8Array(2_400_000)], { type: "image/png" }), url }
}

export function PostcardSend() {
  // The running upload task, or null before the button is pressed.
  let $task: UploadTask | null = null
  // uploads().upload(blob, options): starts an upload through the shared manager and returns its task. `to` is the
  // storage to send to, `name` the file name shown in the row, `thumb` the small picture shown beside it.
  const send = () => {
    const card = postcard()
    $task = uploads().upload(card.blob, { to: store, name: "selamlar-kas-tan.png", thumb: card.url })
  }
  return <div sx={{ flex: "col", gap: 2 }}>
    <Button icon="upload" on:click={send}>Kartpostalı gönder</Button>
    {/* The row appears once there is a task. The manager's task is a TransferLike, so it is passed as it is; the
        row's pause, resume, cancel and retry buttons call the task's own methods. */}
    {() => ($task ? <TransferRow task={$task} /> : null)}
  </div>
}
