import { CaptionOverlay, captionPrefs } from "march/player"
import { mediaPlayer } from "march/av"
import { Button, Card } from "march/ui"
import { typewriter } from "march/motion/text"

// CaptionOverlayLab: every CaptionOverlay prop in one place, so you can see what each one changes and copy the line you need.
// CaptionOverlay draws subtitles over a video (or any timeline): the cue that is active now, in one or two languages,
// with speaker names, sound descriptions for the deaf (SDH), tappable words with a dictionary, live lines and the
// viewer's own style settings. Use it when subtitles matter: films, lessons, meetings, live streams. It needs only the
// time; it does not have to sit on a <video>.
//
// Props shown below: tracks (track / src), track, lang, secondLang, player, time, video, settings, storageKey,
// speakers, sdh, soundIcon, onWord, dictionary, hints, targetLang, speak, sayButton, avoid, avoidEvery, live,
// liveLines, liveHold, animation, motion, announce, colors, inline, onCue, onError, labels, class.

// A subtitle track written in code: a language and a list of cues. Each cue has start / end seconds and a text, and
// optional extras: `kind: "sound"` marks a sound description (SDH), and `position` pins a cue to a place on the frame
// (anchor 9 is the top right corner on a numeric keypad layout).
const TR = { lang: "tr", cues: [
  { start: 0, end: 4, text: "Merhaba, kahve hazır." },
  { start: 4, end: 8, text: "AYŞE: [kapı çalar] Kim o?" },
  { start: 8, end: 12, text: "müzik", kind: "sound" as const },
  { start: 0, end: 12, text: "Üst köşe", position: { anchor: 9 } },
] }
const EN = { lang: "en", cues: [{ start: 0, end: 4, text: "Hello, the coffee is ready." }, { start: 4, end: 8, text: "Who is it?" }] }
// Arabic reads right to left; the overlay sets the line's direction from its language.
const AR = { lang: "ar", cues: [{ start: 0, end: 4, text: "مرحبا، القهوة جاهزة." }] }
// The tracks the viewer can choose from (a label for the menu, the track data, and which one is the default).
const TRACKS = [{ lang: "tr", label: "Türkçe", track: TR, default: true }, { lang: "en", label: "English", track: EN }, { lang: "ar", label: "العربية", track: AR }]
// our own tiny dictionary: one word answers at once, one after a moment
// A dictionary is a function from a word (and a context with the target language) to a meaning, a promise of one, or
// null when the word is unknown. Here one word answers at once (with a part of speech, a pronunciation and examples)
// and one answers after 50 ms, like a network lookup.
const DICT = (word: string, ctx: { target: string }) => {
  const w = word.toLocaleLowerCase("tr")
  if (w === "merhaba") return { gloss: ctx.target === "en" ? "hello" : "selam", pos: "ünlem", ipa: "merhaba", examples: ["Merhaba, nasılsın?"] }
  if (w === "kahve") return new Promise<{ gloss: string }>((r) => setTimeout(() => r({ gloss: "coffee" }), 50))
  return null
}

