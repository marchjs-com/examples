import { TextInput, Button, Card } from "march/ui"
import { ListenTogether, PlayButton, TimeDisplay, Seekbar } from "march/player"
import { mediaPlayer } from "march/av"
import { roomFromUrl } from "march/av/sync"

// WatchParty: a listening party. A friend who opens an invite link (?listen=...) joins that room as a guest; anyone
// who opens the page without one starts their own room and becomes the host. First you type your name and press the
// join button, then the sync panel appears with reactions.
// Use this pattern for any "join by link" flow: roomFromUrl() reads the room from the address, so the same page
// serves both the host and the guests.
export function WatchParty() {
  // roomFromUrl() returns the room named in the page address, or null. With no invite we invent a short random room.
  const invited = roomFromUrl()
  const room = invited ?? `parti-${Math.random().toString(36).slice(2, 7)}`
  // A virtual 30-minute player (manager: false keeps it out of the global player manager).
  const player = mediaPlayer({ id: "cuma", src: "demo:cuma", title: "Cuma akşamı listesi", artist: "Kulüp DJ'i" }, { duration: 1800, manager: false })
  // Reactive state: the name typed in the field and whether the user has pressed the join button.
  let $name = "Misafir"
  let $joined = false
  return <Card title="Cuma akşamı listesi">
    <div sx={{ flex: "col", gap: 3 }}>
      {/* Before joining: a name field and one button. bind:value keeps $name in step with the field. The button says
          "Partiye katıl" (join the party) for an invited guest and "Parti kur" (start a party) for a new host. After
          the click the whole row is removed. */}
      {() => ($joined ? null : <div sx={{ flex: ["row", "center"], gap: 2 }}>
        <TextInput bind:value={$name} aria-label="Adınız" placeholder="Adınız" />
        <Button variant="primary" on:click={() => { $joined = true }}>{invited ? "Partiye katıl" : "Parti kur"}</Button>
      </div>)}
      {/* The usual player controls, all bound to the same player: they show and drive the shared timeline. */}
      <Seekbar player={player} />
      <div sx={{ flex: ["row", "center"], gap: 2 }}>
        <PlayButton player={player} size="sm" />
        <TimeDisplay player={player} size="sm" />
      </div>
      {/* The sync panel exists only after joining, so nothing is shared before the user agrees. host={!invited}: only
          the person who created the room leads it. name={$name} passes the name typed before joining (the field is gone once
          the panel exists, so it cannot change afterwards). reactions are the emoji buttons; announce tells screen readers about joins and reactions. */}
      {() => ($joined ? <ListenTogether player={player} room={room} name={$name} host={!invited} reactions={["🔥", "💃", "🎉", "🙌"]} announce /> : null)}
    </div>
  </Card>
}
