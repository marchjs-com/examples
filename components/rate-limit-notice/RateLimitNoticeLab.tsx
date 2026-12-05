// RateLimitNoticeLab: the full-featured RateLimitNotice example; it uses every prop at least once.
//
// Props shown here: retryAfter, quota, now, look, indicator, tone, guard, onReady, labels, icon, motion, class and
// children.
// Use it as a reference when you need one specific option: find the prop below, copy the line.
// RateLimitNoticeLab.test.tsx (next to this file) checks this example; it runs in MarchIDE's Tests tab when you save.
import { Button } from "march/ui"
import { RateLimitNotice } from "march/guide"
import { rateLimit } from "march/managers/rate"
import { animate } from "march/motion"

// The Lab's clock starts at a fixed moment, so the tests see the same times on every machine and every day.
const START = new Date(2026, 5, 15, 9, 0).getTime()

export function RateLimitNoticeLab() {
  // The stage clock (a signal: the countdown follows it at once), the wait, the look switches and a log.
  let $now = START
  let $retry: number | Date | null = null
  let $banner = false
  let $guard = true
  let $own = false
  let $log = "—"
  let $sent = 0
  // A quota of our own: one export per minute. The second notice below reads it by itself.
  const exports = rateLimit().quota("lab-export", { limit: 1, per: "1m" })
  return <div sx={{ flex: "col", gap: 2 }}>
    <div sx={{ flex: ["row", "wrap"], gap: 2 }}>
      <Button size="sm" variant="primary" on:click={() => { $retry = 42 }}>429: 42 sn</Button>
      <Button size="sm" on:click={() => { $retry = new Date($now + 90_000) }}>Bitiş tarihi: 1,5 dk</Button>
      <Button size="sm" on:click={() => { $now = $now + 10_000 }}>10 sn ileri</Button>
      <Button size="sm" on:click={() => { $banner = !$banner }}>{() => ($banner ? "Satır yap" : "Şerit yap")}</Button>
      <Button size="sm" on:click={() => { $guard = !$guard }}>{() => ($guard ? "Düğmeyi serbest bırak" : "Düğmeyi beklet")}</Button>
      <Button size="sm" on:click={() => { $own = !$own }}>{() => ($own ? "Hazır hareket" : "Kendi hareketim")}</Button>
    </div>
    <p sx={{ text: "sm", color: "muted" }}>{() => `Gönderilen: ${$sent} · son olay: ${$log}`}</p>
    {/* The props, group by group (drawn again when a switch changes):
        - class: our class (the tests find the notice by it).
        - retryAfter: seconds from now (a 429's Retry-After) or the Date it ends; null clears it.
        - now: the clock. Ours reads $now, so "10 sn ileri" moves the countdown at once. Default: Date.now.
        - look / indicator / tone: inline line or banner Alert; a ring, a bar or false (inline then shows `icon`).
        - guard: hold the button inside (disabled + aria-describedby); false leaves it alone.
        - onReady: once, when the time is up; we clear $retry so the next wait is a new value.
        - labels: every text; `message` gets the time ("0:42") and the seconds.
        - icon: the clock of an inline notice without a meter, and the banner's icon.
        - motion: "rise" (default), "fade", "none" / false, or our own (el, shown) => playback (march/motion's
          animate here, which honours reduced motion).
        - children: the action it guards. */}
    {() => {
      const banner = $banner, guard = $guard, own = $own
      return <RateLimitNotice class="lab-rate" retryAfter={() => $retry} now={() => $now}
        look={banner ? "banner" : "inline"} indicator={banner ? "bar" : "ring"} tone={banner ? "danger" : "warn"} guard={guard}
        onReady={() => { $retry = null; $log = "hazır" }}
        labels={{ message: (time: string, s: number) => `Çok fazla deneme. ${time} sonra (${s} sn)`, title: "Biraz bekleyin", ready: "Şimdi deneyebilirsiniz" }}
        icon="lucide:timer"
        motion={own ? (el: HTMLElement, shown: boolean) => animate(el, { opacity: shown ? [0, 1] : [1, 0] }, { duration: 200 }) : "rise"}>
        <Button variant="primary" on:click={() => { $sent = $sent + 1 }}>Gönder</Button>
      </RateLimitNotice>
    }}
    {/* quota: a second notice driven by the rate manager alone (inline, text only with indicator={false}). */}
    <RateLimitNotice class="lab-quota" quota={exports} indicator={false} tone="neutral">
      <Button on:click={() => { if (exports.take()) $log = "dışa aktarıldı" }}>Dışa aktar</Button>
    </RateLimitNotice>
  </div>
}