export function CaptionOverlayLab() {
  // Reactive state: the playhead second, the main language, and the readouts the overlay's events fill in (the tapped
  // word, the active cue text, the spoken text); $sdh switches the sound descriptions on and off.
  let $t = 1
  let $lang = "tr"
  let $word = "—"
  let $cue = ""
  let $sdh = true
  let $said = "—"
  // A player with no media element and a 12 second duration, used by the "avoid" example below.
  const player = mediaPlayer(null, { duration: 12 })
  // a feed we push into by hand: partial, then final
  // `push` is filled by the `live` prop below; calling it sends a line into the live overlay.
  let push: ((m: { text: string; final: boolean }) => void) | null = null
  // The stand-in for a video picture: a dark gradient box the captions sit on.
  const box = { position: "relative", minHeight: "9rem", background: "linear-gradient(135deg, #2a3557, #0b1322)", borderRadius: "12px" }
  return <div sx={{ flex: "col", gap: 3 }}>
    {/* The controls: move the playhead 4 seconds, cycle the language, toggle SDH, push a live line, and read-outs for the
        events (the class names are hooks for the tests). */}
    <div sx={{ flex: ["row", "wrap"], gap: 2 }}>
      <Button class="lab-next" size="sm" on:click={() => { $t = ($t + 4) % 12 }}>+4 sn</Button>
      <Button class="lab-lang" size="sm" variant="ghost" on:click={() => { $lang = $lang === "tr" ? "en" : $lang === "en" ? "ar" : "tr" }}>Dil: {$lang}</Button>
      <Button class="lab-sdh" size="sm" variant="ghost" on:click={() => { $sdh = !$sdh }}>SDH {() => ($sdh ? "açık" : "kapalı")}</Button>
      <Button class="lab-push" size="sm" variant="ghost" on:click={() => { push?.({ text: "Canlı", final: false }); push?.({ text: "Canlı yayın başladı", final: true }) }}>Canlı satır</Button>
      <span class="lab-word">Kelime: {$word}</span>
      <span class="lab-said">Seslendirilen: {$said}</span>
      <span class="lab-cue">Şu an: {$cue}</span>
    </div>
    {/* 1. The fully dressed overlay.
        - tracks + lang: the tracks to choose from and the chosen language. secondLang: a second language shown under
          the first (here English under Turkish, a function so it follows $lang; null shows only one line).
        - time: the playhead in seconds; the overlay shows the cues active at that time.
        - speakers="chip": a "AYŞE" chip for a cue that starts with a speaker name. sdh + soundIcon: sound descriptions
          are shown with a music note icon, and the flag switches them off.
        - onWord: called with the word the viewer taps. onCue: called with the active cues whenever they change.
        - dictionary + hints="popover" + targetLang="en": tapping a word opens a bubble with its meaning in English.
        - speak: your own text to speech function (here it just records what would be spoken). sayButton: a speaker
          button in the bubble, and one for the whole line.
        - animation="rise": how a new cue enters. announce: screen readers hear each new cue (aria-live polite).
        - colors={false}: no per speaker colors. storageKey: where the viewer's own style settings are remembered.
        - labels: replace the built-in texts ({0} is replaced by the word). */}
    <div class="lab-main" style={box}>
      <CaptionOverlay tracks={TRACKS} lang={$lang} secondLang={() => ($lang === "tr" ? "en" : null)} time={$t}
        speakers="chip" sdh={$sdh} soundIcon="🎵" onWord={(w: string) => { $word = w }} onCue={(c: { text: string }[]) => { $cue = c.map((x) => x.text).join(" | ") }}
        dictionary={DICT} hints="popover" targetLang="en" speak={(text: string, lang: string) => { $said = `${text} (${lang})` }} sayButton
        animation="rise" announce colors={false} storageKey="lab-captions"
        labels={{ region: "Lab altyazısı", say: "Satırı oku", pronounce: "{0} nasıl söylenir", lookup: "Bakılıyor…", notFound: "Sözlükte yok", gloss: "{0} ne demek" }} class="lab-overlay" />
    </div>
    {/* 2. hints="inline": the meanings are written above the words (ruby text) instead of opening a bubble. speak={false}
        removes text to speech; storageKey={false} keeps this overlay from reading or saving the viewer's settings;
        motion={false} shows the cue without animation. */}
    <div class="lab-inline" style={box}>
      <CaptionOverlay track={TR} time={1} storageKey={false} dictionary={DICT} hints="inline" targetLang="en" speak={false} motion={false} />
    </div>
    <div sx={{ cols: 2, gap: 2 }}>
      {/* 3. Your own look. settings is the viewer's style (size multiplier, color, edge, background opacity, font,
          position) given in code. speakers="label" writes the speaker as a text label; sdh as an object chooses what to
          keep (speakers yes, sounds no). animation as a function runs your own effect on each new cue (a typewriter). */}
      <div class="lab-look" style={box}>
        <CaptionOverlay track={TR} time={$t} settings={{ size: 1.4, color: "#fff35c", edge: "outline", opacity: 0, font: "rounded", position: "top" }} storageKey={false}
          speakers="label" sdh={{ speakers: true, sounds: false }} animation={(el: HTMLElement) => typewriter(el)} motion={false} />
      </div>
      {/* 4. Keeping clear of the picture: `player` supplies the time itself, and avoid returns rectangles (as fractions of
          the frame) the caption must not cover; here a band at the bottom for the first 6 seconds. avoidEvery is how
          many seconds apart it asks again. video={null}: no <video> to measure. onError: report a failed track load.
          animation="none": no entrance effect. */}
      <div class="lab-avoid" style={box}>
        <CaptionOverlay player={player} track={TR} storageKey={false} avoid={(time: number) => (time < 6 ? [{ x: 0, y: 0.75, w: 1, h: 0.2 }] : [])} avoidEvery={3}
          video={null} onError={(e: unknown) => console.warn(e)} animation="none" />
      </div>
    </div>
    {/* 5. Live captions (a speech to text feed). live gets a `push` function: call it with partial lines (final: false,
        they update in place) and final lines (final: true, they stay). It returns a cleanup function. liveLines is
        how many lines stay on screen, liveHold the milliseconds a finished line lingers (0 keeps it until pushed away). */}
    <div class="lab-live" style={box}>
      <CaptionOverlay live={(p: (m: { text: string; final: boolean }) => void) => { push = p; return () => { push = null } }} liveLines={3} liveHold={0} storageKey={false} speakers={false} />
    </div>
    {/* 6. inline: not over a picture but as ordinary text in the page flow. settings starts from captionPrefs(false)()
        (the default settings object, without storage) and overrides opacity and color. */}
    <Card title="Satır içinde (inline), kendi ayar sinyaliyle">
      <CaptionOverlay inline track={TR} time={$t} storageKey={false} settings={{ ...captionPrefs(false)(), opacity: 0.2, color: "#111111" }} />
    </Card>
  </div>
}
