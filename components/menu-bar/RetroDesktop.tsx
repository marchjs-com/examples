import { MenuBar, Badge } from "march/ui"

// RetroDesktop: a tiny "desktop" whose menu bar repaints it. The Special menu holds radio entries (one of a group is
// checked) for the wallpaper and a submenu of greetings; the View menu holds an on / off entry for the clock.
// It shows the three kinds of entries a MenuBar menu can hold besides plain commands:
//   - radio entries: `radio: true` plus `checked` (an accessor), and onSelect sets your signal;
//   - check entries: `checked` alone, for an on / off choice;
//   - submenus: an entry with its own `items` opens a panel beside it (hover, → or Enter).
// Use this pattern for playful apps and games that want a classic desktop feel.

const WALLPAPERS = [
  { id: "teal", label: "Deniz yeşili", tone: "success" },
  { id: "dusk", label: "Akşam moru", tone: "primary" },
  { id: "sun", label: "Güneş", tone: "warn" },
]

export function RetroDesktop() {
  let $wall = "teal"
  let $clock = true
  let $hello = "Merhaba!"
  return <div sx={{ flex: "col", gap: 2 }}>
    <MenuBar label="Masaüstü menüsü" menus={[
      { label: "Özel", items: [
        // Radio entries: exactly one wallpaper is checked; picking one changes $wall.
        ...WALLPAPERS.map((w) => ({ label: w.label, radio: true, checked: () => $wall === w.id, onSelect: () => { $wall = w.id } })),
        "-",
        // A submenu: an entry with its own items.
        { label: "Selamla", items: [
          { label: "Türkçe", onSelect: () => { $hello = "Merhaba!" } },
          { label: "İngilizce", onSelect: () => { $hello = "Hello!" } },
          { label: "Japonca", onSelect: () => { $hello = "こんにちは!" } },
        ] },
      ] },
      { label: "Görünüm", items: [
        // A check entry: on / off, the check mark follows $clock.
        { label: "Saat", checked: () => $clock, onSelect: () => { $clock = !$clock } },
      ] },
    ]} />
    {/* The "desktop": a Badge in the wallpaper's tone with the greeting, and the clock when it is on. */}
    <div sx={{ flex: ["row", "center"], gap: 2, p: 4 }}>
      <Badge tone={WALLPAPERS.find((w) => w.id === $wall)!.tone as "success" | "primary" | "warn"} variant="solid">{$hello}</Badge>
      {$clock ? <Badge>{new Date().toLocaleTimeString("tr-TR", { hour: "2-digit", minute: "2-digit" })}</Badge> : null}
    </div>
  </div>
}
