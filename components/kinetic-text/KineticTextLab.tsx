// KineticTextLab: the full-featured KineticText example; it uses every prop at least once.
//
// Props shown here: text, effect (the built-in names and a march/motion/text function), trigger, play, loop, by,
// duration, stagger, delay, easing, caret, as, motion, onDone and class.
// Use it as a reference when you need one specific option: find the prop below, copy the line.
// KineticTextLab.test.tsx (next to this file) checks this example; it runs in MarchIDE's Tests tab when you save.
import { Button } from "march/ui"
import { KineticText } from "march/text"
import { glitch } from "march/motion/text"

// The effects the Lab cycles through: the five built-in names, then one animation function from march/motion/text
// (any export of it works the same way: wave, pixelate, inkBleed…).
const EFFECTS = ["typewriter", "scramble", "words", "letters", "lines", glitch] as const
const NAMES = ["typewriter", "scramble", "words", "letters", "lines", "glitch"]
// Two texts: a new text replays the effect.
const TEXTS = ["Hızlı, küçük, erişilebilir.", "Metin her zaman okunur kalır."]

export function KineticTextLab() {
  // One signal per thing the controls change: the effect, the replay counter (given to `play`), how many runs have
  // finished (onDone), whether it loops, which text shows and whether motion is on.
  let $fx = 0
  let $replays = 0
  let $runs = 0
  let $loop = false
  let $text = 0
  let $motion = true
  return <div sx={{ flex: "col", gap: 2 }}>
    {/* The controls. Each button only changes a signal; the component reads those signals through accessors below. */}
    <div sx={{ flex: ["row", "wrap"], gap: 2 }}>
      <Button size="sm" on:click={() => $fx = ($fx + 1) % EFFECTS.length}>{() => `Efekt: ${NAMES[$fx]}`}</Button>
      <Button size="sm" on:click={() => $replays++}>Yeniden oynat</Button>
      <Button size="sm" on:click={() => $loop = !$loop}>{() => ($loop ? "Döngüyü durdur" : "Döngü")}</Button>
      <Button size="sm" on:click={() => $text = 1 - $text}>Metni değiştir</Button>
      <Button size="sm" on:click={() => $motion = !$motion}>{() => ($motion ? "Hareketi kapat" : "Hareketi aç")}</Button>
    </div>
    {/* The visible output: the effect, the replay counter and onDone's counter. */}
    <p sx={{ text: "sm", color: "muted" }}>{() => `Efekt: ${NAMES[$fx]} · oynatma: ${$replays} · biten: ${$runs}`}</p>
    {() => {
      // `motion` is checked when a run starts, so an animation already on its way would finish first. Rebuilding the
      // text when the switch changes makes "Hareketi kapat" take effect at once: with motion={false} (or the reader's
      // reduced-motion setting) the text is simply written out, and a loop stops.
      const motion = $motion
      // The props, group by group:
      // - class / as: our class (used by the tests); as="h2" makes the element a real heading.
      // - text: an accessor; a new text plays again.
      // - effect: a built-in name or an animation function; an accessor, so the Lab's button switches it.
      // - trigger="mount": plays at once. The default "visible" waits until it scrolls into view; "hover" plays on
      //   pointer enter; "manual" only plays when `play` changes.
      // - play: each change of the counter replays. loop: false, or the hold time in ms between in and out.
      // - by: the split unit (char, word, line); each effect has its own default, here glitch goes letter by letter.
      // - duration / stagger / delay / easing: the timing. The typewriter's duration is the whole text; for the others
      //   it is one part. `delay` waits before the first part.
      // - caret: the typewriter's blinking caret (on by default).
      // - onDone: runs after each finished run (not with motion off, where nothing runs).
      return <KineticText class="lab-kt" as="h2" text={() => TEXTS[$text]} effect={() => EFFECTS[$fx]}
        trigger="mount" play={() => $replays} loop={() => ($loop ? 1200 : false)}
        by={() => (NAMES[$fx] === "glitch" ? "char" : undefined)}
        duration={() => (NAMES[$fx] === "typewriter" ? 1400 : 600)} stagger={40} delay={150} easing="expo"
        caret motion={motion} onDone={() => $runs++} />
    }}
  </div>
}
