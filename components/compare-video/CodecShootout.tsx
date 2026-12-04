import { CompareVideo, type CompareMode } from "march/video"

// CodecShootout: two encodings side by side, or one at a time with an A/B switch (a fair blind look). The mode is
// two-way: the built-in mode switch and our own state agree.
// Use this pattern when the difference is subtle and people need to flip, not slide.
export function CodecShootout() {
  let $mode: CompareMode = "side"
  return <div sx={{ flex: "col", gap: 2 }}>
    {/* bind:mode: "split", "side" or "toggle" (A/B). badges: the A / B corner tags. */}
    <CompareVideo bind:mode={$mode} before={{ src: "/media/hadi-waves.webm", label: "AV1 · 1,2 Mb/s" }} after={{ src: "/media/hadi-waves.webm", label: "VP9 · 2,4 Mb/s" }} loop />
    <span sx={{ text: "sm", color: "muted" }}>{() => `Kip: ${$mode}`}</span>
  </div>
}
