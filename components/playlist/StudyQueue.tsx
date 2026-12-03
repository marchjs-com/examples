import { Playlist, PlayButton, TimeDisplay } from "march/player"
import { mediaPlayer, queue } from "march/av"
import { Card } from "march/ui"

// StudyQueue: a language-study playlist. Each lesson plays three times (spaced repeat), the A-B control loops a hard
// passage, and a sleep timer stops playback after 10 or 20 minutes. The sound plays from an <audio> element that is not
// on the page (mediaPlayer manages it), so the card shows only the controls.
// Use this pattern for learning or practice audio where repeating the same item matters more than variety.
export function StudyQueue() {
  // One player over a detached <audio> element: the PlayButton, the TimeDisplay and the Playlist all share it.
  const player = mediaPlayer(new Audio())
  // The queue of lessons; only the first has a known duration, the others are read from the files.
  const lessons = queue([
    { src: "/media/podcast-1.wav", title: "Ders 1 · Selamlaşma", artist: "Başlangıç", cover: "/media/cover-1.jpg", duration: 64 },
    { src: "/media/podcast-2.wav", title: "Ders 2 · Kafede sipariş", artist: "Başlangıç", cover: "/media/cover-2.jpg" },
    { src: "/media/voice.wav", title: "Ders 3 · Yol sormak", artist: "Orta", cover: "/media/cover-3.jpg" },
  ])
  // How many times each lesson repeats; the Playlist's repeat menu writes it through bind:repeatEach, and the
  // sentence under the list reads it back.
  let $times = 3
  return <Card sx={{ flex: "col", gap: 3 }} style={{ maxWidth: "32rem" }}>
    {/* The transport row: play / pause, the current lesson title (it follows the queue), and the time as both elapsed
        and remaining (mode="both"). */}
    <div sx={{ flex: ["row", "center"], gap: 2 }}>
      <PlayButton player={player} />
      <strong sx={{ flex: 1 }}>{() => lessons.current()?.title ?? ""}</strong>
      <TimeDisplay player={player} mode="both" />
    </div>
    {/* queue + player: the list plays the lessons on the shared player. controls picks the header tools: repeat, the A-B
        loop, spaced repeat and the sleep timer (sleepOptions are minutes). labels renames the two sections to
        "next lessons" and "finished" (in Turkish). */}
    <Playlist queue={lessons} player={player} bind:repeatEach={$times} title="Bugünün dersleri"
      controls={["repeat", "ab", "spaced", "sleep"]} sleepOptions={[10, 20]}
      labels={{ upNext: "Sıradaki dersler", played: "Bitenler" }} />
    <small>{() => ($times > 1 ? `Her ders ${$times} kez çalar.` : "Her ders bir kez çalar.")}</small>
  </Card>
}
