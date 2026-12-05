// ArtFrame: the smallest fun FullscreenButton — a framed night-sky painting that fills the whole screen with one press,
// like stepping up to a picture in a gallery. Press again (or Escape) to step back.
//
// What it shows:
// - target: what goes full screen. Here a function that returns the frame element (filled in by `ref`), so the
//   button can sit inside the very element it enlarges.
// - The button follows the real state: Escape, F11 or the browser's own controls flip its icon and name back.
// - Where full screen is not allowed (an iframe without `allowfullscreen`, an old browser) the button is disabled and
//   its name says why; nothing breaks silently.
// - labels: our own names for the two states; variant="secondary" gives the button a filled look on the dark picture.
// When to use it: any single thing worth seeing big: a photo, a drawing, a chart, a game board.
import { FullscreenButton } from "march/device"

// Where the stars sit on the painting (x, y in the SVG's 320 × 180 box).
const STARS = [[30, 30], [70, 18], [110, 44], [160, 22], [200, 60], [290, 90], [50, 80], [140, 70]]

export function ArtFrame() {
  // The frame element, kept in a signal so the button's target function always finds the drawn element.
  let $frame: HTMLElement | null = null
  return <div ref={(el: HTMLElement) => { $frame = el }} sx={{ radius: 3 }}
    style={{ position: "relative", background: "#0b1026", border: "10px solid #8a6a3b", overflow: "hidden" }}>
    {/* The painting: an inline SVG (no image file). "slice" lets it cover whatever size the frame gets, full screen
        included, without stretching. */}
    <svg viewBox="0 0 320 180" role="img" aria-label="Yıldızlı gece tablosu" preserveAspectRatio="xMidYMid slice"
      style={{ display: "block", width: "100%", height: "100%", minHeight: "12rem" }}>
      <rect width="320" height="180" fill="#0b1026" />
      <circle cx="250" cy="40" r="18" fill="#ffe9a8" />
      <circle cx="243" cy="36" r="18" fill="#0b1026" />
      {STARS.map(([x, y]) => <circle cx={x} cy={y} r="1.8" fill="#fff" />)}
      <path d="M0 140 Q60 100 120 135 T240 125 T320 130 V180 H0z" fill="#1c2b4a" />
      <path d="M0 160 Q80 130 160 158 T320 150 V180 H0z" fill="#26385e" />
    </svg>
    {/* The button floats in the frame's corner (logical inset: it moves to the other side in right-to-left pages). */}
    <div style={{ position: "absolute", insetBlockStart: "8px", insetInlineEnd: "8px" }}>
      <FullscreenButton target={() => $frame} variant="secondary" labels={{ enter: "Tabloyu büyüt", exit: "Galeriye dön" }} />
    </div>
  </div>
}
