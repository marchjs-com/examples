// PodcastApp: MorphIcon where it earns its keep in a real app — a podcast app's top bar and episode list. The menu
// button's bars fold into a cross, each episode's play turns into pause, and "add to library" turns into a check.
//
// What it shows:
// - Inside an IconButton or a Button, MorphIcon is decoration (aria-hidden): the button's own name says what it does
//   NOW ("Menüyü kapat" / "Menüyü aç"), and `pressed` tells a screen reader the toggle's state.
// - One state drives both the icon and the name, so they can never disagree.
// - Only one episode plays at a time: pressing another one morphs the old pause back to play and the new play to pause.
// - The icon follows the text size (default 1.25em), so it fits a Button's label without a size prop.
// When to use it: any two-state control whose icon should show the change (menu/close, play/pause, add/added).
import { MorphIcon } from "march/animation"
import { Button, IconButton, Badge } from "march/ui"

const EPISODES = [
  { id: "e41", title: "Kahvenin kısa tarihi", show: "Merak Saati", length: "32 dk" },
  { id: "e42", title: "Şehirde kuş gözlemi", show: "Doğa Notları", length: "41 dk" },
  { id: "e43", title: "Uykunun bilimi", show: "Merak Saati", length: "27 dk" },
]

export function PodcastApp() {
  let $menu = false                 // is the side menu open?
  let $playing: string | null = null // the id of the episode that plays (one at a time)
  let $saved: string[] = []         // the ids added to the library
  const toggleSave = (id: string) => { $saved = $saved.includes(id) ? $saved.filter((x) => x !== id) : [...$saved, id] }
  return <div sx={{ flex: "col", gap: 0, radius: 3 }} style={{ border: "1px solid var(--m-border)", overflow: "hidden", maxWidth: "26rem" }}>
    {/* The top bar: the menu button's name changes with the state; the icon morphs menu ↔ close. */}
    <div sx={{ flex: "row", gap: 2, p: 2 }} style={{ alignItems: "center", background: "var(--m-surface-2)" }}>
      <IconButton label={$menu ? "Menüyü kapat" : "Menüyü aç"} pressed={$menu} on:click={() => { $menu = !$menu }}
        icon={<MorphIcon name={() => ($menu ? "close" : "menu")} />} />
      <strong>Dinle</strong>
      <span style={{ flex: "1" }} />
      <Badge>{() => `${$saved.length} kayıtlı`}</Badge>
    </div>
    {/* The menu itself: shown only while open (a real app would use a Drawer here). */}
    {() => $menu && <div sx={{ flex: "col", gap: 1, p: 3 }} style={{ background: "var(--m-surface)", borderBottom: "1px solid var(--m-border)" }}>
      <Button variant="ghost" icon="lucide:home">Ana sayfa</Button>
      <Button variant="ghost" icon="lucide:library">Kitaplığım</Button>
      <Button variant="ghost" icon="lucide:settings">Ayarlar</Button>
    </div>}
    {/* The episode list: play ↔ pause per row, plus ↔ check for the library. */}
    <div sx={{ flex: "col", gap: 2, p: 3 }}>
      {EPISODES.map((e) => (
        <div sx={{ flex: "row", gap: 2 }} style={{ alignItems: "center" }}>
          <IconButton variant="solid" shape="round" label={$playing === e.id ? `${e.title}: duraklat` : `${e.title}: oynat`}
            pressed={$playing === e.id} on:click={() => { $playing = $playing === e.id ? null : e.id }}
            icon={<MorphIcon name={() => ($playing === e.id ? "pause" : "play")} />} />
          <div sx={{ flex: "col" }} style={{ flex: "1", minWidth: "0" }}>
            <span>{e.title}</span>
            <span sx={{ text: "sm", color: "muted" }}>{`${e.show} · ${e.length}`}</span>
          </div>
          {/* A Button with text: the icon sits before the words and follows the text size. */}
          <Button size="sm" variant="ghost" on:click={() => toggleSave(e.id)}>
            <MorphIcon name={() => ($saved.includes(e.id) ? "check" : "plus")} />
            {() => ($saved.includes(e.id) ? "Kaydedildi" : "Kaydet")}
          </Button>
        </div>
      ))}
    </div>
  </div>
}
