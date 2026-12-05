// SmartLockLab: the full-featured SmartLock example; it uses every prop at least once.
//
// Props shown here: locked + setLocked (through bind:locked), name, battery, autoLock, lastEvent, hold, onLock,
// onUnlock, disabled, labels (locked, unlocked, locking, unlocking, jammed, hold, holdHint, lock, battery, autoLock,
// event), motion and class.
// Use it as a reference when you need one specific option: find the prop below, copy the line.
// SmartLockLab.test.tsx (next to this file) checks this example; it runs in MarchIDE's Tests tab when you save.
import { SmartLock, type LockEvent } from "march/home"
import { Toggle, Slider, Button, TextInput } from "march/ui"

// A fixed "last event" five minutes before the page opened; the lock writes "5 dakika önce" next to it.
const OPENED = Date.now()

export function SmartLockLab() {
  // Everything the panel changes, as signals.
  let $locked = true
  let $name = "Ön kapı"
  let $battery = 64
  let $auto = false
  let $jam = false
  let $off = false
  let $still = false
  let $last = "henüz yok"
  let $event: LockEvent = { who: "Ayşe", action: "locked", at: OPENED - 5 * 60000 }
  return <div class="lab-lock" sx={{ flex: "col", gap: 3 }}>
    <div sx={{ flex: ["row", "wrap"], gap: 2 }} style={{ alignItems: "center" }}>
      <Toggle label="Otomatik kilit" bind:value={$auto} />
      <Toggle label="Sıkışsın" bind:value={$jam} />
      <Toggle label="Devre dışı" bind:value={$off} />
      <Toggle label="Hareketsiz" bind:value={$still} />
      {/* A remote unlock, as a phone app would do it: we only flip the bound state, no hold needed. */}
      <Button size="sm" variant="ghost" on:click={() => { $locked = false }}>Uzaktan aç</Button>
    </div>
    <div sx={{ flex: ["row", "wrap"], gap: 3 }}>
      <div style={{ minWidth: "14rem" }}>
        <Slider aria-label="Pil" min={0} max={100} step={1} bind:value={$battery} format={(v: number) => `pil %${v}`} />
      </div>
      <TextInput aria-label="Kapının adı" bind:value={$name} />
    </div>
    <p sx={{ text: "sm", color: "muted" }}>{() => `son: ${$last}`}</p>
    {/* The props, group by group:
        - locked / bind:locked: written back only after the hook succeeds, so it always matches the real door.
        - name: the region's title. battery: 0–100; the badge warns under 40 and turns red under 20.
        - autoLock: seconds after which an unlocked door locks itself (0 / unset: never); the "Otomatik kilit" toggle
          sets 30 s and a countdown line appears while the door is open.
        - lastEvent: { who, action, at } under the lock. hold: ms to keep pressing before it opens (default 900).
        - onUnlock / onLock: may return a promise ("Açılıyor…" until it settles); a throw or rejection shows "Sıkıştı"
          and the error's message. Here they are synchronous, so the tests need no timers.
        - disabled: nothing can be pressed. labels: every text; battery, autoLock and event are functions.
        - motion: false / "none" stops the padlock spring and the shake; reduced motion does the same by itself.
        - class: our class on the root. */}
    <SmartLock class="lab-lock-door" bind:locked={$locked} name={() => $name} battery={() => $battery}
      autoLock={() => ($auto ? 30 : 0)} lastEvent={() => $event} hold={1200} disabled={() => $off}
      motion={() => ($still ? "none" : true)}
      onUnlock={() => {
        if ($jam) throw new Error("Sürgü takıldı")
        $event = { who: "Laboratuvar", action: "unlocked", at: Date.now() }
        $last = "açıldı"
      }}
      onLock={() => {
        if ($jam) throw new Error("Sürgü takıldı")
        $event = { who: "Laboratuvar", action: "locked", at: Date.now() }
        $last = "kilitlendi"
      }}
      labels={{
        locked: "Kilitli", unlocked: "Açık", locking: "Kilitleniyor…", unlocking: "Açılıyor…", jammed: "Sıkıştı",
        hold: "Açmak için basılı tut", holdHint: "Halka dolana dek basmaya devam edin", lock: "Şimdi kilitle",
        battery: (p: number) => `Pil %${p}`, autoLock: (sec: number) => `${sec} sn sonra kilitlenir`,
        event: (e: LockEvent, when: string) => `${e.who ?? "Biri"} ${e.action === "locked" ? "kilitledi" : "açtı"} · ${when}`,
      }} />
  </div>
}
