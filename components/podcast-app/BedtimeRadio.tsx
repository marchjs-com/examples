import { PodcastApp } from "march/player"
import type { PodcastFeed } from "march/av/podcast"
import { Card } from "march/ui"

// BedtimeRadio: a one-show "bedtime story" player. There is no library and no top bar: the app opens straight on one
// episode page, with the story text (the transcript) and the story parts (chapters) under the cover, and a mini player
// that takes its colors from the cover. Nothing is fetched: the show is a plain object, the audio ships with the IDE.
// Use this pattern when your page promotes one show or one episode and the visitor should only press play.

// A feed is the same object march/av/podcast's parseFeed returns for an RSS file; here it is written by hand.
// `url` is the show's key (the app asks for it when it opens a page), `transcripts` points to a WebVTT file, and
// `chapters` are written in the episode (start in seconds, a title and an optional picture).
const SHOW: PodcastFeed = {
  url: "/media/uyku-masali.xml", format: "rss", title: "Uyku Masalı", author: "Ayşe Demir", language: "tr",
  description: "Her gece beş dakikalık, yavaş bir masal.", categories: ["Çocuk"], image: "/media/cover-3.jpg", funding: [], persons: [],
  episodes: [{
    id: "masal-1", title: "Ay'a yürüyen vapur", notes: "Bu gece vapur gökyüzüne çıkıyor.\n\n- 0:20 Vapur kalkar\n- 0:45 Ay görünür", summary: "Kısa bir masal.",
    published: Date.now() - 86_400_000, duration: 64, image: "/media/cover-3.jpg", enclosure: { url: "/media/podcast-1.wav", type: "audio/wav" },
    alternates: [], persons: [{ name: "Ayşe Demir", role: "Anlatıcı" }], soundbites: [],
    transcripts: [{ url: "/media/podcast-1.vtt", type: "text/vtt", lang: "tr" }],
    chapters: [{ start: 0, title: "Liman" }, { start: 20, title: "Vapur kalkar" }, { start: 45, title: "Ay görünür" }],
  }],
}

export function BedtimeRadio() {
  return <Card style={{ maxWidth: "34rem" }}>
    {/* feeds takes parsed shows. view opens the app on that show's episode page (feed is the show's url, episode is the
        episode id). header={false} removes the Library / Up next bar and the back button, so the visitor stays on the page.
        miniPlayer passes AudioPlayer props: theme "cover" paints the bar with the cover's colors. resume={false} starts
        every visit from the beginning of the story, and storageKey keeps this example's marks apart from other apps. */}
    <PodcastApp feeds={[SHOW]} view={{ page: "episode", feed: SHOW.url!, episode: "masal-1" }} header={false}
      miniPlayer={{ theme: "cover" }} resume={false} storageKey="example.bedtime" />
  </Card>
}
