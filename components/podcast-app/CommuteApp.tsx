import { PodcastApp, type PodcastView } from "march/player"
import type { PodcastFeed, PodcastEpisode } from "march/av/podcast"
import { Button, Card } from "march/ui"

// CommuteApp: a small podcast app for the bus ride. The user follows shows by typing a feed address, unfollows from a
// show's page, sees which episodes are new, which are played and which are half-way, downloads an episode for later
// and picks up each one where it was left. The app does not own your list: you keep the subscriptions, and the app
// calls you when the list should change. Here the "internet" is a function that answers with ready-made shows, so the
// example runs without a network; in a real app loadFeed asks your server (most podcast hosts allow no direct browser
// requests, so a proxy of yours is needed).
// Use this pattern for a real subscriptions screen: your state, the app's pages.

// One episode of a sample show. Every episode reuses the example audio; the transcripts and chapters come with it.
function episode(id: string, n: number, title: string, daysAgo: number): PodcastEpisode {
  return {
    id, title, notes: `Bölüm ${n}. 0:20 civarında konuya giriyoruz.`, published: Date.now() - daysAgo * 86_400_000, duration: 64,
    enclosure: { url: `/media/podcast-${(n % 2) + 1}.wav`, type: "audio/wav" }, alternates: [], persons: [], soundbites: [],
    transcripts: [{ url: `/media/podcast-${(n % 2) + 1}.vtt`, type: "text/vtt", lang: "tr" }],
    chapters: [{ start: 0, title: "Giriş" }, { start: 20, title: "Konu" }],
  }
}
// The "directory": the addresses the example understands. A real loadFeed would fetch and parse the address.
const DIRECTORY: Record<string, PodcastFeed> = {
  "https://merak.example/feed.xml": {
    url: "https://merak.example/feed.xml", format: "rss", title: "Merak Podcast", author: "Ayşe Demir", categories: ["Bilim"], image: "/media/cover-4.jpg",
    description: "Sesin ardındaki merak.", funding: [], persons: [],
    episodes: [episode("m3", 3, "Müzik ve matematik", 2), episode("m2", 2, "Yankı neden olur?", 9), episode("m1", 1, "Ses nasıl yolculuk eder?", 40)],
  },
  "https://kiyi.example/feed.xml": {
    url: "https://kiyi.example/feed.xml", format: "rss", title: "Kıyıdaki Sesler", author: "Selin Yıldız", categories: ["Toplum"], image: "/media/cover-2.jpg",
    description: "İstanbul kıyılarından sesler.", funding: [], persons: [],
    episodes: [episode("k2", 2, "Vapur düdükleri", 5), episode("k1", 1, "Balıkçılar", 30)],
  },
}

export function CommuteApp() {
  // The followed shows: the app shows whatever is in this list. It starts with one show.
  let $subs: PodcastFeed[] = [DIRECTORY["https://merak.example/feed.xml"]!]
  // The ids of played episodes; bind:played keeps them here, so the line under the app can count them.
  let $played: string[] = []
  // The last page and the last episode that started, for the status line.
  let $page = "shows"
  let $now = ""
  return <Card sx={{ flex: "col", gap: 3 }} style={{ maxWidth: "36rem" }}>
    {/* feeds is the list. loadFeed answers an address typed into the "follow" field (a rejected promise shows the error
        text with a retry). onSubscribe receives the loaded show: add it to your list. onUnsubscribe is called by the
        "Unfollow" button on a show page: remove it. Giving onSubscribe is what shows the address field.
        newDays says how long an unplayed episode stays "New". sort and filter set the first order and filter of a show's
        list; the user changes them with the switches. resume starts an episode where it stopped; rememberSpeed keeps the
        playback speed per show.
        download is a slot: a node or a function of (item, episode) shown on each row, the episode page and the mini
        player; here a plain button stands in for an offline control. onNavigate and onPlay report what the user does. */}
    <PodcastApp feeds={$subs} bind:played={$played} newDays={14} sort="newest" filter="all" resume rememberSpeed storageKey="example.commute"
      loadFeed={async (url: string) => { const f = DIRECTORY[url.trim()]; if (!f) throw new Error("bulunamadı"); return f }}
      onSubscribe={(f: PodcastFeed) => { if (!$subs.some((s) => s.url === f.url)) $subs = [...$subs, f] }}
      onUnsubscribe={(f: PodcastFeed) => { $subs = $subs.filter((s) => s.url !== f.url) }}
      download={(_item: unknown, ep: PodcastEpisode) => <Button size="sm" variant="ghost" class="commute-dl" aria-label={`${ep.title} indir`}>İndir</Button>}
      onNavigate={(v: PodcastView) => { $page = v.page }} onPlay={(ep: PodcastEpisode, f: PodcastFeed) => { $now = `${f.title}: ${ep.title}` }} />
    {/* A status line from the app's callbacks and bindings. */}
    <small>{() => `${$subs.length} program · ${$played.length} dinlenen · sayfa: ${$page}${$now ? ` · şimdi: ${$now}` : ""}`}</small>
  </Card>
}
