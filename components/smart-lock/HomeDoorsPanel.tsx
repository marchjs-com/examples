// HomeDoorsPanel: a realistic smart-home screen with two doors. Each door talks to its (pretend) lock over the network:
// the hooks return promises, so the lock says "Unlocking…" until they settle, and a failure shows as "Jammed".
//
// What it shows:
// - onUnlock / onLock return promises: while one runs the lock is busy; a rejection keeps the old state, shakes the
//   padlock and shows the error's message (role="alert", so screen readers hear it).
// - autoLock: an unlocked front door locks itself again after 20 seconds; a countdown says when.
// - battery: the badge warns under 40 % and turns red under 20 % (the garage lock below is low).
// - lastEvent: who did what, and when ("Ayşe açtı · 5 dakika önce"), updated by our hooks.
// - The garage door "jams" on its first lock attempt, so you can see the failure path; the next try works.
// When to use it: home automation apps, office access panels, hotel room doors.
import { SmartLock, type LockEvent } from "march/home"
import { Card } from "march/ui"

// A pretend network call: resolves after `ms`, or rejects with a message.
const device = (ms: number, fail?: string) => new Promise<void>((ok, no) => setTimeout(() => (fail ? no(new Error(fail)) : ok()), ms))

// Turkish texts for both doors: the state words and the countdown.
const TEXTS = {
  locked: "Kilitli", unlocked: "Açık", locking: "Kilitleniyor…", unlocking: "Açılıyor…", jammed: "Sıkıştı",
  autoLock: (sec: number) => `${sec} sn sonra kendiliğinden kilitlenecek`,
}

export function HomeDoorsPanel() {
  let $front = true
  let $garage = false
  let $frontEvent: LockEvent = { who: "Ayşe", action: "locked", at: Date.now() - 5 * 60000 }
  let $garageEvent: LockEvent = { who: "Mehmet", action: "unlocked", at: Date.now() - 40 * 60000 }
  // The garage lock jams on its first attempt (a sticky bolt), then works.
  let tries = 0
  return <div sx={{ flex: ["row", "wrap"], gap: 3 }}>
    {/* The front door: a 20 s auto-lock and a healthy battery. */}
    <Card title="Ön kapı">
      <SmartLock bind:locked={$front} name="Ön kapı" battery={82} autoLock={20} lastEvent={() => $frontEvent} labels={TEXTS}
        onUnlock={async () => { await device(700); $frontEvent = { who: "Sen", action: "unlocked", at: Date.now() } }}
        onLock={async () => { await device(500); $frontEvent = { who: "Sen", action: "locked", at: Date.now() } }} />
    </Card>
    {/* The garage: a low battery (red badge) and a bolt that sticks once. */}
    <Card title="Garaj">
      <SmartLock bind:locked={$garage} name="Garaj kapısı" battery={14} lastEvent={() => $garageEvent} labels={TEXTS}
        onUnlock={async () => { await device(700); $garageEvent = { who: "Sen", action: "unlocked", at: Date.now() } }}
        onLock={async () => {
          tries++
          await device(600, tries === 1 ? "Sürgü takıldı; kapının tam kapandığından emin olun." : undefined)
          $garageEvent = { who: "Sen", action: "locked", at: Date.now() }
        }} />
    </Card>
  </div>
}
