import { UpNext } from "march/video"

// UpNextLab: every UpNext prop in one place, so you can see what each one changes and copy the line you need.
// Props shown below: item, open, seconds, paused, autoplay, onPlay, onCancel, image, description, ring, cancelButton,
// labels, motion and class.
const ITEM = { title: "Mektup", subtitle: "S1 · B2", image: "/media/dusk.jpg", description: "Kumsala vuran bir şişe.", duration: 2490 }
const Box = (props: { children?: unknown }) => <div style={{ position: "relative", height: "14rem", borderRadius: "1rem", background: "var(--m-scrim)" }}>{props.children}</div>

export function UpNextLab() {
  let $log = "—"
  return <div sx={{ flex: "col", gap: 3 }}>
    {/* paused: holds the countdown (here always); labels: every text, countdown(s) and announce(s) as functions. */}
    <span class="lab-full"><Box><UpNext item={ITEM} open seconds={20} paused onPlay={(it) => { $log = `oynat: ${it.title}` }} onCancel={() => { $log = "vazgeç" }}
      labels={{ upNext: "Sonraki", playNow: "Hemen", cancel: "İptal", countdown: (s) => `${s} sn`, announce: (s) => `${s} saniye kaldı` }} /></Box></span>
    {/* every part off, motion off */}
    <span class="lab-bare"><Box><UpNext item={ITEM} open seconds={5} image={false} description={false} ring={false} cancelButton={false} motion={false} class="my-upnext" /></Box></span>
    <span class="lab-log" sx={{ text: "sm", color: "muted" }}>{() => $log}</span>
  </div>
}
