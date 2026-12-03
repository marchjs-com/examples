import { LyricsView, syllables } from "march/player"
import { Button, Card, Segmented } from "march/ui"
import { onFrame } from "march/motion"
import { onCleanup } from "march"
import type { Cue, CueTrack } from "march/captions"

// LyricsViewLab: every LyricsView prop in one place, so you can see what each one changes and copy the line you need.
// LyricsView shows synced lyrics: the line being sung sits in the middle, sung lines dim, the next ones wait a little
// dimmer, and a click on a line seeks there. Use it for songs, karaoke and any text that follows a clock; for a full
// recording with speakers and search use TranscriptView, for one caption on a video use CaptionOverlay.
//
// Props shown below: track / text / src, time + onSeek, onLine, onLoad, look, animation (a name or a function),
// lineIn, wordIn, motion, beat, speakers (a duet), background vocals, translation, romanization, syllabify, lang, breaks,
// breakGap, plain, size, contrast, announce, resume, backChip, labels, class / style. The lyrics are our own.
// The lyrics as a CueTrack. Each cue has start / end seconds and text; optional fields add a speaker, a translation, a
// romanization, word times (first cue only), a language, and a kind ("background" vocal or "instrumental" break).
const TRACK: CueTrack = {
  lang: "tr",
  cues: [
    { start: 0.5, end: 4, text: "Rüzgâr kapıyı çalar", speaker: "A", translation: "The wind knocks on the door",
      words: [{ start: 0.5, end: 1.2, text: "Rüzgâr " }, { start: 1.2, end: 1.9, text: "kapıyı " }, { start: 1.9, end: 2.6, text: "çalar" }] },
    { start: 4, end: 8, text: "Ben açarım, sen gülersin", speaker: "B", translation: "I open it, you smile" },
    { start: 5.5, end: 7.5, text: "(gülersin)", kind: "background" },
    { start: 8, end: 14, text: "", kind: "instrumental" },
    { start: 14, end: 18, text: "雨のあと", speaker: "C", lang: "ja", romanized: "ame no ato", translation: "Yağmurdan sonra" },
    { start: 18, end: 22, text: "Çatıda iki serçe", speaker: "A", translation: "Two sparrows on the roof" },
  ],
}
// Text with no times: LyricsView renders it as a static list (nothing is sung).
const PLAIN_TEXT = "Bu satırların zamanı yok\nO yüzden sabit bir liste olurlar"
// Timed text in LRC form, to show the `text` prop: LyricsView detects the format and parses it.
const LRC = "[00:00.50]Sayfa açıldı\n[00:03.00]Sözler geldi"

