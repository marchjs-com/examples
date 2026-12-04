// PodcastEpisodes: the real-life OfflineButton example, the episode list of a podcast app. Each episode has a small
// "download" chip; the episodes of one season share a group, so a downloads screen (DownloadQueue) can show them
// together. A line under the list follows what the buttons do.
// Props shown here: variant="chip" (a small pill with a percent while it runs), size="sm", title / group
// (kept with the saved item), bytes (the size, checked against the storage quota before the download starts),
// onPhase (every change: idle → queued → downloading ⇄ paused → done, or error), onSave (a download started here).
// How to use it as a reference: copy one row; the button keeps its state per URL, so the same episode shows the same
// progress wherever it appears in the app.
import { OfflineButton } from "march/library"
import { Card, ListRow } from "march/ui"
import { melody, addFile, slowNetwork } from "./tones.ts"

slowNetwork(80_000)
// Three episodes: a title, a pretend file (a synthesized tune standing in for the audio) and its size.
const EPISODES = [
  { title: "1. bölüm: Şehirde bisiklet", notes: [262, 330, 392, 523] },
  { title: "2. bölüm: Mutfakta bilim", notes: [294, 370, 440, 587] },
  { title: "3. bölüm: Gece gökyüzü", notes: [220, 277, 330, 440] },
].map((e, i) => { const blob = melody(e.notes, 8); return { ...e, src: addFile(`media/bolum-${i + 1}.wav`, blob), bytes: blob.size } })

export function PodcastEpisodes() {
  // The last thing a button reported, shown under the list.
  let $status = "Bir bölümü indirin."
  return <Card sx={{ p: 3, flex: "col", gap: 1 }}>
    {/* One ListRow per episode: the title and the season, and `actions` puts the button at the end of the row.
        onSave: the moment this button started a download (a good place for analytics).
        onPhase: every state change; "done" means the file is on this device. */}
    {EPISODES.map((ep) =>
      <ListRow title={ep.title} sub="Sezon 1"
        actions={<OfflineButton src={ep.src} title={ep.title} group="Sezon 1" bytes={ep.bytes} variant="chip" size="sm"
          onSave={() => { $status = `${ep.title} indiriliyor…` }}
          onPhase={(p) => { if (p === "done") $status = `${ep.title} çevrimdışı dinlenebilir.` }} />} />)}
    <p class="m-muted">{$status}</p>
  </Card>
}
