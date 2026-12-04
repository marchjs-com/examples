import { StreamPlayer, type StreamSeason } from "march/video"

// StreamPlayerLab: every StreamPlayer prop in one place, so you can see what each one changes and copy the line you need.
// StreamPlayer is VideoPlayer (march/player) with the streaming parts of march/video placed on it: SkipButton, UpNext,
// StillWatching, ResumePrompt, BufferingVeil, EpisodeList, TrackPanel, QualityMenu, CastButton and AgeBadge.
//
// Props shown below: items / seasons, current, onItemChange, title, onBack, resume, progress, onProgress,
// upNextSeconds, autoplayNext, stillWatchingAfter, onExit, onEnded, parts, player, onReady, labels, motion and class.
const ep = (s: number, n: number, title: string) => ({
  id: `s${s}e${n}`, number: n, title, subtitle: `S${s} · B${n}`, src: "/media/video.webm", image: "/media/cover-2.jpg", duration: 12,
  skip: [{ start: 0.5, end: 3.5, kind: "intro" as const }], credits: 9, rating: "13+", descriptors: ["gerilim"],
  tracks: [{ lang: "tr", label: "Türkçe", src: "/media/video.tr.vtt", default: true }, { lang: "en", label: "English", src: "/media/video.en.vtt" }],
})
const SEASONS: StreamSeason[] = [
  { id: 1, title: "Sezon 1", items: [ep(1, 1, "Fener"), ep(1, 2, "Mektup")] },
  { id: 2, title: "Sezon 2", items: [ep(2, 1, "Dönüş")] },
]

export function StreamPlayerLab() {
  // what the callbacks report, shown under the player
  let $log = "—"
  return <div sx={{ flex: "col", gap: 3 }}>
    <div class="lab-main">
      {/* - seasons: the play order runs through them; the episodes panel gets a season picker.
          - current: the id to start with (a changed prop jumps there); onItemChange: every start.
          - onBack: shows the back button; onExit: Exit in "Are you still watching?" (default onBack).
          - progress: watched share per item for the episodes panel's bars.
          - upNextSeconds / autoplayNext: the credits countdown and whether it plays on at 0.
          - stillWatchingAfter: ask after this many autoplayed items without a press or a key (0: never).
          - labels: StreamPlayer's own texts; the parts keep their own defaults.
          - player: more VideoPlayer props (here muted, and VideoPlayer's own labels). */}
      <StreamPlayer seasons={SEASONS} current="s1e2" title="Lab dizisi" onBack={() => { $log = "geri" }} onExit={() => { $log = "çıkış" }}
        onItemChange={(it) => { $log = `başladı: ${it.title}` }} progress={(it) => (it.id === "s1e1" ? 1 : 0)}
        upNextSeconds={5} autoplayNext stillWatchingAfter={2} onEnded={() => { $log = "dizi bitti" }}
        labels={{ back: "Geri dön", episodes: "Bölüm listesi", tracks: "Dil ve altyazı", nowPlaying: (t) => `Oynuyor: ${t}` }}
        player={{ muted: true, labels: { region: "Lab oynatıcısı" } }} class="lab-sp" />
    </div>
    <span class="lab-log" sx={{ text: "sm", color: "muted" }}>{() => $log}</span>
    <div class="lab-bare">
      {/* parts: every part can be turned off; motion={false} stops the fades, the shrink and the volume fade-in. */}
      <StreamPlayer seasons={SEASONS} player={{ muted: true }} motion={false}
        parts={{ top: false, rating: false, skip: false, upNext: false, shrink: false, stillWatching: false, resume: false, buffering: false, episodes: false, tracks: false, quality: false, cast: false }} />
    </div>
  </div>
}
