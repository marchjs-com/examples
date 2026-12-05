// AutosaveIndicatorLab: the full-featured AutosaveIndicator example; it uses every prop at least once, and every
// option of the autosave() helper.
//
// Props shown here: status, savedAt, error, onRetry, autosave, now, compact, announce, icons, labels, motion and class.
// autosave() options: delay, maxWait, equals, online, now and flushOnHide.
// Use it as a reference when you need one specific option: find the prop below, copy the line.
// AutosaveIndicatorLab.test.tsx (next to this file) checks this example; it runs in MarchIDE's Tests tab when you save.
import { AutosaveIndicator, autosave } from "march/entry"
import { Button, TextInput } from "march/ui"
import { animate } from "march/motion"

type Status = "idle" | "dirty" | "saving" | "saved" | "error" | "offline"

export function AutosaveIndicatorLab() {
  // A fixed clock we move by hand, so "2 dakika önce" does not depend on when the example runs.
  let $now = new Date(2026, 5, 15, 12, 0).getTime()
  let $status: Status = "idle"
  let $retries = 0
  let $text = "Taslak"
  // The helper with every option: delay (ms of quiet), maxWait (save at least this often while typing goes on),
  // equals (when two values are the same), online (here always), now (our clock for savedAt) and flushOnHide (save
  // when the tab is hidden). Created once, here, not inside JSX.
  const helper = autosave(() => $text, () => new Promise((r) => setTimeout(r, 50)), {
    delay: 100, maxWait: 2000, equals: (a: string, b: string) => a === b, online: () => true, now: () => $now, flushOnHide: true,
  })
  return <div sx={{ flex: "col", gap: 3 }}>
    <div sx={{ flex: ["row", "wrap"], gap: 2 }}>
      {(["dirty", "saving", "saved", "error", "offline"] as Status[]).map((s) => <Button size="sm" on:click={() => $status = s}>{s}</Button>)}
      <Button size="sm" on:click={() => $now += 60_000}>+1 dakika</Button>
    </div>
    {/* Driven by props, group by group:
        - class: our class (the tests find it by it).
        - status: the state, from our buttons.
        - savedAt / now: when it was saved and our clock: "Kaydedildi · 2 dakika önce" (it follows $now).
        - error: its message becomes the tooltip of the error text.
        - onRetry: shows the Retry button in the error state.
        - icons: our own icon for "saved"; labels: every text (saved gets the relative time).
        - announce: saved / error / offline are said politely (the default, written out).
        - motion: our own entrance for each state, with march/motion's animate (reduced motion respected). */}
    <AutosaveIndicator class="lab-props" status={() => $status} savedAt={new Date(2026, 5, 15, 11, 58)} now={() => $now}
      error={new Error("Bağlantı koptu")} onRetry={() => { $retries++; $status = "saving" }}
      icons={{ saved: "lucide:cloud-check" }} announce
      labels={{ dirty: "Değişiklik var", saving: "Yazılıyor…", saved: (ago: string) => `Kaydedildi (${ago})`, justNow: "şimdi", error: () => "Kaydedilemedi!", retry: "Tekrar", offline: "Çevrimdışı" }}
      motion={(el: HTMLElement) => animate(el, { opacity: [0, 1], transform: ["translateY(-3px)", "none"] }, { duration: 160 })} />
    <p sx={{ text: "sm", color: "muted" }}>{() => `Yeniden deneme: ${$retries}`}</p>
    {/* Driven by the helper above; compact shows only the icon (the text is its tooltip); motion={false} swaps the
        states without a fade. */}
    <TextInput bind:value={$text} aria-label="Metin" />
    <AutosaveIndicator class="lab-helper" compact motion={false} now={() => $now}
      autosave={helper} />
  </div>
}
