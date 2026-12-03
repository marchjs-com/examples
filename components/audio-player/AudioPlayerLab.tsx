import { AudioPlayer, type AudioPlayerApi } from "march/player"
import { mediaPlayer, type MediaItem } from "march/av"
import { Badge, Button, ChoicePicker, Card, IconButton } from "march/ui"
import { animate } from "march/motion"

// AudioPlayerLab: every AudioPlayer prop in one place, so you can see what each one changes and copy the line you need.
// AudioPlayer is one audio player in twelve looks (full, compact, mini, voice, vinyl, cassette, now-playing, island,
// stack, widget, story, audiobook). Use it whenever you play sound with a title, a cover and a queue: a music app, a
// podcast list, a chat voice message, an audiobook. For one bare button use PlayButton; for a custom layout compose
// PlayButton, Seekbar and TimeDisplay yourself.
//
// Props shown below: src, item, items, queue, start, player, onReady, readTags, virtual, variant (12 looks), size,
// sticky, theme, color, controls, skipBack / skipForward, keys, session, resume, gapless, crossfade, sleepOptions,
// exclusive, mix, duck, background, download, the slots (top, actions, controlsStart, controlsEnd, cover, meta,
// footer), waveform, peaks, unheard (bind), rates, level, lyrics, bookmarks (bind), rewind, book, onQueue, the events,
// motion, animations, labels, class. The players here are `virtual` (no <audio> element; time runs on its own), so the
// tests never need a real sound device.

// The playlist used by the main player: each item has a file, title, artist, cover and a short duration in seconds.
const TRACKS: MediaItem[] = [
  { src: "/media/track-a.wav", title: "Sabah Kahvesi", artist: "Mavi Kuşlar", cover: "/media/cover-1.jpg", duration: 9 },
  { src: "/media/track-b.wav", title: "Vapur Düdüğü", artist: "Kadıköy Üçlüsü", cover: "/media/cover-2.jpg", duration: 9 },
  { src: "/media/track-c.wav", title: "Gece Treni", artist: "Ada Sesleri", cover: "/media/cover-3.jpg", duration: 12 },
]
// One audiobook: `chapters` (start in seconds + title) give the audiobook look its chapter name and chapter list.
const BOOK: MediaItem = { id: "lab-book", src: "/media/podcast-1.wav", title: "Ses Üzerine", artist: "Merak Yayınları", cover: "/media/cover-4.jpg", duration: 8,
  chapters: [{ start: 0, title: "Önsöz" }, { start: 3, title: "Dalgalar" }, { start: 6, title: "Yankı" }] }
// All twelve looks, used to fill the picker so you can switch the main player between them live.
const VARIANTS = ["full", "compact", "mini", "voice", "vinyl", "cassette", "now-playing", "island", "stack", "widget", "story", "audiobook"] as const

