// ProductHero: a real-life KineticText. The hero of a product landing page: a headline that arrives word by word, a
// rotating "for whom" word that types itself, and a badge that scrambles when you point at it.
//
// What it shows and why: moving type works on a landing page when it is used sparingly and in order. The headline
// plays once when the hero scrolls into view (the default trigger "visible"), the subtitle waits for it with `delay`,
// and only one small word keeps changing. Every piece stays real text: search engines and screen readers get the whole
// sentence, and with reduced motion everything is shown at once (no loop, no typing).
import { Button, Badge } from "march/ui"
import { KineticText } from "march/text"

// The audiences the typed word cycles through.
const WHO = ["ekipler", "tasarımcılar", "girişimler", "öğrenciler"]

export function ProductHero() {
  // Which audience word is shown now. Changing the `text` of a KineticText replays its effect, so advancing this index
  // is all it takes to type the next word.
  let $who = 0
  // onDone runs after each finished run: wait a little, then move to the next word (which types itself again).
  const next = () => setTimeout(() => $who = ($who + 1) % WHO.length, 1400)
  return <div sx={{ flex: "col", gap: 3, p: 5 }}>
    {/* A badge whose text scrambles into place on hover: trigger="hover" replays it each time the pointer enters. */}
    <Badge tone="primary"><KineticText text="Yeni sürüm 2.0" effect="scramble" trigger="hover" /></Badge>
    {/* The headline: as="h1" keeps the heading semantics; effect="words" blurs each word in, `stagger` spaces them
        out, `easing` "expo" makes each word settle softly. */}
    <KineticText as="h1" text="Hızlı arayüzler, küçük paketler" effect="words" stagger={90} easing="expo" />
    {/* The rotating word: the typewriter (the default effect) types it with a caret. `duration` is the time for the
        whole word; `caret={false}` would hide the blinking caret. */}
    <p sx={{ text: "lg" }}>
      {"March, "}
      <KineticText as="strong" text={() => WHO[$who]} duration={700} onDone={next} />
      {" için yapıldı."}
    </p>
    {/* The subtitle: effect="lines" wipes each line in; `delay` waits until the headline has landed. */}
    <KineticText as="p" text="Kurulum yok, derleme yok: tarayıcıda yaz, hemen yayınla." effect="lines" delay={700} />
    <div sx={{ flex: ["row", "wrap"], gap: 2 }}>
      <Button variant="primary">Ücretsiz başla</Button>
      <Button variant="ghost">Örnekleri gör</Button>
    </div>
  </div>
}
