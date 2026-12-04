import { StoryCamera } from "march/capture"

// BirthdayClip: a birthday video wall. Guests record a short wish (video only, 10 seconds at most) with a song under
// it; the song is not mixed into the file: meta.track and meta.start say what to play under the clip later.
// Real-life use: event guest books, greeting walls, team shout-outs.
export function BirthdayClip() {
  let $wishes = 0
  // tracks: the music sheet. A track without src is only a sticker on the picture.
  const songs = [{ id: "bday", title: "Happy day", artist: "The band" }, { id: "cheer", title: "Cheers", artist: "Friends" }]
  return <div sx={{ flex: "col", gap: 2 }}>
    <StoryCamera source="demo" fullBleed={false} modes={["hold"]} maxDuration={10} tracks={songs}
      labels={{ save: "Send wish" }} onSave={() => { $wishes++ }} />
    <span sx={{ text: "sm", color: "muted" }}>{() => `${$wishes} wishes sent`}</span>
  </div>
}
