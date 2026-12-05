// EmojiBurstLab: the full-featured EmojiBurst example; it uses every prop at least once.
//
// Props shown here: emoji, stickers, count, spread, distance, gravity, duration, size, trigger ("press" on the first
// burst, "manual" on the second), burst, haptic, motion, children and class.
// Use it as a reference when you need one specific option: find the prop below, copy the line.
// EmojiBurstLab.test.tsx (next to this file) checks this example; it runs in MarchIDE's Tests tab when you save.
import { EmojiBurst } from "march/animation"
import { Button, Slider, Toggle } from "march/ui"

// A round sticker drawn in code; stickers are image addresses thrown with the emoji (every second piece).
const DOT = URL.createObjectURL(new Blob(['<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 20 20"><circle cx="10" cy="10" r="9" fill="#7c5cff"/><circle cx="7" cy="7" r="3" fill="#fff" opacity=".6"/></svg>'], { type: "image/svg+xml" }))

export function EmojiBurstLab() {
  // The Lab's settings; every slider writes one and the bursts read them live (functions).
  let $count = 14
  let $spread = 120
  let $distance = 110
  let $gravity = 60
  let $duration = 1100
  let $size = 26
  let $stickers = false
  let $motion = true
  // Our own counters: presses of the child (its click always runs) and the manual bursts.
  let $presses = 0
  let $party = 0
  return <div class="lab-burst" sx={{ flex: "col", gap: 3 }}>
    <Slider aria-label="Parça" min={1} max={60} step={1} bind:value={$count} />
    <Slider aria-label="Yelpaze açısı" min={10} max={360} step={10} bind:value={$spread} format={(v: number) => `${v}°`} />
    <Slider aria-label="Uzaklık" min={30} max={260} step={10} bind:value={$distance} format={(v: number) => `${v} px`} />
    <Slider aria-label="Düşüş" min={0} max={200} step={10} bind:value={$gravity} format={(v: number) => `${v} px`} />
    <Slider aria-label="Süre" min={300} max={3000} step={100} bind:value={$duration} format={(v: number) => `${v} ms`} />
    <Slider aria-label="Boyut" min={12} max={60} step={2} bind:value={$size} format={(v: number) => `${v} px`} />
    <div sx={{ flex: ["row", "wrap"], gap: 3 }}>
      <Toggle label="Çıkartmalar" bind:value={$stickers} />
      <Toggle label="Hareket" bind:value={$motion} />
    </div>

    <div sx={{ flex: ["row", "wrap"], gap: 4, p: 4 }} style={{ alignItems: "center", justifyContent: "center" }}>
      {/* 1. Press: bursts out of the child when it is pressed, with every look setting live.
          - emoji (in turn) + stickers (image addresses; [] when the switch is off).
          - count, spread (degrees, centred upwards; 360 all round), distance, gravity (the fall at the end), duration,
            size: the look of each burst.
          - haptic: a light buzz with each burst (on by default; set here explicitly).
          - motion: false (our switch) means no burst at all; reduced motion does the same.
          - class: our class on the wrapper (the tests find it by it). */}
      <EmojiBurst class="lab-press" trigger="press" emoji={["🎉", "🌈", "🍕"]} stickers={() => ($stickers ? [DOT] : [])}
        count={() => $count} spread={() => $spread} distance={() => $distance} gravity={() => $gravity}
        duration={() => $duration} size={() => $size} haptic motion={() => $motion}>
        <Button icon="lucide:sparkles" on:click={() => { $presses = $presses + 1 }}>Patlat</Button>
      </EmojiBurst>

      {/* 2. Manual: only `burst` starts it (each change of the value, not the first draw). Pressing the child does
          nothing here; the "Kutla" button below changes the value. haptic={false}: silent. */}
      <EmojiBurst class="lab-manual" trigger="manual" burst={() => $party} emoji={["🏆"]} spread={360} count={12}
        haptic={false} motion={() => $motion}>
        <span role="img" aria-label="Kupa" style={{ fontSize: "2.5rem" }}>🏆</span>
      </EmojiBurst>
      <Button variant="secondary" on:click={() => { $party = $party + 1 }}>Kutla</Button>
    </div>
    <p sx={{ text: "sm", color: "muted" }} aria-live="polite">{() => `Basış: ${$presses} · Kutlama: ${$party}`}</p>
  </div>
}