export function LyricsViewLab() {
  // Reactive state: $t is the song clock in seconds (every view reads it), $on says whether the clock runs, $look is the
  // chosen layout, $line the index reported by onLine, and $loaded the format reported by onLoad.
  let $t = 1
  let $on = false
  let $look = "stage"
  let $line = -1
  let $loaded = ""
  // A frame loop plays the song: while $on, add the frame time (ms to s) and loop after 23 seconds. onCleanup stops it
  // when the lab is removed.
  onCleanup(onFrame((_now, dt) => { if ($on) $t = ($t + dt / 1000) % 23 }))
  // The beat accessor: a value from 1 down to 0 twice a second while playing (a cubic fall-off), 0 when paused. LyricsView
  // uses it to pulse the current line on the music's beat.
  const beat = () => { const ph = ($t * 2) % 1; return $on ? (1 - ph) ** 3 : 0 }
  // My own line animation: instead of letters, the whole line slides sideways while it is current. A line animation gets
  // the text element, and returns a handle whose stop() undoes the effect when the line is left.
  const slide = (el: HTMLElement) => { el.style.translate = "0.3em 0"; return { stop: () => { el.style.translate = "" } } }
  // What onSeek calls when the user clicks a line: jump the clock there.
  const seek = (s: number) => { $t = s }
  return <div sx={{ flex: "col", gap: 3 }}>
    {/* The controls: play / pause the clock, jump to the Japanese line (15 s), pick a layout, and two readouts, the
        current line index and the syllables of a Turkish sentence. The lab-* classes are hooks for the tests. */}
    <div sx={{ flex: ["row", "wrap", "center"], gap: 2 }}>
      <Button class="lab-play" size="sm" on:click={() => { $on = !$on }}>{() => ($on ? "Duraklat" : "Çal")}</Button>
      <Button class="lab-jump" size="sm" variant="ghost" on:click={() => { $t = 15 }}>Japonca satıra git</Button>
      <Segmented size="sm" bind:value={$look} aria-label="Görünüm" options={[{ value: "stage", label: "sahne" }, { value: "scroll", label: "blok" }, { value: "single", label: "tek" }, { value: "strip", label: "şerit" }]} />
      <span class="lab-line">{() => `satır ${$line}`}</span>
      <span class="lab-syl">{syllables("Üsküdar'a gider iken").join("·")}</span>
    </div>
    {/* 1. Everything on one view.
        - track + time + onSeek: the lyrics, the clock accessor and the click-to-seek handler. onLine(cue, index) fires
          when the sung line changes.
        - look: the layout ("stage", "scroll", "single", "strip"); a function, so the Segmented above changes it live.
        - animation="fill" fills each word as it is sung; wordIn="pop" and lineIn="rise" are the entrance of a word and
          of a line; beat adds the pulse; motion (on by default) can be turned off.
        - breaks="countdown" shows a ring counting down through an instrumental break, and breakGap={5} also adds a
          break for any gap of 5 seconds or more between lines.
        - speakers: a duet. Each id maps to a color token and a side (start, end or center); the background vocal row
          is drawn smaller on its own.
        - translation / romanization show those lines under each cue; size picks the text size.
        - announce={2000}: the polite live region speaks the new line at most every 2 s. resume={4000}: after the reader
          scrolls away, the view returns to the sung line after 4 s (or by the back chip).
        - labels replaces every built-in text (back chip, list name, break text, empty, loading and error messages).
        - class and style: the hook for tests and a fixed height so the view scrolls. */}
    <Card title="Düet, arka vokal, çeviri, okunuş, geri sayım">
      <LyricsView class="lab-main" track={TRACK} time={() => $t} onSeek={seek} onLine={(_c: Cue | null, i: number) => { $line = i }}
        look={() => $look as "stage"} animation="fill" wordIn="pop" lineIn="rise" beat={beat} breaks="countdown" breakGap={5}
        speakers={{ A: { color: "brand-pink" }, B: { color: "brand-blue", side: "end" }, C: { color: "brand-purple", side: "center" } }}
        translation romanization size="md" announce={2000} resume={4000}
        labels={{ back: "Şarkıya dön", list: "Rüzgâr şarkısının sözleri", instrumental: "Müzik arası", empty: "Söz yok", loading: "Yükleniyor", error: "Olmadı" }}
        style={{ height: "20rem" }} />
    </Card>
    <div sx={{ grid: [2, "md"], gap: 3 }}>
      {/* 2. animation="drum": lines sit on a 3D wheel. backChip replaces the "back to now" chip with your own node. */}
      <Card title="3B çark, kendi çipim">
        <LyricsView class="lab-drum" track={TRACK} time={() => $t} onSeek={seek} animation="drum" backChip={<Button size="sm">Şimdi</Button>} style={{ height: "12rem" }} />
      </Card>
      {/* 3. Your own animation: animation takes the function `slide` above. lineIn / wordIn off, syllabify={false} (no
          spreading of a line over syllables) and lang="tr" (the language used for syllables and line breaks) keep it
          simple; look="single" shows one line. */}
      <Card title="Kendi animasyonum, hece yok">
        <LyricsView class="lab-own" track={TRACK} time={() => $t} onSeek={seek} animation={slide} lineIn={false} wordIn={false} syllabify={false} lang="tr" look="single" />
      </Card>
      {/* 4. Accessibility: contrast gives high-contrast colors, size="xl" large text, motion={false} no animation, and
          breaks={false} no break rows. */}
      <Card title="Yüksek karşıtlık, büyük yazı, hareket yok">
        <LyricsView class="lab-contrast" track={TRACK} time={() => $t} onSeek={seek} contrast size="xl" motion={false} breaks={false} style={{ height: "12rem" }} />
      </Card>
      {/* 5. LRC text and plain text.
          - The first view reads LRC through `text`; onLoad receives the parsed track, so we can show its format. `plain`
            leaves out the karaoke styling for a quiet list.
          - The second view has text without times and breaks="notes" (a note mark between stanzas); it shows as a
            static list. */}
      <Card title="Sade liste, LRC metni, düz metin">
        <LyricsView class="lab-plain" text={LRC} time={() => $t} onSeek={seek} plain onLoad={(tk: CueTrack) => { $loaded = String(tk.format) }} style={{ height: "6rem" }} />
        <span class="lab-loaded">{() => $loaded}</span>
        <LyricsView class="lab-static" text={PLAIN_TEXT} breaks="notes" style={{ height: "5rem" }} />
      </Card>
      {/* 6. Loading from a file: src is a URL to an LRC file. dir="rtl" lays the line out right to left, look="strip" is
          a caption strip, animation="gradient" sweeps a gradient over the sung text. */}
      <Card title="Dosyadan (src), sağdan sola">
        <LyricsView class="lab-src" src="/media/melody.lrc" time={() => $t} onSeek={seek} dir="rtl" look="strip" animation="gradient" />
      </Card>
    </div>
  </div>
}
