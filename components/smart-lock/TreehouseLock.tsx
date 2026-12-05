// TreehouseLock: the smallest fun SmartLock. The secret treehouse club has a "smart" door: only members who hold the
// button long enough get in, and the lock tells everyone who came in last.
//
// What it shows:
// - Locked, the lock shows a big closed padlock and a hold button (HoldButton): the ring fills while you keep pressing,
//   so a quick accidental tap never opens the door. `hold` sets how long that takes (here a dramatic 1.5 s).
// - Unlocked, a "Lock" button closes it at once.
// - bind:locked: the lock writes its state back into $locked after the hook succeeds; our sign reacts to it.
// - lastEvent: "who did what, when" under the lock; labels.event writes it in our own words.
// - The padlock springs open and closed; with reduced motion it just switches (no setting needed).
// Keyboard: hold Space or Enter on the button, just like a long press.
// When to use it: any "are you sure?" action that a long press makes safe: a game door, a delete, a launch.
import { SmartLock, type LockEvent } from "march/home"

export function TreehouseLock() {
  let $locked = true
  // The last event: who opened or closed the door. Our hooks below update it.
  let $event: LockEvent = { who: "Kaptan Ece", action: "locked", at: Date.now() - 3 * 60000 }
  return <div sx={{ flex: "col", gap: 3 }} style={{ maxWidth: "20rem" }}>
    {/* Our own sign on the tree, following bind:locked. */}
    <p sx={{ text: "lg" }}>{() => ($locked ? "🌳🔒 Kulüp toplantısı: yalnız üyeler!" : "🌳🎉 İçerisi kurabiye dolu, buyurun!")}</p>
    {/* onUnlock / onLock: here they only update the last event; a real lock would await its device here. */}
    <SmartLock bind:locked={$locked} name="Ağaç ev kapısı" battery={73} hold={1500} lastEvent={() => $event}
      onUnlock={() => { $event = { who: "Sen", action: "unlocked", at: Date.now() } }}
      onLock={() => { $event = { who: "Sen", action: "locked", at: Date.now() } }}
      labels={{
        hold: "Parolayı fısılda (basılı tut)", lock: "Kapıyı kapat",
        event: (e: LockEvent, when: string) => `${e.who ?? "Biri"} kapıyı ${e.action === "locked" ? "kapattı" : "açtı"} · ${when}`,
      }} />
  </div>
}
