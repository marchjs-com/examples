import { Playlist, PlayButton, type PlaylistApi, type PlaylistRowContext } from "march/player"
import { mediaPlayer, queue, type MediaItem } from "march/av"
import { Button, Card } from "march/ui"

// PlaylistLab: every Playlist prop in one place, so you can see what each one changes and copy the line you need.
// Playlist is the queue of a music or podcast player: rows with cover, title, artist and length, the playing row marked,
// and a header with shuffle, repeat, A-B loop, spaced repeat, sleep timer, crossfade and gapless. Use it for any
// "what plays next" list; for a single track use AudioPlayer, for a transcript use TranscriptView.
//
// Props shown below: queue, player, items / index / playing / shuffle / repeat (a plain list, with bind), crossfade,
// curve, gapless, repeatEach, cues, repeatCount, repeatGap, repeatOptions, sleepOptions, crossfadeOptions, connect,
// controls, sections, playedOpen, virtualize, estimate, follow, undo, header, actions, title, summary, row, cover,
// equalizer, progress, tools, swipe, empty, labels, icons, motion, onPlay, onRemove, onReorder, onReady, readonly,
// disabled, class.
// A track is a MediaItem: a file (`src`) with optional title, artist, cover and duration. The handle onReady gives is a
// PlaylistApi; the "Sonraki" (next) button below needs only its index(), items() and play().
type Track = MediaItem
type Api = PlaylistApi
// Four sample tracks; the media files ship with the IDE. `duration` (seconds) feeds the summary and the progress line.
const TRACKS: Track[] = [
  { src: "/media/track-a.wav", title: "Sabah Kahvesi", artist: "Mavi Kuşlar", cover: "/media/cover-1.jpg", duration: 42 },
  { src: "/media/track-b.wav", title: "Vapur Düdüğü", artist: "Kadıköy Üçlüsü", cover: "/media/cover-2.jpg", duration: 37 },
  { src: "/media/track-c.wav", title: "Gece Treni", artist: "Ada Sesleri", cover: "/media/cover-3.jpg", duration: 51 },
  { src: "/media/podcast-1.wav", title: "Merak · Bölüm 1", artist: "Merak Podcast", cover: "/media/cover-4.jpg", duration: 64 },
]
// Timed text lines (start and end in seconds) for "repeat each line n times", used by the cues prop below.
const CUES = [{ start: 0, end: 4, text: "Merhaba!" }, { start: 4, end: 9, text: "Nasılsın?" }]

