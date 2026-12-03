import { ZoomPan } from "march/photo"

// PixelPeek: a tiny 16 x 16 pixel spaceship. At 12x zoom the pixels stay sharp, and a pixel grid appears along their edges.
// ZoomPan shows the grid on its own from 8x upward, which is what you want when the user inspects single pixels (pixel art,
// icons, a detail of a photo).
// Use this pattern to display any content with a natural size that the user may want to magnify: here a canvas, but an
// image works the same.
// The picture as text: every character is one pixel; "." is empty and the digits 1 to 7 index the palette below. The
// spaceship is symmetric, so you can see the shape in the rows.
const ART = [
  "......1111......",
  ".....122221.....",
  "....12233221....",
  "....12333321....",
  "...1223443221...",
  "...1234554321...",
  "..122345543221..",
  "..123334433321..",
  ".11233333333211.",
  "1221123333211221",
  "1221.1233321.1221",
  "11...123321...11",
  ".....1.66.1.....",
  "......6776......",
  ".......77.......",
  "................",
]
// The palette: the digit in ART mapped to a colour (a 7-colour pixel-art palette).
const COLORS: Record<string, string> = { "1": "#1d2b53", "2": "#7e2553", "3": "#c2c3c7", "4": "#29adff", "5": "#fff1e8", "6": "#ffa300", "7": "#ff004d" }

// Draws the ART onto a 16 x 16 canvas, one fillRect per pixel. Rows are cut to 16 characters (one row above is 17 long).
// Nothing is smoothed: the canvas is only 16 pixels wide, and ZoomPan does the magnifying.
function drawShip() {
  const c = document.createElement("canvas")
  c.width = 16; c.height = 16
  const x = c.getContext("2d")!
  ART.forEach((row, y) => [...row].slice(0, 16).forEach((p, i) => { if (COLORS[p]) { x.fillStyle = COLORS[p]!; x.fillRect(i, y, 1, 1) } }))
  return c
}

export function PixelPeek() {
  return <div style={{ "block-size": "18rem" }}>
    {/* zoom={12}: a fixed starting zoom (no bind:, so nothing is written back). controls: the zoom bar with the zoom-out
        button, the percentage and the zoom-in button (the fit and actual-size buttons are left out). labels={{ view }}:
        the accessible name ("Piksel uzay gemisi" = pixel spaceship). The child is the content: the canvas, whose natural
        size (16 x 16) is what ZoomPan scales. */}
    <ZoomPan zoom={12} controls={["out", "percent", "in"]} labels={{ view: "Piksel uzay gemisi" }}>{drawShip()}</ZoomPan>
  </div>
}
