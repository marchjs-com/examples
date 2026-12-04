import { StillWatching } from "march/video"
import { Button } from "march/ui"

// KidsTimer: StillWatching as a gentle screen-time stop for a kids profile, with its own question and buttons, over a
// plain box (no player): the parent decides what Continue and Exit do.
// Use this pattern for any "time for a break" moment.
export function KidsTimer() {
  let $open = true
  let $said = ""
  return <div sx={{ flex: "col", gap: 2 }}>
    <div style={{ position: "relative", height: "16rem", borderRadius: "1rem", overflow: "hidden" }}>
      {/* labels.question: a function of the title; continue / exit: the two buttons' texts. motion="zoom": a gentle zoom in. */}
      <StillWatching open={() => $open} title="Çizgi film saati" image="/media/cover-3.jpg" motion="zoom"
        labels={{ question: () => "Mola zamanı! Biraz dinlenelim mi?", continue: "Bir bölüm daha", exit: "Mola ver" }}
        onContinue={() => { $open = false; $said = "Bir bölüm daha izleniyor" }} onExit={() => { $open = false; $said = "Mola verildi" }} />
    </div>
    <div sx={{ flex: ["row", "center"], gap: 2 }}><Button size="sm" on:click={() => { $open = true }}>Yeniden sor</Button><span>{() => $said}</span></div>
  </div>
}
