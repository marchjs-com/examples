import { ListenTogether, PlayButton } from "march/player"
import { mediaPlayer } from "march/av"
import { listenTogether, type SyncMessage, type SyncReaction, type SyncStatus, type ListenTogether as Room } from "march/av/sync"

// ListenTogetherLab: every ListenTogether prop in one place, so you can see what each one changes and copy the line
// you need. ListenTogether is a panel for listening or watching in sync: it shows who is in the room, keeps every
// player on the same position, and lets people send emoji reactions. Use it for watch parties, shared playlists or
// any "same moment, different screens" experience.
//
// Props shown below: player, room, transport, sync, name, avatar, host, options, max, status, invite, inviteUrl,
// hostControls, reactions, burst, announce, motion, labels, onReaction, onReady, class.
// Two listeners live on the same page and talk through an in-memory transport ({ send, listen }), so the lab needs no
// network and no second tab.

// A transport is any object with send(message) and listen(handler) that returns an unsubscribe function. This one
// delivers every message to every subscriber in the same page; in your app it would be a WebSocket or a channel.
function memoryTransport() {
  const fns = new Set<(m: SyncMessage) => void>()
  return { send: (m: SyncMessage) => { for (const fn of [...fns]) fn(m) }, listen: (fn: (m: SyncMessage) => void) => { fns.add(fn); return () => { fns.delete(fn) } } }
}

export function ListenTogetherLab() {
  // One bus shared by both listeners: this is what puts them in the same "room".
  const bus = memoryTransport()
  // The host's player has a track; the guest's starts empty (null) and receives the track from the host.
  // manager: false keeps them out of the global player manager, so they do not pause each other.
  const hostPlayer = mediaPlayer({ id: "lab", src: "demo:lab", title: "Lab" }, { duration: 120, manager: false })
  const guestPlayer = mediaPlayer(null, { duration: 120, manager: false })
  // The guest uses the lower-level listenTogether() function: it returns a sync object that the component can take
  // through its `sync` prop (instead of room + transport). presence: false keeps the lab out of the app's presence list. The short heartbeat (400 ms) makes the guest announce
  // itself quickly, so the host's panel counts two listeners soon after the lab appears.
  const guest = listenTogether(guestPlayer, { room: "lab", transport: bus, id: "z-guest", name: "Misafir", presence: false, heartbeat: 400 })
  // Filled by the onReady / onReaction callbacks below, so you can watch the events fire.
  let $room: Room | null = null
  let $last = ""
  return <div sx={{ flex: "col", gap: 3 }}>
    {/* Play / pause for the host's player; the guest follows it. */}
    <PlayButton player={hostPlayer} size="sm" />
    {/* The host's panel, fully dressed.
        - room + transport: which room to join and how messages travel (here the in-memory bus).
        - name / avatar: how this listener appears to the others.
        - host: this listener leads the room; guests follow their position.
        - options: fine tuning of the sync engine: id, tolerance (ms of drift allowed before a nudge), hardSeek (ms of
          drift after which it jumps instead of nudging), nudge (the speed change used to catch up), heartbeat and
          presence. max={3} limits the room to three listeners.
        - status: a function that draws your own status text from the sync state (and drift); here a bold tag.
        - invite + inviteUrl: show an invite link built on that address (the room name is added as ?listen=lab).
        - hostControls: show the "only the host controls" switch.
        - reactions: the emoji buttons. burst: a function that draws the flying reaction yourself (here it just records
          the emoji on the layer). announce: tell screen readers about joins and reactions.
        - motion={false}: no animation; labels: replace any text, with {0} / {1} as placeholders. The Turkish strings
          are shown to the user, e.g. "{0} dinleyici" = "{0} listeners".
        - onReaction runs for every reaction in the room; onReady hands you the room object (its inviteUrl() is used
          in the log line below). */}
    <ListenTogether class="lab-host" player={hostPlayer} room="lab" transport={bus} name="Ev sahibi" avatar="/media/cover-1.jpg" host
      options={{ id: "a-host", tolerance: 50, hardSeek: 400, nudge: 0.02, heartbeat: 60_000, presence: false }} max={3}
      status={(s: SyncStatus, d: number) => <b class="lab-status">{s}{d ? ` ${d}` : ""}</b>} invite inviteUrl="https://ornek.test/parti"
      hostControls reactions={["🔥", "🎉"]} burst={(layer: HTMLElement, r: SyncReaction) => { layer.dataset.last = r.emoji }}
      announce motion={false} labels={{ listening: "{0} dinleyici", invite: "Çağır", hostOnly: "Yalnız ben yönetirim", reactions: "Tepkiler", reacted: "{0} → {1}" }}
      onReaction={(r: SyncReaction) => { $last = `${r.name}:${r.emoji}` }} onReady={(r: Room) => { $room = r }} />
    {/* The guest's panel: it brings its own sync object, so room and transport are not repeated. status (plain true)
        shows the built-in status text; reactions, hostControls and invite are switched off for a minimal panel. */}
    <ListenTogether class="lab-guest" player={guestPlayer} sync={guest} status reactions={false} hostControls={false} invite={false} />
    {/* The event log: the last reaction ("name:emoji") and the invite link the room produced. */}
    <small class="lab-out">{() => `${$last} · ${$room ? $room.inviteUrl("https://ornek.test/parti") : ""}`}</small>
  </div>
}
