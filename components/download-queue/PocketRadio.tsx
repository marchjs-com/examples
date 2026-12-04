// PocketRadio: the creative-simple DownloadQueue example. A dark pocket-radio card with one button that saves three
// synthesized tunes for offline use; the DownloadQueue under it shows them downloading (speed, time left) over a slow
// pretend network (tones.ts) and then lists them as saved on this device.
// Props shown here: row={{ variant: "compact" }} (every line as a one-line TransferRow), quota={false} (no quota bar),
// header (left at its default: the title and the count).
// How to use it as a reference: DownloadQueue needs no props; it reads the OfflineManager, so anything saved anywhere
// in the app (with OfflineButton or offline().save) appears in it.
import { DownloadQueue } from "march/library"
import { Button, Card } from "march/ui"
import { offline } from "march/managers/offline"
import { melody, addFile, slowNetwork } from "./tones.ts"

slowNetwork(70_000)
// Three tunes put on the pretend server, each with a title.
const TUNES = [
  { title: "Sabah", notes: [392, 494, 587, 784] },
  { title: "Öğle", notes: [330, 415, 494, 659] },
  { title: "Gece", notes: [220, 262, 330, 440] },
].map((x) => ({ ...x, url: addFile(`media/radyo-${x.title}.wav`, melody(x.notes, 6)) }))

export function PocketRadio() {
  // offline().save(url, meta) starts a download; the queue picks it up by itself.
  const saveAll = () => { for (const x of TUNES) offline().save(x.url, { title: x.title, group: "Radyo" }) }
  return <Card m:theme="night" sx={{ p: 4, flex: "col", gap: 3 }}>
    <Button variant="primary" on:click={saveAll}>Üç ezgiyi cebe indir</Button>
    {/* Compact rows and no quota bar keep the little radio tidy. */}
    <DownloadQueue group="Radyo" row={{ variant: "compact" }} quota={false} />
  </Card>
}
