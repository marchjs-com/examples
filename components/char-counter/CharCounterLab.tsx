// CharCounterLab: the full-featured CharCounter example; it uses every prop at least once.
//
// Props shown here: value, max, count, variant, warnAt, size, announce, describe, onLevelChange, labels, motion,
// children (wrap mode) and class.
// Use it as a reference when you need one specific option: find the prop below, copy the line.
// CharCounterLab.test.tsx (next to this file) checks this example; it runs in MarchIDE's Tests tab when you save.
import { CharCounter } from "march/entry"
import { Button, TextInput, Textarea } from "march/ui"
import { animate } from "march/motion"

export function CharCounterLab() {
  let $text = "Merhaba"
  let $ring = false
  let $level = "ok"
  return <div sx={{ flex: "col", gap: 3 }}>
    <div sx={{ flex: ["row", "wrap"], gap: 2 }}>
      <Button size="sm" on:click={() => $text = "Merhaba dünya! Bugün hava çok güzel ☀️"}>Uzun metin</Button>
      <Button size="sm" on:click={() => $text = ""}>Temizle</Button>
      <Button size="sm" on:click={() => $ring = !$ring}>{() => ($ring ? "Metin göster" : "Halka göster")}</Button>
    </div>
    <TextInput value={$text} onChange={(v: string) => { $text = v }} aria-label="Mesaj" />
    {/* The main counter, group by group:
        - class: our class (the tests find it by it).
        - value: an accessor, so it follows $text; max: the limit.
        - count="graphemes": what a reader sees as one letter (the default, written out).
        - variant: "text" ("7 / 20") or "ring", switched by our button; size: the ring's diameter.
        - warnAt={0.75}: the warning starts at 15 of 20.
        - announce: threshold crossings are said politely (the default, written out).
        - onLevelChange: "ok" / "warn" / "over", with the count.
        - labels: the visible count and what a screen reader hears.
        - motion: our own pulse when the level changes, with march/motion's animate (reduced motion respected). */}
    <CharCounter class="lab-main" value={() => $text} max={20} count="graphemes" variant={() => ($ring ? "ring" : "text")} size={26} warnAt={0.75}
      announce onLevelChange={(level: string) => { $level = level }}
      labels={{ count: (n: number, max: number) => (n > max ? `-${n - max}` : `${n}/${max}`), total: (n: number, max: number) => `${max} karakterden ${n}`,
        left: (r: number) => `${r} karakter kaldı`, over: (o: number) => `${o} karakter fazla` }}
      motion={(el: HTMLElement) => animate(el, { transform: ["scale(1)", "scale(1.2)", "scale(1)"] }, { duration: 240 })} />
    <p sx={{ text: "sm", color: "muted" }}>{() => `Düzey: ${$level}`}</p>
    {/* Words and bytes, in wrap mode (children): the field inside is read and described. describe={false} leaves the
        field's aria-describedby alone; announce={false} says nothing; motion={false} never pulses. */}
    <CharCounter class="lab-words" max={5} count="words" describe={false}>
      <Textarea aria-label="Beş sözcük" rows={2} />
    </CharCounter>
    <CharCounter class="lab-bytes" max={10} count="bytes" announce={false} motion={false}>
      <TextInput aria-label="Kod" />
    </CharCounter>
  </div>
}
