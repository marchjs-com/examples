// VectorPlayerLab: the full-featured VectorPlayer example; it uses every prop at least once.
//
// Props shown here: src, playing (bind:playing, which also gives setPlaying), time (bind:time, which also gives
// setTime), speed, loop, segment, autoplay, poster, controls, label, onComplete, onMarker, labels, motion and class.
// Use it as a reference when you need one specific option: find the prop below, copy the line.
// VectorPlayerLab.test.tsx (next to this file) checks this example; it runs in MarchIDE's Tests tab when you save.
import { VectorPlayer, type VectorDoc } from "march/animation"
import { Button, Segmented, Toggle } from "march/ui"

// A 2 s document with two markers. Every kind of key is here: draw (the ring), x and opacity (the dot), rotate (the
// group), scale (the square) and d (the wave morphing into a zigzag).
const DOC: VectorDoc = {
  format: "march.vector/v1", width: 200, height: 120, duration: 2000, background: "surface-2",
  markers: [{ name: "intro", start: 0, end: 1000 }, { name: "outro", start: 1000, end: 2000 }],
  layers: [
    { id: "ring", shape: "circle", cx: 40, cy: 60, r: 26, fill: "none", stroke: "accent", strokeWidth: 6, keys: { draw: [[0, 0], [1000, 1, "linear"]] } },
    { id: "dot", shape: "circle", cx: 40, cy: 60, r: 6, fill: "cat-2", keys: { x: [[0, 0], [2000, 120, "linear"]], opacity: [[0, 0.3], [1000, 1]] } },
    { id: "spin", shape: "group", origin: [160, 30], keys: { rotate: [[1000, 0], [2000, 180, "out"]] }, children: [
      { shape: "rect", x: 150, y: 20, width: 20, height: 20, rx: 4, fill: "cat-4", keys: { scale: [[1000, 1], [1500, 1.3, "bounce"], [2000, 1]] } },
    ] },
    { id: "wave", shape: "path", d: "M90 100 Q105 85 120 100 T150 100 T180 100", fill: "none", stroke: "text", strokeWidth: 3,
      keys: { d: [[1000, "M90 100 Q105 85 120 100 T150 100 T180 100"], [2000, "M90 100 L105 88 L120 100 L135 88 L150 100 L165 88 L180 100", "spring"]] } },
  ],
}
// A broken document (an unknown shape): the player shows labels.invalid and the first problem instead of playing.
const BROKEN = { ...DOC, layers: [{ shape: "blob" }] } as unknown as VectorDoc

export function VectorPlayerLab() {
  let $playing = false        // bind:playing: our buttons and the player's own play button share it
  let $time = 0               // bind:time: written every frame while playing; set it to jump
  let $speed = "1"
  let $segment = "all"        // "all" | "intro" | "outro"
  let $loop = false
  let $motion = true
  let $broken = false
  let $log = "—"
  return <div class="lab-vec" sx={{ flex: "col", gap: 3 }}>
    <div sx={{ flex: ["row", "wrap"], gap: 2 }} style={{ alignItems: "center" }}>
      <Segmented aria-label="Hız" size="sm" bind:value={$speed} options={[{ value: "0.5", label: "0,5×" }, { value: "1", label: "1×" }, { value: "2", label: "2×" }]} />
      <Segmented aria-label="Bölüm" size="sm" bind:value={$segment} options={[{ value: "all", label: "Hepsi" }, { value: "intro", label: "Giriş" }, { value: "outro", label: "Çıkış" }]} />
      <Toggle bind:value={$loop} label="Döngü" />
      <Toggle bind:value={$motion} label="Hareket" />
    </div>
    <div sx={{ flex: ["row", "wrap"], gap: 2 }}>
      <Button size="sm" on:click={() => { $playing = !$playing }}>{() => ($playing ? "Dışarıdan durdur" : "Dışarıdan oynat")}</Button>
      <Button size="sm" variant="ghost" on:click={() => { $playing = false; $time = 500 }}>0,5 s'ye git</Button>
      <Button size="sm" variant="ghost" on:click={() => { $broken = !$broken }}>{() => ($broken ? "Belgeyi düzelt" : "Bozuk belge")}</Button>
    </div>
    {/* The props, group by group:
        - src: the march.vector/v1 document (a VectorDoc); an invalid one shows labels.invalid and why.
        - bind:playing / bind:time: two-way; the player writes them back (setPlaying / setTime), we can set them too.
        - speed: 1 is normal; segment: play only one marker's stretch (null = the whole document).
        - loop: overrides the document's own `loop`.
        - autoplay={false}: it does not start when it comes on screen; poster={0}: the frame shown before playing
          (default: the end, or the start for a loop). Under reduced motion the poster is shown and nothing autoplays.
        - controls: play / pause (its icon morphs), a scrub bar and the time; labels gives them our texts.
        - label: the drawing's accessible name (without it the drawing is decoration).
        - onComplete: the end (not with loop); onMarker: the time entered a marker.
        - motion={false}: the poster frame, no autoplay (reduced motion does the same).
        - class: our class on the player's root. */}
    <div style={{ maxWidth: "24rem" }}>
      <VectorPlayer class="lab-player" src={$broken ? BROKEN : DOC} bind:playing={$playing} bind:time={$time}
        speed={Number($speed)} loop={$loop} segment={$segment === "all" ? null : $segment}
        autoplay={false} poster={0} controls label="Halka, nokta ve dalga"
        onComplete={() => { $log = "bitti" }} onMarker={(name: string) => { $log = `işaret: ${name}` }}
        labels={{ play: "Oynat", pause: "Duraklat", seek: "Zaman", invalid: "Bu animasyon oynatılamıyor" }}
        motion={$motion} />
    </div>
    <p sx={{ text: "sm", color: "muted" }} aria-live="polite">{() => `Durum: ${$playing ? "oynuyor" : "duruyor"} · ${Math.round($time)} ms · son olay: ${$log}`}</p>
  </div>
}
