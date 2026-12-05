// IdleWarningLab: the full-featured IdleWarning example; it uses every prop at least once.
//
// Props shown here: timeout, countdown, enabled, now, onStay, onSignOut, onTimeout, onWarn, onPhase, labels, ring,
// color, motion, class and children.
// Use it as a reference when you need one specific option: find the prop below, copy the line.
// IdleWarningLab.test.tsx (next to this file) checks this example; it runs in MarchIDE's Tests tab when you save.
import { Button } from "march/ui"
import { IdleWarning } from "march/guide"

// The Lab's clock starts at a fixed moment, so the tests see the same times on every machine and every day.
const START = new Date(2026, 5, 15, 9, 0).getTime()
const TIMEOUT = 20_000

export function IdleWarningLab() {
  // The stage clock (a signal: the warning follows it at once), whether it watches, the ring and motion switches,
  // and a log of what the warning told us.
  let $now = START
  let $on = true
  let $ring = true
  let $still = false
  let $log = "—"
  let $phase = "active"
  return <div sx={{ flex: "col", gap: 2 }}>
    <div sx={{ flex: ["row", "wrap"], gap: 2 }}>
      <Button size="sm" variant="primary" on:click={() => { $now = $now + TIMEOUT }}>Beklemeyi atla</Button>
      <Button size="sm" on:click={() => { $now = $now + 15_000 }}>15 sn ileri</Button>
      <Button size="sm" on:click={() => { $on = !$on }}>{() => ($on ? "İzlemeyi durdur" : "İzlemeyi başlat")}</Button>
      <Button size="sm" on:click={() => { $ring = !$ring }}>{() => ($ring ? "Halkayı gizle" : "Halkayı göster")}</Button>
      <Button size="sm" on:click={() => { $still = !$still }}>{() => ($still ? "Hareket açık" : "Hareketsiz")}</Button>
    </div>
    <p sx={{ text: "sm", color: "muted" }}>{() => `Evre: ${$phase} · son olay: ${$log}`}</p>
    {/* The props, group by group (the warning is drawn again when a switch changes):
        - class: our class on the dialog (the tests find it by it).
        - timeout / countdown: 20 s of quiet, then a 30 s countdown (real apps: minutes).
        - enabled: watch only while true; turning it on starts the wait over.
        - now: the clock. Ours reads $now, so "Beklemeyi atla" opens the warning at once. Default: Date.now.
        - onStay: a promise keeps "Oturumda kal" busy; when it settles the wait starts over.
        - onSignOut: adds "Çıkış yap" (busy while its promise runs). onTimeout: once, when the count ends.
        - onWarn / onPhase: told when the dialog opens and on every phase ("active", "warning", "ended", "off").
        - labels: every text; `message` is a function because it carries the time ("0:42").
        - ring / color: the countdown ring and its theme colour.
        - motion: the dialog's entrance ("scale", "fade", "rise", "none") or false: nothing moves, the ring jumps.
        - children: one more line inside the dialog. */}
    {() => {
      const on = $on, ring = $ring, still = $still
      return <IdleWarning class="lab-idle" timeout={TIMEOUT} countdown={30_000} enabled={on} now={() => $now}
        onStay={() => new Promise<void>((done) => setTimeout(() => { $log = "kaldı"; done() }, 50))}
        onSignOut={() => { $log = "çıkış" }} onTimeout={() => { $log = "süre doldu" }}
        onWarn={() => { $log = "uyarı" }} onPhase={(p: string) => { $phase = p }}
        labels={{ title: "Hâlâ burada mısınız?", message: (time: string) => `${time} içinde çıkış yapılacak`, stay: "Oturumda kal", signOut: "Çıkış yap", failed: "Olmadı, yeniden deneyin" }}
        ring={ring} color="danger" motion={still ? false : "rise"}>
        <p sx={{ text: "sm", color: "muted" }}>Taslağınız kaydedildi.</p>
      </IdleWarning>
    }}
  </div>
}
