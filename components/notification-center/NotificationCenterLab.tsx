// NotificationCenterLab: the full-featured NotificationCenter example; it uses every prop at least once.
//
// Props shown here: items, setItems (bind:items), source (in a comment), inline, open, setOpen (bind:open), defaultOpen,
// onOpenChange, filters, filter, setFilter (bind:filter), onFilterChange, groupBy, groupLabel, stack, kinds, tools,
// swipe, snoozeFor, onOpen, closeOnOpen, onRead, onReadAll, onArchive, onMute, onSnooze, onAction, loadMore, hasMore,
// loading, preferences, setPreferences, onPreferencesChange, channels, quietHours, bell, badge, badgeMax, header,
// footer, empty, renderItem, narrow, placement, announce, announceDelay, labels, motion, animations, color and class.
// Use it as a reference when you need one specific option: find the prop below, copy the line.
// NotificationCenterLab.test.tsx (next to this file) checks this example; it runs in MarchIDE's Tests tab when you save.
//
// Animation: `animations` sets each one: enter "rise", leave with own timing, the bell swing off, the rest default.
import { NotificationCenter, type NotificationItem, type NotificationPreferences } from "march/ui"
import { star } from "march/icons"

export function NotificationCenterLab() {
  let $items: NotificationItem[] = [
    { id: 1, kind: "like", actors: [{ name: "Ayşe" }], text: "beğendi", time: Date.now() - 60_000, thread: "p1" },
    { id: 2, kind: "like", actors: [{ name: "Mert" }], text: "beğendi", time: Date.now() - 120_000, thread: "p1" },
    { id: 3, kind: "star", title: "Rozet", text: "kazandın", time: Date.now() - 3_600_000 },
  ]
  let $open = false
  let $filter = "all"
  let $prefs: NotificationPreferences = {}
  let $log = ""
  const log = (s: string) => $log = s
  return <div sx={{ flex: "col", gap: 3 }}>
    {/* A bell with every option. (A NotificationManager inbox would be source="manager" instead of items.)
        - bind:items / bind:open / bind:filter / bind:preferences: two-way state. defaultOpen only matters without open.
        - filters: built-ins plus our own; groupBy="day" with our own groupLabel; stack threads; kinds: a new "star" kind.
        - tools / swipe / snoozeFor: the row actions. Every hook logs below.
        - loadMore + hasMore, loading: first-load skeletons (off here).
        - channels / quietHours: the settings pane. bell / badge / badgeMax: the trigger. header / footer / empty /
          renderItem (undefined keeps the built-in row). narrow / placement: where the panel opens.
        - announce / announceDelay / labels / motion / animations / color / class. */}
    <NotificationCenter class="lab-bell" bind:items={$items} bind:open={$open} defaultOpen={false} onOpenChange={(o: boolean) => log(`open:${o}`)}
      filters={["all", "unread", "mentions", { id: "stars", label: "Rozetler", kinds: ["star"] }]} bind:filter={$filter} onFilterChange={(f: string) => log(`filter:${f}`)}
      groupBy="day" groupLabel={(b: string) => (b === "today" ? "Bugün olanlar" : b)} stack kinds={{ star: { label: "Rozetler", icon: star, color: "brand-gold" } }}
      tools={["read", "archive", "snooze"]} swipe snoozeFor={60_000} onOpen={(n: NotificationItem) => log(`item:${n.id}`)} closeOnOpen={false}
      onRead={() => log("read")} onReadAll={() => log("readAll")} onArchive={() => log("archive")} onMute={() => log("mute")} onSnooze={() => log("snooze")}
      onAction={() => log("action")} loadMore={() => []} hasMore loading={false}
      bind:preferences={$prefs} onPreferencesChange={() => log("prefs")} channels={["inApp", "push"]} quietHours
      bell={undefined} badge={undefined} badgeMax={9} header={undefined} footer={<span class="lab-foot">Tümünü gör</span>} empty={undefined} renderItem={undefined}
      narrow="(max-width: 480px)" placement="bottom-end" announce announceDelay={800}
      labels={{ title: "Etkinlik", markAll: "Hepsini okundu yap", bellCount: (n: number) => `${n} yeni bildirim` }}
      motion animations={{ enter: "rise", leave: { duration: 160 }, bell: false }} color="brand-purple" />
    {/* The same items inline, without filters, tools, swipe or grouping, with motion off. */}
    <div style={{ height: "260px" }}>
      <NotificationCenter class="lab-inline" inline items={$items} filters={false} tools={false} swipe={false} groupBy={false} stack={false}
        preferences={false} header={false} motion={false} />
    </div>
    <span class="lab-log" sx={{ text: "sm", color: "muted" }}>{$log}</span>
  </div>
}
