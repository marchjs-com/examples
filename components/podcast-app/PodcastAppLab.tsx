import { PodcastApp, type PodcastView } from "march/player"
import { mediaPlayer } from "march/av"
import { parseFeed, type PodcastFeed, type PodcastEpisode } from "march/av/podcast"
import { Button, Card } from "march/ui"

// PodcastAppLab: every PodcastApp prop in one place, so you can see what each one changes and copy the line you need.
// PodcastApp is a whole podcast app over feeds you give it: a library of shows, a show page (sort, filter, search),
// an episode page (show notes, chapters, transcript, people), an up-next queue and a mini player. Use it when you want
// a ready podcast screen; for one audio file use AudioPlayer, for a queue alone use Playlist.
//
// Props shown below: feeds, loadFeed, player, virtual, view, onNavigate, addFeed, onSubscribe, onUnsubscribe, onPlay,
// played (bind), storageKey, resume, rememberSpeed, newDays, sort, filter, search, sorting, filtering, transcript,
// chapters, timestamps, download, row, notes, miniPlayer, header, motion, animations, labels, class.
// A feed is a PodcastFeed: the object parseFeed (march/av/podcast) returns for RSS / Atom text; the app takes parsed
// feeds or feed URLs (strings, loaded with loadFeed).

// A small RSS text, parsed with the engine's own reader. Dates are fixed, so the lab does not depend on the day it runs:
// newDays below is large, which makes every episode "New".
const RSS = `<?xml version="1.0"?>
<rss version="2.0" xmlns:itunes="http://www.itunes.com/dtds/podcast-1.0.dtd"><channel>
  <title>Lab Radyosu</title><description>Deneme programı</description><itunes:author>Lab Ekibi</itunes:author><itunes:image href="/media/cover-1.jpg"/>
  <item><title>Birinci bölüm</title><guid>lab-1</guid><pubDate>Mon, 02 Nov 2026 08:00:00 +0300</pubDate><enclosure url="/media/podcast-1.wav" type="audio/wav"/>
    <itunes:duration>64</itunes:duration><description>Notlar. 0:20 konu, 0:45 kapanış.</description></item>
  <item><title>İkinci bölüm</title><guid>lab-2</guid><pubDate>Mon, 09 Nov 2026 08:00:00 +0300</pubDate><enclosure url="/media/podcast-2.wav" type="audio/wav"/>
    <itunes:duration>64</itunes:duration><description>İkinci bölümün notları.</description></item>
  <item><title>Üçüncü bölüm</title><guid>lab-3</guid><pubDate>Mon, 16 Nov 2026 08:00:00 +0300</pubDate><enclosure url="/media/podcast-1.wav" type="audio/wav"/>
    <itunes:duration>64</itunes:duration><description>Üçüncü bölümün notları.</description></item>
</channel></rss>`
const LAB = parseFeed(RSS, "/media/lab.xml")
// A second show written by hand: only the fields the app needs. A feed written by hand needs `url` (its key) too.
const OTHER: PodcastFeed = {
  url: "/media/diger.xml", format: "rss", title: "Diğer Program", author: "Ada", description: "Elle yazılmış.", categories: [], funding: [], persons: [], image: "/media/cover-2.jpg",
  episodes: [{ id: "d-1", title: "Tek bölüm", notes: "Elle yazılmış bölüm.", duration: 64, published: Date.parse("2026-11-20"), enclosure: { url: "/media/podcast-2.wav" },
    alternates: [], transcripts: [], persons: [], soundbites: [], chapters: [{ start: 0, title: "Başlangıç" }, { start: 30, title: "Son" }] }],
}

