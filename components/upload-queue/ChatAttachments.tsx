import { Button, Card, TextInput } from "march/ui"
import { UploadQueue } from "march/library"
import { uploads, configureUploads } from "march/managers/upload"
import { memoryAdapter } from "march/media-lib/storage"

// ChatAttachments: the real-life UploadQueue example, the attachments of a messaging app.
// What it shows: "Add attachment" adds a photo and a voice message. A tray in the corner of the card lists the
// uploads, and when you fold it, it shrinks to a progress ring with the number of files left. The network is slow and
// now and then a part of a file drops: the upload manager retries by itself, so the queue just keeps going.
// Props / APIs shown here: configureUploads({ concurrency, retries, backoff, partSize, adapter }) (the manager's
// settings), uploads().upload(blob, { name, thumb }) (start one), and <UploadQueue variant="floating"
// placement bind:collapsed title />. With no `tasks` prop the queue follows the manager by itself.
// How to use it as a reference: copy the configureUploads call to set how many files go at once and how failures are
// retried, then drop <UploadQueue variant="floating" /> anywhere on the page.

// Counts the multi-part requests so every fifth one fails (see `fail` below).
let parts = 0
// The manager's settings. concurrency: 2 files at the same time. retries: 2 more tries after a failure. backoff: 500 ms
// wait before a retry (it grows with every try). partSize: files are sent in parts of 1 MB (a failed part is sent
// again, not the whole file). adapter: where the files go; this in-memory store is slow (600 kB/s, 200 ms latency) and
// `fail` makes every fifth part request fail, to show the automatic retry.
configureUploads({
  concurrency: 2, retries: 2, backoff: 500, partSize: 1_000_000,
  adapter: memoryAdapter({ speed: 600_000, latency: 200, fail: (key) => key.includes("#") && ++parts % 5 === 0 }),
})

// A short rising chirp written by hand as an 8-bit mono WAV (a header and the samples), so no audio API is needed.
// The blob is padded with 2 MB of zeros, only so the upload lasts a few seconds.
function chirp(): Blob {
  const rate = 8000, n = rate, b = new Uint8Array(44 + n), v = new DataView(b.buffer)
  const s = (at: number, x: string) => { for (let i = 0; i < x.length; i++) b[at + i] = x.charCodeAt(i) }
  s(0, "RIFF"); v.setUint32(4, 36 + n, true); s(8, "WAVE"); s(12, "fmt "); v.setUint32(16, 16, true); v.setUint16(20, 1, true); v.setUint16(22, 1, true)
  v.setUint32(24, rate, true); v.setUint32(28, rate, true); v.setUint16(32, 1, true); v.setUint16(34, 8, true); s(36, "data"); v.setUint32(40, n, true)
  for (let i = 0; i < n; i++) b[44 + i] = 128 + Math.round(80 * Math.sin((2 * Math.PI * (400 + i / 20) * i) / rate))
  return new Blob([b, new Uint8Array(2_000_000)], { type: "audio/wav" })
}
// Paints a small night-sky photo (a gradient with a few stars). The picture is the row's thumbnail (a data URL); the
// uploaded blob is 3.5 MB of zeros that only stands in for a real photo.
function photo(): { blob: Blob; url: string } {
  const c = document.createElement("canvas"); c.width = 80; c.height = 80
  const g = c.getContext("2d")!
  const sky = g.createLinearGradient(0, 0, 0, 80); sky.addColorStop(0, "#1e3a8a"); sky.addColorStop(1, "#f472b6")
  g.fillStyle = sky; g.fillRect(0, 0, 80, 80)
  g.fillStyle = "#fde68a"; for (let i = 0; i < 12; i++) g.fillRect((i * 37) % 80, (i * 23) % 40, 2, 2)
  return { blob: new Blob([new Uint8Array(3_500_000)], { type: "image/jpeg" }), url: c.toDataURL("image/png") }
}

export function ChatAttachments() {
  // $folded: whether the tray is folded into its ring (two-way with the queue). $text: the message being typed.
  let $folded = false
  let $text = ""
  // Starts two uploads through the shared manager: the photo (with its thumbnail) and the voice message. The tray
  // below shows them without being told about them.
  const attach = () => {
    const p = photo()
    uploads().upload(p.blob, { name: "gece-gökyüzü.jpg", thumb: p.url })
    uploads().upload(chirp(), { name: "sesli-mesaj.wav" })
  }
  return <Card>
    <div sx={{ flex: "col", gap: 2 }}>
      <TextInput bind:value={$text} placeholder="Mesaj yaz…" />
      <div sx={{ flex: "row", gap: 2 }}>
        <Button icon="lucide:paperclip" variant="secondary" on:click={attach}>Ek ekle</Button>
        <Button on:click={() => { $text = "" }} disabled={!$text}>Gönder</Button>
      </div>
    </div>
    {/* The tray. variant="floating": a panel fixed in a corner of the screen that folds into a ring. placement:
        which corner (logical, so right-to-left pages mirror it). bind:collapsed: the folded state, shared with
        `$folded`. title: the panel's heading. There is no `tasks` prop, so the queue follows the upload manager. */}
    <UploadQueue variant="floating" placement="bottom-end" bind:collapsed={$folded} title="Ekler" />
  </Card>
}
