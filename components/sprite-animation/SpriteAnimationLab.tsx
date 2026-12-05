// SpriteAnimationLab: the full-featured SpriteAnimation example; it uses every prop at least once.
//
// Props shown here: src, frameWidth, frameHeight, frames, columns, fps, mode, trigger ("manual", "hover", "always",
// "visible"), playing + setPlaying (bind:playing), frame + setFrame (bind:frame), scale, pixelated, label, onEnd,
// motion and class.
// Use it as a reference when you need one specific option: find the prop below, copy the line.
// SpriteAnimationLab.test.tsx (next to this file) checks this example; it runs in MarchIDE's Tests tab when you save.
import { SpriteAnimation } from "march/animation"
import { Button, Segmented, Slider, Toggle } from "march/ui"

// The Lab's sheet: 8 frames of a bouncing blob in a 4 × 2 grid, 32 × 32 sheet pixels each. Every frame carries its
// number, so you can see which cell is shown while you scrub.
const FRAMES = 8, COLS = 4, SIZE = 32
const blobSheet = (): string => {
  let out = ""
  for (let i = 0; i < FRAMES; i++) {
    const ox = (i % COLS) * SIZE, oy = Math.floor(i / COLS) * SIZE
    const lift = Math.round(Math.sin((i / FRAMES) * Math.PI) * 8)   // 0 → 8 → 0 px: the jump
    const squash = lift === 0 ? 2 : 0                                 // flatter on the ground
    out += `<rect x="${ox + 8 - squash}" y="${oy + 12 - lift + squash}" width="${16 + squash * 2}" height="${14 - squash}" fill="#3f7be0"/>`
    out += `<rect x="${ox + 12}" y="${oy + 16 - lift + squash}" width="2" height="3" fill="#fff"/><rect x="${ox + 18}" y="${oy + 16 - lift + squash}" width="2" height="3" fill="#fff"/>`
    out += `<rect x="${ox + 10}" y="${oy + 28}" width="12" height="2" fill="#00000033"/>`
    out += `<text x="${ox + 2}" y="${oy + 7}" font-size="6" font-family="monospace" fill="#888">${i}</text>`
  }
  const svg = `<svg xmlns="http://www.w3.org/2000/svg" width="${COLS * SIZE}" height="${2 * SIZE}" viewBox="0 0 ${COLS * SIZE} ${2 * SIZE}" shape-rendering="crispEdges">${out}</svg>`
  return URL.createObjectURL(new Blob([svg], { type: "image/svg+xml" }))
}
const BLOB = blobSheet()

type Mode = "loop" | "pingpong" | "once"

export function SpriteAnimationLab() {
  // The Lab's own state; every control below writes one of these and the sprites read it live.
  let $mode: Mode = "loop"
  let $fps = 8
  let $scale = 3
  let $pixelated = true
  let $playing = false
  let $frame = 0
  let $ends = 0
  return <div class="lab-sprite" sx={{ flex: "col", gap: 3 }}>
    <div sx={{ flex: ["row", "wrap"], gap: 2 }} style={{ alignItems: "center" }}>
      <Segmented size="sm" aria-label="Oynatma biçimi" bind:value={$mode}
        options={[{ value: "loop", label: "Döngü" }, { value: "pingpong", label: "İleri-geri" }, { value: "once", label: "Bir kez" }]} />
      <Toggle label="Keskin pikseller" bind:value={$pixelated} />
    </div>
    <Slider aria-label="Saniyedeki kare" min={1} max={24} step={1} bind:value={$fps} format={(v: number) => `${v} fps`} />
    <Slider aria-label="Büyütme" min={1} max={5} step={1} bind:value={$scale} format={(v: number) => `${v}×`} />

    {/* The main sprite, prop by prop:
        - src / frameWidth / frameHeight / frames / columns: the sheet and its grid (4 per row).
        - fps, mode, scale, pixelated: live values (functions), so the controls above change them while it plays.
        - trigger="manual" + bind:playing: our Play button decides; mode "once" sets playing back to false at the end
          and calls onEnd.
        - bind:frame: the frame both ways (our buttons scrub it, playback writes it).
        - label: an image with a name; class: our class on the window (the tests find it by it). */}
    <div sx={{ p: 3, radius: 3 }} style={{ display: "flex", justifyContent: "center", background: "var(--m-surface-2)" }}>
      <SpriteAnimation class="lab-main" src={BLOB} frameWidth={SIZE} frameHeight={SIZE} frames={FRAMES} columns={COLS}
        fps={() => $fps} mode={() => $mode} scale={() => $scale} pixelated={() => $pixelated}
        trigger="manual" bind:playing={$playing} bind:frame={$frame}
        label="Zıplayan damla" onEnd={() => { $ends = $ends + 1 }} />
    </div>
    <div sx={{ flex: ["row", "wrap"], gap: 2 }} style={{ alignItems: "center" }}>
      <Button size="sm" icon={() => ($playing ? "lucide:pause" : "lucide:play")} on:click={() => { $playing = !$playing }}>
        {() => ($playing ? "Durdur" : "Oynat")}
      </Button>
      <Button size="sm" variant="ghost" on:click={() => { $frame = ($frame + 1) % FRAMES }}>Sonraki kare</Button>
      <Button size="sm" variant="ghost" on:click={() => { $frame = 0 }}>Başa sar</Button>
      <span sx={{ text: "sm", color: "muted" }} aria-live="polite">{() => `Kare: ${$frame} · Bitti: ${$ends}`}</span>
    </div>

    {/* The other triggers, side by side:
        - "hover": plays under the pointer, back to frame 0 when it leaves.
        - "always": plays while on screen whatever happens; here motion={false} keeps it still on frame 5 instead
          (the way to switch a decoration off; reduced motion does the same for every trigger but "manual").
        - "visible" (the default): plays only while scrolled into view, no work off screen. */}
    <div sx={{ flex: ["row", "wrap"], gap: 4 }} style={{ alignItems: "end" }}>
      <SpriteAnimation class="lab-hover" src={BLOB} frameWidth={SIZE} frameHeight={SIZE} frames={FRAMES} columns={COLS} scale={2} trigger="hover" />
      <SpriteAnimation class="lab-still" src={BLOB} frameWidth={SIZE} frameHeight={SIZE} frames={FRAMES} columns={COLS} scale={2} trigger="always" motion={false} frame={5} />
      <SpriteAnimation class="lab-visible" src={BLOB} frameWidth={SIZE} frameHeight={SIZE} frames={FRAMES} columns={COLS} scale={2} trigger="visible" mode="pingpong" />
    </div>
  </div>
}
