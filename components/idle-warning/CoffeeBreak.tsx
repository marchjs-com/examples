// CoffeeBreak: the smallest useful IdleWarning — leave the page alone for 8 seconds and it asks whether you went for a
// coffee; if you do not answer within 10 seconds, a coffee cup takes over the screen.
//
// What it shows:
// - IdleWarning watches activity through the IdleManager (march/managers/idle): moving the mouse, typing, scrolling or
//   touching starts the wait over. Nothing here listens to events itself.
// - `timeout` is the quiet time before the dialog, `countdown` how long the dialog counts down (its ring runs down).
// - `labels` gives it our own words; `onStay` (the main button) and `onTimeout` (the end) are plain functions here.
// When to use it: anything that should pause, lock or sign out when nobody is there (a kiosk, a video call, a bank).
import { Button } from "march/ui"
import { IdleWarning } from "march/guide"

export function CoffeeBreak() {
  // false while we are "on a break": the cup shows and the warning stops watching (enabled).
  let $here = true
  return <div sx={{ flex: "col", gap: 2, p: 3 }}>
    {() => ($here
      ? <p sx={{ color: "muted" }}>Sayfaya 8 saniye dokunmayın; fareyi oynatmak süreyi baştan başlatır.</p>
      : <div sx={{ flex: "col", gap: 1 }}>
          <p style={{ fontSize: "4rem", margin: "0" }}>☕</p>
          {/* Coming back: turning `enabled` on again starts a fresh wait. */}
          <p sx={{ color: "muted" }}>Mola zamanı.</p>
          <Button size="sm" on:click={() => { $here = true }}>Geri döndüm</Button>
        </div>)}
    {/* The warning. It draws nothing until the wait is over; then a dialog that a stray click cannot close. */}
    <IdleWarning timeout={8000} countdown={10_000} enabled={() => $here}
      labels={{ title: "Kahveye mi gittin?", message: (time: string) => `${time} sonra mola başlıyor`, stay: "Buradayım" }}
      onStay={() => { /* nothing to refresh: staying simply starts the wait over */ }}
      onTimeout={() => { $here = false }} />
  </div>
}
