import { TranscriptView } from "march/player"
import { mediaPlayer } from "march/av"
import { Button, Card } from "march/ui"

// TranscriptViewLab: every TranscriptView prop in one place, so you can see what each one changes and copy the line you
// need. TranscriptView shows the whole text of a recording, grouped into paragraphs by speaker, with a highlight that
// follows the speech, search, export and optional word glosses. Use it for meetings, interviews, podcasts and language
// practice; for lines synced to music use LyricsView.
//
// Props shown below: track, src, lang, player, time, onSeek, speakers, avatars, timestamps, follow, highlight, search,
// query (bind), tools, filename, onExport, virtualize, gap, onWord, dictionary, hints, targetLang, speak, sayButton,
// motion, labels, class.
// A tiny dictionary for the glosses: lowercase Turkish word to its English meaning.
const GLOSS: Record<string, string> = { merhaba: "hello", hoş: "nice", bugün: "today", peki: "okay" }
// Builds one word with its start and end time (seconds); the highlight moves word to word through these.
const w = (start: number, end: number, text: string) => ({ start, end, text })
// The recording: four cues by two speakers (S0, S1). Only the first cue has word times, so only it gets the word-level
// highlight; the others highlight as a paragraph.
const TRACK = { lang: "tr", format: "whisper", cues: [
  { start: 0, end: 2, text: "Merhaba ve hoş geldiniz.", speaker: "S0", words: [w(0, 0.6, "Merhaba "), w(0.6, 0.8, "ve "), w(0.8, 1.2, "hoş "), w(1.2, 2, "geldiniz.")] },
  { start: 2.2, end: 4, text: "Bugün İstanbul'u konuşuyoruz.", speaker: "S0" },
  { start: 4.5, end: 6, text: "Ben de istanbul'u çok severim.", speaker: "S1" },
  { start: 10, end: 11, text: "Peki.", speaker: "S1" },
] }
// 400 generated cues for the virtualized example.
const LONG = { lang: "tr", cues: Array.from({ length: 400 }, (_, i) => ({ start: i * 4, end: i * 4 + 3, text: `${i + 1}. satır: uzun bir kaydın parçası.`, speaker: i % 2 ? "A" : "B" })) }

export function TranscriptViewLab() {
  // Reactive state: $t is the playing time in seconds (the view reads it through `time`) and $q is the search text (bound
  // with bind:query). The others record the last event of each callback so the page, and the tests, can show them.
  let $t = 0.7
  let $q = ""
  let $seeked = "—"
  let $exported = "—"
  let $word = "—"
  let $said = "—"
  // A player with no media element (null) and a fake 12 s length, used by the second example.
  const player = mediaPlayer(null, { duration: 12 })
  return <div sx={{ flex: "col", gap: 3 }}>
    {/* Controls and event log: move the time to 5 s, fill the search box, and four readouts for onSeek, onWord, onExport and
        speak. The lab-* classes are hooks for the tests. */}
    <div sx={{ flex: ["row", "wrap"], gap: 2 }}>
      <Button class="lab-later" size="sm" on:click={() => { $t = 5 }}>5. saniye</Button>
      <Button class="lab-find" size="sm" variant="ghost" on:click={() => { $q = "istanbul" }}>“istanbul” ara</Button>
      <span class="lab-seek">Sarıldı: {$seeked}</span>
      <span class="lab-word">Kelime: {$word}</span>
      <span class="lab-export">Dışa: {$exported}</span>
      <span class="lab-said">Okunan: {$said}</span>
    </div>
    {/* 1. The full view.
        - track + lang: the cues and their language. time + onSeek: the clock and the handler for clicking a word or
          timestamp (here the clock jumps and we log the second).
        - speakers: display name, avatar picture or color per speaker id; avatars and timestamps show them. follow keeps
          the current paragraph in view until the reader scrolls away.
        - highlight="word" marks the spoken word (cues without word times fall back to the paragraph).
        - search shows the search box; bind:query links its text to $q. Search folds Turkish letters, so one spelling
          matches the other.
        - tools lists the toolbar actions (copy, SRT, WebVTT, text, JSON), filename names the download, and onExport
          reports what was exported.
        - onWord reports a clicked word. dictionary returns a gloss for a word (or null), hints="inline" puts it above
          the word as ruby text, targetLang is the language of the gloss.
        - speak reads a paragraph aloud (here it only records the text; by default the system voice speaks) and
          sayButton shows the button for it.
        - gap={2} starts a new paragraph after a 2 s pause. motion keeps the highlight glide on.
        - labels replaces built-in texts; style sets the height variable so the view scrolls. */}
    <TranscriptView class="lab-main" track={TRACK} lang="tr" time={$t} onSeek={(s: number) => { $t = s; $seeked = String(s) }}
      speakers={{ S0: { name: "Mert", avatar: "/media/cover-1.jpg" }, S1: { name: "Ece", color: "brand-pink" } }} avatars timestamps follow
      highlight="word" search bind:query={$q} tools={["copy", "srt", "vtt", "txt", "json"]} filename="lab"
      onExport={(f: string, text: string) => { $exported = `${f} · ${text.length} karakter` }} onWord={(x: string) => { $word = x }}
      dictionary={(word: string) => (GLOSS[word.toLocaleLowerCase("tr")] ? { gloss: GLOSS[word.toLocaleLowerCase("tr")]! } : null)} hints="inline" targetLang="en"
      speak={(text: string) => { $said = text }} sayButton
      gap={2} motion labels={{ search: "Bul", matches: "{0} / {1}", none: "Hiç yok", back: "Ana ana dön", region: "Lab dökümü", say: "Oku" }} style={{ "--m-tr-height": "18rem" }} />
    <div sx={{ cols: 2, gap: 2 }}>
      {/* 2. With a player and only the paragraph highlight: player supplies the time and the seeking, so no time or onSeek.
          Speakers, avatars, tools, search and follow are all off. */}
      <Card title="Oynatıcıyla, yalnız paragraf">
        <TranscriptView class="lab-player" player={player} track={TRACK} highlight="paragraph" speakers={false} avatars={false} tools={false} search={false} follow={false} />
      </Card>
      {/* 3. From a file: src loads a WebVTT file. highlight={false}, timestamps={false} and motion={false} leave the
          calmest view, and tools keeps only the copy button. */}
      <Card title="Dosyadan, vurgusuz, hareketsiz">
        <TranscriptView class="lab-src" src="/media/podcast-1.vtt" highlight={false} timestamps={false} motion={false} tools={["copy"]} />
      </Card>
    </div>
    {/* 4. A long recording: virtualize={300} draws only the visible paragraphs once there are 300 or more cues. */}
    <Card title="400 satır: sanal liste">
      <TranscriptView class="lab-long" track={LONG} time={0} virtualize={300} tools={false} />
    </Card>
  </div>
}
