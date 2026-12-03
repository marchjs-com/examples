import { CaptionOverlay, CaptionSettings, PlayButton, Seekbar } from "march/player"
import { mediaPlayer } from "march/av"
import { Disclosure, Checkbox } from "march/ui"

// LanguageLesson: a language lesson video with double subtitles.
// Turkish and English subtitles sit over the video. Tapping a word opens a bubble with its meaning (from our own tiny
// dictionary), the speaker button in the bubble reads the word aloud and the line button reads the whole line. The
// viewer sets the subtitle look themselves in the panel below.
// Use this pattern for learning apps: the overlay turns every word of a subtitle into something you can look up.

// Two subtitle files in WebVTT format, one per language.
const TRACKS = [
  { lang: "tr", label: "Türkçe", src: "/media/video.tr.vtt", default: true },
  { lang: "en", label: "English", src: "/media/video.en.vtt" },
]
// The dictionary: a lowercase word maps to its meaning (gloss), an optional part of speech and examples. Returning
// null for an unknown word makes the bubble say it is not in the dictionary.
const WORDS: Record<string, { gloss: string; pos?: string; examples?: string[] }> = {
  gün: { gloss: "day", pos: "isim", examples: ["Güzel bir gün."] }, doğuyor: { gloss: "is rising", pos: "fiil" }, saat: { gloss: "clock · hour", pos: "isim" },
  dokuzu: { gloss: "nine", pos: "sayı" }, öğle: { gloss: "noon", pos: "isim" }, gece: { gloss: "night", pos: "isim" },
  yıldızlar: { gloss: "stars", pos: "isim" }, yanıyor: { gloss: "are shining", pos: "fiil" },
}

export function LanguageLesson() {
  // A player with no <audio> of its own: the <video> below is attached to it, and the overlay, the play button and the
  // seek bar all read the same player.
  const player = mediaPlayer(null, { duration: 12 })
  // Whether the meanings are written above the words (true) or shown in a bubble on tap (false).
  let $inline = false
  return <div sx={{ flex: "col", gap: 2 }} style={{ maxWidth: "40rem" }}>
    <div sx={{ position: "relative", radius: 3, overflow: "hidden" }} style={{ aspectRatio: "16 / 9", background: "#0b1322" }}>
      {/* The video element. ref hands it to the player (player.attach), which then follows its time. */}
      <video src="/media/video.webm" muted playsinline ref={(v: HTMLVideoElement) => player.attach(v)} style={{ width: "100%", height: "100%", objectFit: "cover" }} />
      {/* The overlay is wrapped in a function so it is rebuilt when the checkbox changes `hints`.
          - player: the time comes from the player; tracks: the subtitle files; lang="tr" with secondLang="en": Turkish
            first, English under it.
          - targetLang="en": the meanings are given in English. hints: "inline" writes them above the words, "popover"
            opens a bubble on tap.
          - dictionary: look the tapped word up (lowercased in the Turkish locale) in WORDS; null when it is unknown. */}
      {() => <CaptionOverlay player={player} tracks={TRACKS} lang="tr" secondLang="en" targetLang="en" hints={$inline ? "inline" : "popover"}
        dictionary={(word: string) => WORDS[word.toLocaleLowerCase("tr")] ?? null} />}
    </div>
    {/* The viewer's controls: a play button and a seek bar on the same player. */}
    <div sx={{ flex: ["row", "center"], gap: 2 }}>
      <PlayButton player={player} size="sm" />
      <Seekbar player={player} />
    </div>
    {/* A collapsible panel: the checkbox switches between inline meanings and the bubble; CaptionSettings lets the viewer
        change size, color, background opacity and edge of the subtitles, with a sample line as a live preview. The
        choices are saved and used by every overlay of the app. */}
    <Disclosure title="Öğrenme ve görünüm">
      <Checkbox bind:checked={$inline}>Anlamları kelimelerin üstünde göster</Checkbox>
      <CaptionSettings controls={["size", "color", "opacity", "edge"]} preview="Gün doğuyor; saat dokuzu gösteriyor." />
    </Disclosure>
  </div>
}
