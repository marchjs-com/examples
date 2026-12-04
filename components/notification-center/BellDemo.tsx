// BellDemo: the creative-but-minimal NotificationCenter example.
//
// What it shows: a bell. Press "Bildirim gönder" and a new notification arrives: the bell swings, the red badge pops
// and its number rolls. Open the bell to read them; opening one marks it read and its dot shrinks away.
// When to use this pattern: the bell in your app's top bar. Keep the items in a signal with bind:items, so reading,
// archiving and new arrivals all live in one array.
//
// Animation: the bell swing, the badge pop, items sliding in and the dot shrinking run on the motion engine; reduced
// motion and "Stop all" apply.
// Accessibility: the bell's name says the count ("Bildirimler, 2 okunmamış"); the list is a feed of articles.
import { NotificationCenter, Button, type NotificationItem } from "march/ui"

const WHO = ["Ayşe", "Mert", "Ece", "Can"]
const WHAT = [{ kind: "like", text: "gönderini beğendi" }, { kind: "comment", text: "yorum yaptı" }, { kind: "follow", text: "seni takip etmeye başladı" }]

export function BellDemo() {
  let $items: NotificationItem[] = [{ id: 1, kind: "mention", actors: [{ name: "Deniz" }], text: "senden bahsetti", body: "@sen bu akşam geliyor musun?", time: Date.now() - 600_000 }]
  // A new notification: a random person and a random kind, now.
  const push = () => {
    const w = WHAT[Math.floor(Math.random() * WHAT.length)]!
    $items = [{ id: Date.now(), kind: w.kind, actors: [{ name: WHO[Math.floor(Math.random() * WHO.length)]! }], text: w.text, time: Date.now() }, ...$items]
  }
  return <div sx={{ flex: ["row", "center"], gap: 3, p: 4 }}>
    {/* bind:items: reading, archiving and snoozing write back into $items. preferences={false}: no settings pane here. */}
    <NotificationCenter bind:items={$items} preferences={false} />
    <Button size="sm" on:click={push}>Bildirim gönder</Button>
  </div>
}