export function PlaylistLab() {
  // A player with no media element (null) and a fake 42 s duration, so the lab runs without audio. A queue holds the
  // tracks and starts on the second one; the Playlist drives both.
  const player = mediaPlayer(null, { duration: 42 })
  const q = queue(TRACKS, { start: 1 })
  // Reactive state for the bind: props: crossfade length, fade curve, gapless, repeat-each-item count, repeat-each-line
  // count, the event log, the plain list's current index and items, shuffle, repeat mode, and the handle from onReady.
  let $fade = 0
  let $curve = "equal-power"
  let $gapless = false
  let $each = 1
  let $lines = 1
  let $log = ""
  let $lesson = 0
  let $lessons = TRACKS.slice(0, 3)
  let $shuffle = false
  let $repeat = "off"
  let $api: Api | null = null
  // A 40-row list for the virtualized example.
  const many = Array.from({ length: 40 }, (_, i) => ({ ...TRACKS[i % 4]!, title: `Parça ${i + 1}` }))
  return <div sx={{ flex: "col", gap: 3 }}>
    {/* Outside controls: a PlayButton bound to the same player, and a "Sonraki" button that uses the onReady handle to
        play the next index, wrapping around. The log line shows the last list event. */}
    <div sx={{ flex: ["row", "wrap", "center"], gap: 2 }}>
      <PlayButton player={player} size="sm" />
      <Button class="lab-next" size="sm" variant="ghost" on:click={() => $api?.play(($api.index() + 1) % $api.items().length)}>Sonraki</Button>
      <small class="lab-log">{() => $log}</small>
    </div>
    <Card class="lab-queue">
      {/* 1. A queue-backed list with everything on.
          - queue / player / connect: the list shows the queue and, with connect, plays the queue's items on the player.
          - bind:crossfade, bind:curve, bind:gapless: the header's crossfade menu and gapless toggle write into your
            state; crossfadeOptions lists the lengths offered. bind:repeatEach / bind:repeatCount with cues and
            repeatGap (s) / repeatOptions drive spaced repeat (each item or each text line n times). sleepOptions are
            the sleep-timer minutes.
          - playedOpen keeps the "Played" section expanded; follow scrolls the current row into view; undo shows the
            Undo toast after a removal.
          - title / summary / actions fill the header: a string, a function (count, seconds), and your own node.
          - equalizer, progress, tools, swipe, motion switch the optional row parts and gestures on.
          - labels renames texts (removed is a function that gets the title); icons swaps an icon.
          - onPlay / onRemove / onReorder / onReady report events; class is the wrapper hook the tests use. */}
      <Playlist queue={q} player={player} connect bind:crossfade={$fade} bind:curve={$curve} bind:gapless={$gapless}
        bind:repeatEach={$each} cues={CUES} bind:repeatCount={$lines} repeatGap={0.5} repeatOptions={[2, 4]}
        sleepOptions={[1, 10]} crossfadeOptions={[0, 2, 8]} playedOpen follow undo
        title="Laboratuvar sırası" summary={(n: number, s: number) => `${n} parça, ${Math.round(s)} sn`}
        actions={<Button size="sm" variant="ghost" class="lab-clear" on:click={() => q.set([])}>Temizle</Button>}
        equalizer progress tools swipe motion
        labels={{ upNext: "Sırada", played: "Çaldı", shuffle: "Karışık çal", removed: (t: string) => `${t} çıktı`, undo: "Geri getir" }}
        icons={{ sleep: "😴" }}
        onPlay={(it: Track) => { $log = `çalıyor: ${it.title}` }} onRemove={(it: Track) => { $log = `çıktı: ${it.title}` }}
        onReorder={(a: number, b: number) => { $log = `taşındı: ${a} → ${b}` }} onReady={(a: Api) => { $api = a }} class="lab-main" />
    </Card>
    <Card class="lab-plain">
      {/* 2. A plain list: no queue, bind:items / bind:index / bind:shuffle / bind:repeat keep your own state in step.
          controls shows only shuffle and repeat, sections={false} drops the "Up next" split, undo={false} removes the
          toast, title={false} removes the title. cover and row are slots: a one-letter cover and a whole custom row
          (ctx.current() says if this row plays). empty is what shows when the list has no items. */}
      <Playlist bind:items={$lessons} bind:index={$lesson} playing bind:shuffle={$shuffle} bind:repeat={$repeat}
        controls={["shuffle", "repeat"]} sections={false} undo={false} title={false} cover={(it: Track) => <span>{(it.title ?? "").slice(0, 1)}</span>}
        row={(it: Track, ctx: PlaylistRowContext) => <span class="lab-row">{() => `${ctx.current() ? "▶ " : ""}${it.title}`}</span>}
        empty={<p class="lab-empty">Liste boş</p>} />
      {/* The state line the tests read: item count, shuffle flag and repeat mode. */}
      <small class="lab-state">{() => `${$lessons.length} ders · ${$shuffle ? "karışık" : "sırayla"} · ${$repeat}`}</small>
    </Card>
    <div sx={{ flex: ["row", "wrap"], gap: 3 }}>
      {/* 3. A long list: virtualize={20} renders only the rows in view once there are 20 or more items, estimate is the
          expected row height in px for scroll sizing, and header / equalizer / progress are switched off. */}
      <Card class="lab-virtual"><Playlist items={many} index={0} virtualize={20} estimate={56} header={false} equalizer={false} progress={false} /></Card>
      <Card class="lab-locked">
        {/* 4. A locked list: readonly and disabled stop reordering, removal and playing; controls={false} hides the
            header tools; header as a function replaces the whole header with your node (it receives the api). */}
        <Playlist items={TRACKS} index={2} readonly disabled controls={false} header={(a: Api) => <strong>{() => `${a.items().length} parça (kilitli)`}</strong>} />
      </Card>
    </div>
    {/* Shows the bound crossfade, curve, gapless and repeat counts, so you can see the header controls write back. */}
    <small>{() => `crossfade ${$fade} sn (${$curve}) · gapless ${$gapless ? "açık" : "kapalı"} · her öğe ${$each}× · her satır ${$lines}×`}</small>
  </div>
}
