// PixelCoins: the smallest fun SpriteAnimation — a row of pixel-art coins that spin when the pointer is over them, and
// one that never stops. Collect them all with the button.
//
// What it shows:
// - A sprite sheet is ONE picture with the frames side by side. Here we draw it ourselves as an SVG and turn it into a
//   blob: address (March loads blob: but not SVG data: URLs into images), so the example needs no image file.
//   Any PNG / WebP sheet works the same way (src="/coin.png").
// - frameWidth / frameHeight: the size of one frame in the sheet; frames: how many.
// - scale={4} shows every sheet pixel 4 times bigger; pixelated keeps the edges crisp (pixel art).
// - trigger="hover": plays only while the pointer is over it and goes back to frame 0 when it leaves.
//   trigger="always": plays all the time while on screen. mode="pingpong" runs forth and back.
// - Without `label` the sprite is decoration (aria-hidden); the count below says the meaning in text.
// When to use it: small game-like touches, mascots, loaders — anything drawn frame by frame.
import { SpriteAnimation } from "march/animation"
import { Button } from "march/ui"

// One coin frame: a gold bar whose width shrinks and grows, so the coin seems to turn on its edge.
const WIDTHS = [12, 10, 6, 2, 6, 10]
const coinSheet = (): string => {
  const frames = WIDTHS.map((w, i) => {
    const x = i * 16 + (16 - w) / 2
    return `<rect x="${x}" y="2" width="${w}" height="12" fill="#f5b301"/>` +
      `<rect x="${x}" y="2" width="${Math.max(1, w / 4)}" height="12" fill="#ffe27a"/>` +
      `<rect x="${x}" y="13" width="${w}" height="1" fill="#b07800"/>`
  }).join("")
  // width/height = the whole sheet in sheet pixels; crispEdges keeps the pixels square.
  const svg = `<svg xmlns="http://www.w3.org/2000/svg" width="${16 * WIDTHS.length}" height="16" viewBox="0 0 ${16 * WIDTHS.length} 16" shape-rendering="crispEdges">${frames}</svg>`
  return URL.createObjectURL(new Blob([svg], { type: "image/svg+xml" }))
}
const COIN = coinSheet()

export function PixelCoins() {
  // How many coins were collected: the text says what the animation only shows.
  let $coins = 0
  return <div sx={{ flex: "col", gap: 3 }}>
    <div sx={{ p: 4, gap: 4, radius: 3 }} style={{ display: "flex", flexWrap: "wrap", alignItems: "center", justifyContent: "center", background: "#1d2340" }}>
      {/* Three coins that spin only under the pointer (hover). */}
      {[0, 1, 2].map(() => <SpriteAnimation src={COIN} frameWidth={16} frameHeight={16} frames={WIDTHS.length}
        fps={10} scale={4} pixelated trigger="hover" />)}
      {/* The "lucky" coin spins forth and back all the time (while it is on screen). */}
      <SpriteAnimation src={COIN} frameWidth={16} frameHeight={16} frames={WIDTHS.length}
        fps={8} scale={5} pixelated trigger="always" mode="pingpong" />
    </div>
    <div sx={{ flex: "row", gap: 2 }} style={{ alignItems: "center" }}>
      <Button size="sm" icon="lucide:coins" on:click={() => { $coins = $coins + 1 }}>Altın topla</Button>
      <span sx={{ text: "sm", color: "muted" }} aria-live="polite">{() => `${$coins} altın`}</span>
    </div>
  </div>
}
