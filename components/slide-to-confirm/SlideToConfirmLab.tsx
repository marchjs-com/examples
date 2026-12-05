// SlideToConfirmLab: the full-featured SlideToConfirm example; it uses every prop at least once.
//
// Props shown here: onConfirm, onCancel, threshold, tone, size, icon, doneIcon, disabled, resetAfter, reset, haptic,
// labels, motion and class.
// Use it as a reference when you need one specific option: find the prop below, copy the line.
// SlideToConfirmLab.test.tsx (next to this file) checks this example; it runs in MarchIDE's Tests tab when you save.
import { Button } from "march/ui"
import { SlideToConfirm } from "march/confirm"
import { animate } from "march/motion"

export function SlideToConfirmLab() {
  // The Lab's own state: whether the server fails, a lock, our own motion, a counter that resets the slider, a log.
  let $fail = false
  let $locked = false
  let $own = false
  let $attempt = 0
  let $log = "—"
  return <div sx={{ flex: "col", gap: 3 }} style={{ maxWidth: "26rem" }}>
    <div sx={{ flex: ["row", "wrap"], gap: 2 }}>
      <Button size="sm" on:click={() => $fail = !$fail}>{() => ($fail ? "Sunucu çalışsın" : "Sunucu hata versin")}</Button>
      <Button size="sm" on:click={() => $locked = !$locked}>{() => ($locked ? "Kilidi aç" : "Kilitle")}</Button>
      <Button size="sm" on:click={() => $own = !$own}>{() => ($own ? "Hazır hareket" : "Kendi hareketim")}</Button>
      <Button size="sm" on:click={() => $attempt++}>Başa al</Button>
    </div>
    <p sx={{ text: "sm", color: "muted" }}>{() => `Son: ${$log}`}</p>
    {/* The props, group by group:
        - class: our class (the tests find the track by it).
        - threshold: how far (0–1) the thumb must go when let go; 0.8 here.
        - tone and size: the theme colour of the thumb and trail; sm / md / lg.
        - icon: the thumb's icon (the default arrow is mirrored in right-to-left pages); doneIcon: the mark when done.
        - disabled: reactive; resetAfter: ms after success before it slides back; reset: a value whose change slides
          it back at once.
        - haptic: the vibration at the end ("success" by default, false for none).
        - labels: every text; error(e) reads the error, value(percent, ready) is what screen readers hear for the
          thumb's position, button names the one-step screen-reader button.
        - motion: "spring" (default), "none" / false, or our own function called with the thumb and the phase; ours
          is a small pop with march/motion's animate (it honours reduced motion).
        - onCancel: given up before the threshold; onConfirm: the hook, a promise shows busy, then done or error. */}
    {() => {
      const own = $own
      return <SlideToConfirm class="lab-slide" threshold={0.8} tone="brand-purple" size="lg" icon="lucide:chevrons-right" doneIcon="lucide:badge-check"
        disabled={() => $locked} resetAfter={3000} reset={() => $attempt} haptic="medium"
        labels={{ label: "Siparişi onaylamak için kaydır", busy: "Onaylanıyor…", done: "Onaylandı", button: "Şimdi onayla",
          error: (e: unknown) => `Olmadı: ${(e as Error).message}`, value: (p: number, ready: boolean) => (ready ? "Hazır, Enter'a bas" : `%${p}`) }}
        motion={own ? (thumb: HTMLElement) => animate(thumb, { transform: ["scale(1)", "scale(1.15)", "scale(1)"] }, { duration: 260 }) : "spring"}
        onCancel={(p: number) => { $log = `vazgeçildi %${Math.round(p * 100)}` }}
        onConfirm={() => new Promise<void>((ok, no) => setTimeout(() => {
          if ($fail) { $log = "hata"; no(new Error("stok bitti")) } else { $log = "onaylandı"; ok() }
        }, 300))} />
    }}
  </div>
}
