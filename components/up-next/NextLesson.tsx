import { UpNext } from "march/video"
import { Button } from "march/ui"

// NextLesson: UpNext as a quiet card under a finished lesson, with no autoplay: the countdown only shows the time
// to decide; at 0 it stops and waits. The parts we do not need are turned off.
// Use this pattern where playing on by itself would surprise people (courses, documentation videos).
export function NextLesson() {
  let $open = true
  let $said = ""
  return <div sx={{ flex: "col", gap: 2 }}>
    <div style={{ position: "relative", height: "12rem", borderRadius: "1rem", background: "center / cover url(/media/cover-3.jpg)" }}>
      {/* autoplay={false}: never plays by itself. description / ring off: a smaller card. labels: own texts. */}
      <UpNext open={() => $open} item={{ title: "Ders 2: Ritim", image: "/media/hadi-waves.jpg" }} seconds={8} autoplay={false} description={false} ring={false}
        labels={{ upNext: "Sıradaki ders", playNow: "Derse başla", cancel: "Sonra" }} onPlay={() => { $open = false; $said = "Ders 2 başladı" }} onCancel={() => { $open = false; $said = "Sonraya kaldı" }} />
    </div>
    <div sx={{ flex: ["row", "center"], gap: 2 }}>
      <Button size="sm" on:click={() => { $open = true; $said = "" }}>Yeniden göster</Button>
      <span>{() => $said}</span>
    </div>
  </div>
}
