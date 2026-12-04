import { Button } from "march/ui"
import { UploadQueue } from "march/library"
import { uploads, configureUploads } from "march/managers/upload"
import { memoryAdapter } from "march/media-lib/storage"

// PhotoBurst: the creative-simple UploadQueue example, three coloured squares uploaded with one tap.
// What it shows: the shortest path to a working queue. The squares are painted on a canvas and uploaded to an
// in-memory store by the upload manager; the compact queue under the button draws a thin row per file and updates
// itself, because without a `tasks` prop it follows the manager.
// Props / APIs shown here: configureUploads({ adapter, concurrency }), uploads().upload(blob, { name, thumb }) and
// <UploadQueue variant="compact" />.
// How to use it as a reference: configure the manager once, call upload() wherever files come from (a button, a drop
// zone, the media library), and put one <UploadQueue /> where progress should show.

// Settings: the in-memory store accepts 1.5 MB/s after a 120 ms delay, and two files go at the same time, so three
// uploads show a waiting row and two moving ones.
configureUploads({ adapter: memoryAdapter({ speed: 1_500_000, latency: 120 }), concurrency: 2 })

// Paints a square in one hue with a lighter disc in the opposite hue (the picture becomes the row's thumbnail). The
// blob that is uploaded is 1.8 MB of zeros, only so the upload takes a moment.
function square(hue: number): { blob: Blob; url: string } {
  const c = document.createElement("canvas"); c.width = 64; c.height = 64
  const g = c.getContext("2d")!
  g.fillStyle = `hsl(${hue} 80% 55%)`; g.fillRect(0, 0, 64, 64)
  g.fillStyle = `hsl(${(hue + 180) % 360} 90% 80%)`; g.beginPath(); g.arc(32, 32, 16, 0, 7); g.fill()
  return { blob: new Blob([new Uint8Array(1_800_000)], { type: "image/png" }), url: c.toDataURL("image/png") }
}

export function PhotoBurst() {
  // A counter that gives every square a new name and a new colour on each tap.
  let n = 0
  // Three uploads at once, 120 degrees apart on the colour wheel.
  const burst = () => {
    for (let i = 0; i < 3; i++) {
      const hue = (n * 47 + i * 120) % 360, s = square(hue)
      uploads().upload(s.blob, { name: `kare-${++n}.png`, thumb: s.url })
    }
  }
  return <div sx={{ flex: "col", gap: 2 }}>
    <Button icon="upload" on:click={burst}>Üç kare yükle</Button>
    {/* variant="compact": one slim line per file. Everything else is the default: it follows the upload manager, shows
        the summary and the buttons, and a finished file gets its check mark. */}
    <UploadQueue variant="compact" />
  </div>
}
