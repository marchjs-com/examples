// CourseDownloads: the real-life DownloadQueue example, the "on this device" screen of a course app. Each lesson has
// an OfflineButton; the queue below shows the running downloads and the saved lessons, sorted by name, with the storage
// they use. Pressing a saved lesson's cover plays it from the device (offline().objectUrl reads it from the cache).
// Props shown here: group (only this course's files), sort="name", clearButton (Remove all), onOpen (the cover becomes a
// play button), onRemove (after a file was removed), labels (own title), and OfflineButton beside each lesson.
// How to use it as a reference: copy the onOpen handler; objectUrl gives a URL that plays without the network.
import { DownloadQueue, OfflineButton } from "march/library"
import { Card, ListRow, Media } from "march/ui"
import { offline } from "march/managers/offline"
import { melody, addFile, slowNetwork } from "./tones.ts"

slowNetwork(90_000)
// The course: three lessons, each a pretend audio file on the pretend server.
const LESSONS = [
  { title: "1. ders: Ritim nedir?", notes: [262, 262, 392, 392] },
  { title: "2. ders: Akorlar", notes: [262, 330, 392, 523] },
  { title: "3. ders: Melodi kurmak", notes: [392, 440, 494, 523, 587] },
].map((l, i) => ({ ...l, url: addFile(`media/ders-${i + 1}.wav`, melody(l.notes, 7)) }))

export function CourseDownloads() {
  // The lesson playing now (an object URL from the cache) and its title; a note after a removal.
  let $playing = ""
  let $title = ""
  let $note = ""
  return <Card sx={{ p: 3, flex: "col", gap: 3 }}>
    {/* The lessons, each with a small download chip at the end of its row (same group as the queue below). */}
    <div>
      {LESSONS.map((l) => <ListRow title={l.title} actions={<OfflineButton src={l.url} title={l.title} group="Müzik kursu" variant="chip" size="sm" />} />)}
    </div>
    {/* The queue of this course:
          - group: only the files saved with group "Müzik kursu"; sort="name": lessons in order.
          - onOpen(item): shows a play button on each saved cover; here it plays the file from the cache.
          - onRemove(url): called after a file was removed (from its row or by Remove all).
          - clearButton: a Remove all button under the list; labels.title: the heading. */}
    <DownloadQueue group="Müzik kursu" sort="name" clearButton labels={{ title: "Cihazdaki dersler" }}
      onOpen={async (item) => { $playing = (await offline().objectUrl(item.url)) ?? ""; $title = item.title }}
      onRemove={() => { $note = "Bir ders cihazdan kaldırıldı." }} />
    {/* The player appears once a lesson is opened; it plays from the device, not from the network. */}
    {$playing ? <div sx={{ flex: "col", gap: 1 }}><strong>{$title}</strong><Media src={$playing} kind="audio" controls autoplay /></div> : null}
    {$note ? <p class="m-muted">{$note}</p> : null}
  </Card>
}
