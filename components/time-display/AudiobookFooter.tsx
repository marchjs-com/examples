import { PlayButton, Seekbar, TimeDisplay } from "march/player"
import { mediaPlayer } from "march/av"
import { Card } from "march/ui"

// AudiobookFooter: the bottom bar of an audiobook app.
// The chapter is over an hour long (4380 seconds), so the hour is printed too. The chosen view (total, or remaining time)
// is remembered through bind:mode, which also lets other screens share it, and a hint below tells which view is on.
// Use this pattern when the user's preference for time display should live in your state instead of inside the control.
export function AudiobookFooter() {
  // A headless player with the chapter's metadata and a 73 minute duration; in your app pass the real player.
  const book = mediaPlayer({ src: "book:ch-4", title: "4. Bölüm: Kıyıdaki ev", artist: "Anlatan: Deniz Y." }, { duration: 4380 })
  // The display mode; the TimeDisplay writes it when clicked and the hint reads it.
  let $mode = "total"
  return <Card>
    <div sx={{ flex: "col", gap: 2 }}>
      <div sx={{ flex: ["row", "center", "between"], gap: 2 }}>
        <div sx={{ flex: "col" }}>
          <strong>4. Bölüm: Kıyıdaki ev</strong>
          <small>Anlatan: Deniz Y.</small>
        </div>
        {/* bind:mode keeps the chosen mode in $mode. Because the duration is over an hour the display prints hours
            by itself ("1:12:00"). A click on it switches the mode. */}
        <TimeDisplay player={book} bind:mode={$mode} />
      </div>
      {/* A slim seekbar on the same player. */}
      <Seekbar player={book} size="sm" />
      <div sx={{ flex: ["row", "center", "between"], gap: 2 }}>
        <PlayButton player={book} />
        {/* A hint that reads $mode, showing how state bound out of the control can drive other text. */}
        <small>{() => ($mode === "remaining" ? "Kalan süre gösteriliyor" : "Dokun: kalan süreyi göster")}</small>
      </div>
    </div>
  </Card>
}