export function AudioPlayerLab() {
  // Reactive state: the picked look, an event log, the title read in onReady, the "unheard" flag of the voice message,
  // the audiobook's bookmarks and the level that drives the level meter.
  let $variant = "full"
  let $log = ""
  let $title = ""
  let $fresh = true
  let $marks: { time: number; note?: string }[] = [{ time: 3, note: "güzel benzetme" }]
  let $level = 0
  // A player you own: build it with mediaPlayer() and hand it to several AudioPlayers (or other controls) through the
  // `player` prop so they all show and drive the same playback. manager: false keeps it out of the app-wide audio
  // manager (no exclusive playback), which suits a lab.
  const shared = mediaPlayer(TRACKS[1], { duration: 9, manager: false })
  return <div sx={{ flex: "col", gap: 4 }}>
    {/* The look picker: bind:value keeps $variant in sync with the choice. */}
    <ChoicePicker class="lab-pick" bind:value={$variant} options={VARIANTS.map((v) => ({ value: v, label: v }))} />
    {/* 1. The fully dressed player. The player is wrapped in a function so it is rebuilt when the look changes: variant
        is read once when the player is created.
        - items + start: a queue of tracks and the index to begin with. virtual: no <audio> element, time runs by itself.
        - size="l" and theme="cover": a larger layout whose colours are taken from the cover art. color tints it with a
          theme token.
        - controls: which controls to show and in which order. skipBack / skipForward set the seconds of the skip buttons.
        - keys: keyboard shortcuts (space, arrows). session: the OS media session (lock screen, headset keys).
        - resume={{ minimum: 2 }}: remember where each track stopped and continue there, only past 2 seconds.
        - crossfade={2}: blend the end of a track into the next one over 2 seconds. sleepOptions: minutes offered by
          the sleep timer.
        - exclusive: starting this player pauses other players of the app. mix={false} and background="pause": do not
          mix with other sounds and pause when the page goes to the background.
        - download: a function that gets the current item and returns a node (here an IconButton) placed in the player.
        - top, actions, controlsStart, controlsEnd, footer: slots, that is places where you add your own nodes. A slot
          given as a function receives the player api (api.next(), api.title(), api.artist()…).
        - onReady, onTrackChange, onPlay, onPause, onEnded, onTimeUpdate, onQueue, onExpand: events. The log below
          shows the latest one; the tests read it.
        - level: a function returning 0..1 that feeds the level meter. lyrics: a node shown by looks that have lyrics.
        - motion + animations: replace a named animation (tonearm here) with your own, or switch one off with `false`
          (morph).
        - labels: replace any built-in text (the region name is read out as "Lab oynatıcı: <title>"). */}
    <div class="lab-main">
      {() => <AudioPlayer items={TRACKS} start={0} virtual variant={$variant as "full"} size="l" theme="cover" color="brand-purple"
        controls={["prev", "next", "skip", "seek", "time", "volume", "speed", "queue", "sleep"]} skipBack={15} skipForward={15}
        keys session resume={{ minimum: 2 }} crossfade={2} sleepOptions={[5, 10]} exclusive mix={false} background="pause"
        download={(it: MediaItem) => <IconButton class="lab-dl" icon="download" size="sm" label={`${it.title} indir`} />}
        top={<Badge class="lab-top" tone="info">Laboratuvar</Badge>}
        actions={(api: AudioPlayerApi) => <Button class="lab-act" size="sm" variant="ghost" on:click={() => api.next()}>Atla</Button>}
        controlsStart={<span class="lab-start">◀</span>} controlsEnd={<span class="lab-end">▶</span>}
        footer={(api: AudioPlayerApi) => <small class="lab-foot">{() => `${api.title()} · ${api.artist()}`}</small>}
        onReady={(api) => { $title = api.title() }} onTrackChange={(it) => { $log = `parça: ${it?.title ?? ""}` }}
        onPlay={() => { $log = "çalıyor" }} onPause={() => { $log = "durdu" }} onEnded={() => { $log = "bitti" }} onTimeUpdate={() => {}}
        onQueue={(q) => { $log = `sıra: ${q.items().length}` }} onExpand={(open) => { $log = open ? "açıldı" : "kapandı" }}
        level={() => $level} lyrics={<p class="lab-lyrics">La la — kendi sözlerimiz</p>}
        motion animations={{ tonearm: (el) => animate(el, [{ rotate: "0deg" }, { rotate: "25deg" }], { duration: 600, fill: "forwards" }), morph: false }}
        labels={{ region: "Lab oynatıcı", next: "Sonraki", prev: "Önceki", nowPlaying: "Şimdi" }} class="lab-player" />}
    </div>
    {/* The event log, the title read from onReady, and a button that toggles the level the meter shows. */}
    <small class="lab-log">{() => $log}</small>
    <small class="lab-title">{() => $title}</small>
    <Button class="lab-level" size="sm" on:click={() => { $level = $level ? 0 : 0.8 }}>Ses düzeyi</Button>

    {/* 2. A chat voice message (variant="voice").
        - item: a single track instead of a queue. peaks: the loudness bars of the waveform, 0..1 each.
        - bind:unheard: true until the message has been played once, then it flips to false by itself. Use it for the
          "new" dot of a chat.
        - rates: the speeds the speed chip cycles through (1× then 2×).
        - duck: while this message plays, other players are lowered to 30 % and fade back over 200 ms afterwards.
        - waveform={false} and cover={false}: switch the waveform and the cover off. */}
    <Card title="Sesli mesaj">
      <AudioPlayer class="lab-voice" item={{ src: "/media/voice.wav", title: "Deniz", duration: 6 }} virtual variant="voice" peaks={[0.2, 0.9, 0.5, 0.7, 0.3, 0.8]}
        bind:unheard={$fresh} rates={[1, 2]} duck={{ level: 0.3, fade: 200 }} waveform={false} cover={false} />
      <small class="lab-fresh">{() => ($fresh ? "yeni" : "dinlendi")}</small>
    </Card>

    {/* 3. An audiobook (variant="audiobook").
        - bind:bookmarks: a list of { time, note } the "add bookmark" button appends to; your state stays the source of truth.
        - rewind={10}: after the sleep timer stopped it, the next play steps back 10 seconds.
        - book: a key under which speed and position are remembered per book. */}
    <Card title="Sesli kitap">
      <AudioPlayer class="lab-book" item={BOOK} virtual variant="audiobook" bind:bookmarks={$marks} rewind={10} book="lab-book" />
    </Card>

    {/* 4. Small variations in one row.
        - player={shared}: use a player you created; `meta` replaces the title and artist block with your own node.
        - src + readTags: only a file; the title, artist and cover are read from the file's tags. size="s" and
          cover="..." choose the widget size and its cover.
        - gapless: the next track starts without a pause.
        - sticky="lab": the mini look is docked in its own layer outside the page, keyed by "lab", so it keeps playing
          across route changes. onClose runs when the user closes it. */}
    <div sx={{ flex: ["row", "wrap"], gap: 3 }}>
      <AudioPlayer class="lab-shared" player={shared} variant="compact" meta={<strong class="lab-meta">Paylaşılan oynatıcı</strong>} />
      <AudioPlayer class="lab-src" src="/media/track-c.wav" readTags virtual variant="widget" size="s" cover="/media/cover-3.jpg" />
      <AudioPlayer class="lab-gapless" items={TRACKS} virtual gapless variant="island" />
      <AudioPlayer class="lab-dock" items={TRACKS} virtual variant="mini" sticky="lab" onClose={() => { $log = "kapandı" }} />
    </div>
  </div>
}
