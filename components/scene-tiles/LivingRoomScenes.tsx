// LivingRoomScenes: a realistic smart-home screen. Scenes set several devices at once; each press goes to the (pretend)
// home hub, so the tile shows a spinner until the hub answers, and a failure is written on the tile itself.
//
// What it shows:
// - onActivate(scene, on) returns a promise: the tile is busy (aria-busy + a named Spinner) until it settles. If it
//   rejects, the active scene stays as it was, the tile shakes and labels.failed writes the reason on it.
// - The "Tatil" scene is offline in this demo, so you can see the failure path.
// - disabled: a scene that cannot run now (the garden lights in daytime) is greyed out and skipped by the arrow keys.
// - size="sm": smaller tiles for a dense dashboard; detail lines say how many devices each scene touches.
// When to use it: home automation, meeting room presets, stage lighting cues, studio setups.
import { SceneTiles, type Scene } from "march/home"
import { Card } from "march/ui"

const SCENES: Scene[] = [
  { id: "sabah", name: "Günaydın", icon: "☀️", color: "brand-gold", detail: "Perdeler, kahve makinesi · 3 cihaz" },
  { id: "film", name: "Film gecesi", icon: "🎬", color: "brand-purple", detail: "Işıklar %10, perde, TV · 5 cihaz" },
  { id: "yemek", name: "Akşam yemeği", icon: "🍽️", color: "brand-orange", detail: "Sıcak ışık, müzik · 4 cihaz" },
  { id: "tatil", name: "Tatil", icon: "🧳", color: "brand-blue", detail: "Tüm ışıklar, termostat · 9 cihaz" },
  { id: "bahce", name: "Bahçe ışıkları", icon: "🌙", color: "brand-green", detail: "Gün batımından sonra", disabled: true },
]

// A pretend hub call: 600 ms, and the "tatil" scene fails because its devices are offline.
const hub = (s: Scene) => new Promise<void>((ok, no) =>
  setTimeout(() => (s.id === "tatil" ? no(new Error("2 cihaz çevrimdışı")) : ok()), 600))

export function LivingRoomScenes() {
  let $scene: string | string[] | null = "sabah"
  let $log = "Hazır."
  return <div style={{ maxWidth: "40rem" }}>
    <Card title="Salon sahneleri">
      <div sx={{ flex: "col", gap: 3 }}>
        <SceneTiles scenes={SCENES} bind:active={$scene} size="sm"
          onActivate={async (s: Scene) => { await hub(s); $log = `${s.name} çalıştırıldı.` }}
          labels={{
            label: "Salon sahneleri",
            running: (name: string) => `${name} çalıştırılıyor`,
            failed: (name: string, error: string) => `${name} olmadı: ${error}`,
          }} />
        <p sx={{ text: "sm", color: "muted" }} role="status">{() => $log}</p>
      </div>
    </Card>
  </div>
}
