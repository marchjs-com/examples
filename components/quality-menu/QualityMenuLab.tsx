import { QualityMenu } from "march/video"

// QualityMenuLab: every QualityMenu prop in one place, so you can see what each one changes and copy the line you need.
// Props shown below: sources, value, onChange, auto, network, player, tags, inverse, icon, labels and class.
const SOURCES = [{ src: "a", height: 2160 }, { src: "b", height: 1080 }, { src: "c", height: 360, label: "Düşük" }]

export function QualityMenuLab() {
  let $log = "—"
  return <div sx={{ flex: ["row", "center"], gap: 4, p: 3 }}>
    {/* value: the choice ("auto" or an index); labels: own texts. */}
    <span class="lab-main"><QualityMenu sources={SOURCES} value={1} inverse={false} onChange={(v) => { $log = `seçim ${v}` }}
      labels={{ quality: "Çözünürlük", auto: (name) => `Kendiliğinden (${name})` }} /></span>
    {/* auto off, tags off, own class */}
    <span class="lab-bare"><QualityMenu sources={SOURCES} auto={false} tags={false} inverse={false} class="my-quality" /></span>
    <span class="lab-log" sx={{ text: "sm", color: "muted" }}>{() => $log}</span>
  </div>
}