export function PodcastAppLab() {
  // A player with no media element (null) so the lab runs without audio; the app drives it. Reactive state: the played
  // ids (bind:played), the follow list, the page, and the last started episode.
  const player = mediaPlayer(null, { manager: false, duration: 64 })
  let $played: string[] = []
  let $subs: (PodcastFeed | string)[] = [LAB, OTHER]
  let $page = "shows"
  let $log = ""
  return <div sx={{ flex: "col", gap: 3 }}>
    <small class="lab-state">{() => `${$subs.length} program · ${$played.length} dinlenen · ${$page}`}</small>
    <small class="lab-log">{() => $log}</small>
    <Card class="lab-main">
      {/* 1. The full app on the shared player.
          - feeds: parsed feeds (or URL strings, loaded with loadFeed). player: the app's own player; virtual is for the
            case with no player prop and no <audio> element.
          - bind:played: the played episode ids go to your state. storageKey keeps played marks and per-show speeds in
            local storage under that key; resume={false} starts every episode from zero; rememberSpeed={false} turns the
            per-show speed off; newDays is how many days an unplayed episode stays "New" (large here: all are new).
          - addFeed shows the feed-address field, onSubscribe receives the loaded show, onUnsubscribe is the show page's
            "Unfollow" button; you change your list yourself. loadFeed is your loader, here a function with no network.
          - onNavigate / onPlay report the page and the started episode.
          - download is a slot shown on rows, the episode page and the mini player.
          - labels renames texts (region names the app for screen readers); class is the hook the tests use. */}
      <PodcastApp feeds={$subs} player={player} virtual bind:played={$played} storageKey="example.lab" resume={false} rememberSpeed={false} newDays={100000}
        addFeed loadFeed={async (u: string) => ({ ...OTHER, url: u, title: `Yeni: ${u}` })}
        onSubscribe={(f: PodcastFeed) => { $subs = [...$subs, f] }} onUnsubscribe={(f: PodcastFeed) => { $subs = $subs.filter((s) => s !== f && (s as PodcastFeed).url !== f.url) }}
        onNavigate={(v: PodcastView) => { $page = v.page }} onPlay={(e: PodcastEpisode) => { $log = `çalıyor: ${e.title}` }}
        download={(_i: unknown, e: PodcastEpisode) => <Button size="sm" variant="ghost" class="lab-dl">{`indir: ${e.title}`}</Button>}
        labels={{ region: "Lab podcast", library: "Kitaplık" }} class="lab-app" />
    </Card>
    <Card class="lab-show">
      {/* 2. One show page, trimmed down.
          - view opens the app on that show (feed is the show's url). sort and filter are the first order and filter.
          - search, sorting and filtering switch the three list controls off; transcript, chapters and timestamps the
            three episode-page parts; header={false} removes the top bar, miniPlayer={false} the bottom player, and
            motion={false} / animations={{ page: false }} keep the pages still.
          - row replaces an episode row with your node (state: episode, isNew(), played(), current(), play(), open()).
          - notes replaces the show notes renderer. */}
      <PodcastApp feeds={[LAB]} virtual view={{ page: "show", feed: LAB.url! }} sort="oldest" filter="all" search={false} sorting={false} filtering={false}
        transcript={false} chapters={false} timestamps={false} header={false} miniPlayer={false} motion={false} animations={{ page: false }}
        storageKey="example.lab2" resume={false} newDays={0} class="lab-trim"
        row={(s: { episode: PodcastEpisode; played: () => boolean; play: () => void }) => <Button size="sm" variant="ghost" class="lab-row" on:click={() => s.play()}>{() => `${s.played() ? "✓ " : ""}${s.episode.title}`}</Button>}
        notes={(s: { episode: PodcastEpisode }) => <p class="lab-notes">{s.episode.title}</p>} />
    </Card>
    <Card class="lab-custom">
      {/* 3. A custom header and a mini player with props. header as a function gets { view, go, back }: view() is the
          current page, go(page) navigates and back() steps back. miniPlayer takes AudioPlayer props (theme "cover"). */}
      <PodcastApp feeds={[OTHER]} virtual miniPlayer={{ theme: "cover" }} storageKey="example.lab3" resume={false}
        header={(a: { view: () => PodcastView; go: (v: PodcastView) => void; back: () => void }) =>
          <div class="lab-head"><Button size="sm" class="lab-back" on:click={() => a.back()}>geri</Button><strong class="lab-page">{() => a.view().page}</strong></div>} />
    </Card>
  </div>
}
