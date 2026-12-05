// ProductSpin: a real shop page with a "360° view" of a mug. Twelve photos taken around the product sit in one sprite
// sheet (here drawn as an SVG, 4 frames per row); the shopper drags a slider to turn the mug or presses "Döndür".
//
// What it shows:
// - columns={4}: the sheet is a grid (4 per row, 3 rows); the component finds each frame's row and column.
// - trigger="manual" + bind:playing: plays only when we say (the button). Manual playback also runs under reduced
//   motion, because the person asked for it.
// - bind:frame: the frame shown, both ways: the slider scrubs it, playback moves the slider.
// - label makes the sprite an image with a name for screen readers ("Seramik kupa, 360 derece görünüm").
// When to use it: product turntables, before/after sequences, any "photo per angle" viewer.
import { SpriteAnimation } from "march/animation"
import { Button, Card, Badge, Slider } from "march/ui"

const FRAMES = 12, COLS = 4, W = 120, H = 120

// One frame per 30°: the mug body stays, the handle and the logo move around it. A handle behind the mug is drawn
// first (the body covers it), a handle in front is drawn last.
const mugSheet = (): string => {
  let out = ""
  for (let i = 0; i < FRAMES; i++) {
    const ox = (i % COLS) * W, oy = Math.floor(i / COLS) * H, a = (i * 30 * Math.PI) / 180
    const hx = ox + 60 + Math.cos(a) * 34, front = Math.sin(a) > 0
    const handle = `<rect x="${hx - 7}" y="${oy + 42}" width="14" height="34" rx="7" fill="none" stroke="#c0532b" stroke-width="6"/>`
    const logoX = ox + 60 - Math.cos(a) * 18, logoVisible = Math.sin(a) < 0.3
    out += `<ellipse cx="${ox + 60}" cy="${oy + 100}" rx="34" ry="6" fill="#00000022"/>`
    if (!front) out += handle
    out += `<rect x="${ox + 32}" y="${oy + 28}" width="56" height="70" rx="8" fill="#e8734a"/>`
    out += `<ellipse cx="${ox + 60}" cy="${oy + 28}" rx="28" ry="6" fill="#f39a72"/>`
    if (logoVisible) out += `<circle cx="${logoX}" cy="${oy + 62}" r="9" fill="#fff4e8"/>`
    if (front) out += handle
  }
  const svg = `<svg xmlns="http://www.w3.org/2000/svg" width="${COLS * W}" height="${Math.ceil(FRAMES / COLS) * H}" viewBox="0 0 ${COLS * W} ${Math.ceil(FRAMES / COLS) * H}">${out}</svg>`
  return URL.createObjectURL(new Blob([svg], { type: "image/svg+xml" }))
}
const MUG = mugSheet()

export function ProductSpin() {
  let $angle = 0          // the frame index (0–11); ×30 is the angle in degrees
  let $spinning = false   // playback, written back by the sprite (bind:playing)
  return <Card title="Seramik kupa" subtitle="El yapımı · 350 ml">
    <div sx={{ flex: "col", gap: 3 }}>
      <div sx={{ p: 3, radius: 3 }} style={{ display: "flex", justifyContent: "center", background: "var(--m-surface-2)" }}>
        <SpriteAnimation src={MUG} frameWidth={W} frameHeight={H} frames={FRAMES} columns={COLS} fps={8}
          trigger="manual" bind:playing={$spinning} bind:frame={$angle} scale={1.5}
          label="Seramik kupa, 360 derece görünüm" />
      </div>
      {/* The slider is the keyboard way to turn it (arrow keys), and shows where playback is. */}
      <Slider aria-label="Döndürme açısı" min={0} max={FRAMES - 1} step={1} bind:value={$angle} format={(v: number) => `${v * 30}°`} />
      <div sx={{ flex: "row", gap: 2 }} style={{ alignItems: "center" }}>
        <Button size="sm" icon={() => ($spinning ? "lucide:pause" : "lucide:rotate-3d")} on:click={() => { $spinning = !$spinning }}>
          {() => ($spinning ? "Durdur" : "Döndür")}
        </Button>
        <Badge tone="success">Stokta</Badge>
        <span sx={{ text: "lg" }} style={{ marginInlineStart: "auto", fontWeight: 600 }}>₺449</span>
      </div>
      <Button icon="lucide:shopping-cart">Sepete ekle</Button>
    </div>
  </Card>
}
