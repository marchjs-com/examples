import { StreamPlayer, type StreamItem } from "march/video"

// WatchHistory: a film catalogue that remembers where you stopped, like a real streaming app.
// onProgress reports the time every 5 seconds and at each pause; we keep it in a plain object (in an app: your server
// or localStorage). Open the page again or switch films: resume asks "Resume from 0:10 / Start over" first.
// Use this pattern for any long video a viewer comes back to: courses, films, recorded talks.
const saved: Record<string, number> = { day: 10.5 } // pretend the viewer already watched 10.5 s of the first film

export function WatchHistory() {
  // films without seasons: give `items` instead of `seasons` (the play order is the list order)
  const films: StreamItem[] = [
    { id: "day", title: "Bir Gün", src: "/media/video.webm", image: "/media/dusk.jpg", duration: 12, rating: "0+" },
    { id: "waves", title: "Dalga Boyu", src: "/media/hadi-waves.webm", image: "/media/hadi-waves.jpg", duration: 8, rating: "7+" },
  ]
  // $where shows the saved seconds under the player, to see onProgress at work
  let $where = `Kaydedilen: ${saved.day} sn`
  return <div sx={{ flex: "col", gap: 2 }}>
    {/* - resume: where the viewer stopped in an item (seconds); past 10 s ResumePrompt asks first. The first film
          was left at 10.5 s, so it asks at once: Resume from 0:10, or Start over.
        - onProgress: called every 5 s while playing and at a pause: save it.
        - stillWatchingAfter={0}: never ask "Are you still watching?" for films.
        - parts: turn off what a film catalogue does not need (no skip intro, no episodes panel). */}
    <StreamPlayer title="Film gecesi" items={films} resume={(it) => saved[String(it.id)] ?? 0} stillWatchingAfter={0}
      onProgress={(it, s) => { saved[String(it.id)] = s; $where = `Kaydedilen: ${Math.round(s)} sn (${it.title})` }}
      parts={{ skip: false, episodes: false }} player={{ muted: true }} />
    <span sx={{ color: "muted", text: "sm" }}>{() => $where}</span>
  </div>
}
