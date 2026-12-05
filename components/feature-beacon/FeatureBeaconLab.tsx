// FeatureBeaconLab: the full-featured FeatureBeacon example; it uses every prop at least once.
//
// Props shown here: id, title, text, media, children, target (the second beacon), corner, placement, seen, onSeen,
// remember, onLearnMore, color, labels, motion and class.
// Use it as a reference when you need one specific option: find the prop below, copy the line.
// FeatureBeaconLab.test.tsx (next to this file) checks this example; it runs in MarchIDE's Tests tab when you save.
import { Button } from "march/ui"
import { FeatureBeacon } from "march/guide"
import { animate } from "march/motion"

export function FeatureBeaconLab() {
  // The Lab's own state: which features were seen, our own motion, and a log of the hooks.
  let $seen: string[] = []
  let $own = false
  let $log = "—"
  const seen = (id: string) => { $seen = [...$seen, id]; $log = `görüldü ${id}` }
  return <div sx={{ flex: "col", gap: 3 }}>
    <div sx={{ flex: ["row", "wrap"], gap: 2 }}>
      <Button size="sm" on:click={() => { $seen = []; $log = "sıfırlandı" }}>Noktaları geri getir</Button>
      <Button size="sm" on:click={() => $own = !$own}>{() => ($own ? "Hazır nabız" : "Kendi nabzım")}</Button>
    </div>
    <p sx={{ text: "sm", color: "muted" }}>{() => `Son: ${$log}`}</p>
    {/* The props, group by group:
        - id: the feature's key (with remember, the seen state is stored under it).
        - title / text / media: the tip's content; media is any node above the title (a function draws a new one
          each time the tip opens).
        - children: what the dot sits on; corner: which corner (logical: mirrored in right-to-left pages).
        - placement: the tip's side.
        - seen + onSeen: the seen state is ours here; remember={false} keeps it out of localStorage.
        - onLearnMore: shows "Learn more".
        - color: the dot's theme colour; class: our class on the dot's wrapper (the tests use it).
        - labels: badge ("" hides it), gotIt, learnMore and dot (the dot's accessible name).
        - motion: "pulse" (default), "none" / false, or our own function that gets the dot and returns an endless
          playback; ours wobbles it with march/motion's animate (endless loops stay still under reduced motion). */}
    {() => {
      const own = $own
      return <div sx={{ flex: ["row", "wrap"], gap: 4, p: 4 }} style={{ alignItems: "center" }}>
        <FeatureBeacon class="lab-beacon" id="lab-themes" title="Temalar" text="Gece mavisi ve 11 yeni tema geldi."
          media={() => <div sx={{ p: 4 }} style={{ background: "linear-gradient(135deg, var(--m-cat-1), var(--m-cat-4))", textAlign: "center" }}>🎨</div>}
          corner="bottom-end" placement="top-start" color="brand-pink" remember={false}
          seen={() => $seen.includes("lab-themes")} onSeen={seen} onLearnMore={() => { $log = "daha fazla" }}
          labels={{ badge: "Yeni", gotIt: "Anladım", learnMore: "Temalara bak", dot: "Yeni: Temalar" }}
          motion={own ? (dot: HTMLElement) => animate(dot, { transform: ["rotate(-8deg)", "rotate(8deg)"] }, { duration: 500, iterations: Infinity, direction: "alternate" }) : "pulse"}>
          <Button icon="lucide:palette">Görünüm</Button>
        </FeatureBeacon>
        <Button id="lab-share" icon="lucide:share-2">Paylaş</Button>
        {/* The second beacon hangs on another element with `target` instead of wrapping one; motion={false}: still. */}
        <FeatureBeacon id="lab-share" target="#lab-share" corner="top-start" motion={false} remember={false}
          seen={() => $seen.includes("lab-share")} onSeen={seen} title="Bağlantıyla paylaş" labels={{ badge: "", dot: "Yeni: Bağlantıyla paylaş" }} />
      </div>
    }}
  </div>
}
