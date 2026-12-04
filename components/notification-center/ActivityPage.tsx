// ActivityPage: the real-life NotificationCenter example.
//
// What it shows: a full "Activity" page (inline: the panel sits in the page, no bell). Likes of one post stack under the
// newest ("+2 bildirim daha"), an invite has Accept / Decline buttons, older days have their own headings, and
// scrolling to the end loads older notifications with skeleton rows. The gear opens the settings: which kinds reach you
// in the app, as push or by e-mail, and quiet hours.
// When to use this pattern: the notifications page of a social or work app. Every action is optimistic: it shows at
// once and your hook is called; a hook that rejects (here "Reddet" on the invite fails once) undoes it.
//
// Animation: new items drop in, archived ones slide aside, stacks unfold, the settings pane slides over the list; all on
// the motion engine.
// Accessibility: Tab reaches the list, arrow keys move between notifications, Enter opens, Delete archives.
import { NotificationCenter, type NotificationItem, type NotificationPreferences } from "march/ui"

const H = 3_600_000, D = 24 * H
const now = Date.now()

export function ActivityPage() {
  let $items: NotificationItem[] = [
    { id: "l1", kind: "like", thread: "post-7", actors: [{ name: "Ayşe" }, { name: "Mert" }, { name: "Can" }], text: "fotoğrafını beğendi", time: now - 5 * 60_000 },
    { id: "l2", kind: "like", thread: "post-7", actors: [{ name: "Zeynep" }], text: "fotoğrafını beğendi", time: now - 40 * 60_000 },
    { id: "l3", kind: "like", thread: "post-7", actors: [{ name: "Kaan" }], text: "fotoğrafını beğendi", time: now - 2 * H },
    { id: "i1", kind: "invite", actors: [{ name: "Selin" }], text: "seni “Pazar Bisikleti” grubuna davet etti", time: now - 3 * H,
      actions: [{ id: "yes", label: "Kabul et", done: "Katıldın" }, { id: "no", label: "Reddet", variant: "ghost", done: "Reddedildi" }] },
    { id: "c1", kind: "comment", actors: [{ name: "Ece" }], text: "yorum yaptı", body: "Bu manzara harika, nerede çekildi?", time: now - D - 2 * H, read: true },
    { id: "s1", kind: "system", title: "Güvenlik", text: "Yeni bir cihazdan giriş yapıldı.", time: now - 3 * D, read: true },
  ]
  let $prefs: NotificationPreferences = { kinds: { like: { email: false } }, quiet: { on: true, from: "23:00", to: "07:30" } }
  let page = 0
  let failedOnce = false
  // Older notifications: three pages, then an empty array ends the loading.
  const older = () => new Promise((ok) => setTimeout(() => {
    page++
    ok(page > 3 ? [] as NotificationItem[] : [{ id: `o${page}`, kind: "follow", actors: [{ name: `Takipçi ${page}` }], text: "seni takip etmeye başladı", time: now - (4 + page) * D, read: true }])
  }, 800))
  // The invite's "Reddet" fails the first time (the server stand-in rejects), so you can watch the rollback.
  const act = (_item: unknown, id: string) => (id === "no" && !failedOnce ? (failedOnce = true, Promise.reject(new Error("offline"))) : undefined)
  return <div style={{ height: "520px" }}>
    {/* inline: the panel in the page. loadMore: older items at the end. bind:preferences: the settings pane's values. */}
    <NotificationCenter inline bind:items={$items} loadMore={older} onAction={act} bind:preferences={$prefs}
      filters={["all", "unread", { id: "social", label: "Sosyal", kinds: ["like", "comment", "follow"] }]} />
  </div>
}
