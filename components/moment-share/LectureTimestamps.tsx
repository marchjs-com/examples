import { Button, Card } from "march/ui"
import { MomentShare, PlayButton, TimeDisplay, Seekbar } from "march/player"
import { mediaPlayer } from "march/av"

// LectureTimestamps: a lecture video. Jump to a chapter, send a classmate a "watch from here" link, and the most
// recent link appears underneath.
// Use this pattern when sharing is one tool among several in a player: MomentShare sits in the control row, and its
// onShare callback tells your app what was sent so you can show or store it.
const CHAPTERS = [{ start: 0, title: "Giriş" }, { start: 95, title: "Türev nedir?" }, { start: 410, title: "Zincir kuralı" }, { start: 780, title: "Alıştırmalar" }]

export function LectureTimestamps() {
  // A virtual 17-minute player; the chapters are part of the media item, so a Seekbar can draw them too.
  const player = mediaPlayer({ src: "demo:ders-4", title: "Ders 4: Türev", chapters: CHAPTERS }, { duration: 1020 })
  // Reactive state: the last three links that were shared, newest first.
  let $sent: string[] = []
  return <Card title="Ders 4: Türev">
    <div sx={{ flex: "col", gap: 3 }}>
      {/* The seekbar shows the chapter marks and lets you drag to any time. */}
      <Seekbar player={player} />
      <div sx={{ flex: ["row", "wrap", "center"], gap: 2 }}>
        <PlayButton player={player} size="sm" />
        <TimeDisplay player={player} size="sm" />
        {/* A flexible spacer that pushes the share button to the right edge. */}
        <div sx={{ flex: "grow" }} />
        {/* The share panel: url is the page the link points to, title and text feed the system share sheet and the
            copied message ("Şu andan izle:" = "watch from now"). onShare receives the final link every time the user
            copies or shares it; we keep the newest three. */}
        <MomentShare player={player} url="https://okul.test/matematik/ders-4" title="Ders 4: Türev" text="Şu andan izle:"
          onShare={(url: string) => { $sent = [url, ...$sent].slice(0, 3) }} />
      </div>
      {/* One button per chapter: player.seek(start) jumps there, and the share panel will then offer that time. */}
      <div sx={{ flex: ["row", "wrap"], gap: 1 }}>
        {CHAPTERS.map((c) => <Button size="sm" variant="ghost" on:click={() => player.seek(c.start)}>{c.title}</Button>)}
      </div>
      {/* The newest sent link, or a hint ("pick a moment and press Anı paylaş" = "Share the moment") before any. */}
      {() => ($sent.length ? <small>Son gönderilen: <code>{$sent[0]}</code></small> : <small>Bir an seçip "Anı paylaş"a basın.</small>)}
    </div>
  </Card>
}
