// HoldButtonLab: the full-featured HoldButton example; it uses every prop at least once.
//
// Props shown here: onConfirm, onCancel, duration, tone, variant, size, icon, doneIcon, disabled, resetAfter, reset,
// haptic, labels, motion, class and children.
// Use it as a reference when you need one specific option: find the prop below, copy the line.
// HoldButtonLab.test.tsx (next to this file) checks this example; it runs in MarchIDE's Tests tab when you save.
import { Button } from "march/ui"
import { HoldButton } from "march/confirm"
import { animate } from "march/motion"

export function HoldButtonLab() {
  // The Lab's own state: the look, whether the server fails, whether the button is locked, our own motion, a counter
  // whose change resets the button, and a log of what the hooks received.
  let $ring = false
  let $fail = false
  let $locked = false
  let $own = false
  let $attempt = 0
  let $log = "—"
  return <div sx={{ flex: "col", gap: 3 }}>
    <div sx={{ flex: ["row", "wrap"], gap: 2 }}>
      <Button size="sm" on:click={() => $ring = !$ring}>{() => ($ring ? "Dolgu görünümü" : "Halka görünümü")}</Button>
      <Button size="sm" on:click={() => $fail = !$fail}>{() => ($fail ? "Sunucu çalışsın" : "Sunucu hata versin")}</Button>
      <Button size="sm" on:click={() => $locked = !$locked}>{() => ($locked ? "Kilidi aç" : "Kilitle")}</Button>
      <Button size="sm" on:click={() => $own = !$own}>{() => ($own ? "Hazır hareket" : "Kendi hareketim")}</Button>
      <Button size="sm" on:click={() => $attempt++}>Sıfırla</Button>
    </div>
    <p sx={{ text: "sm", color: "muted" }}>{() => `Son: ${$log}`}</p>
    {/* The props, group by group (the look changes the component, fill <-> ring, so it is drawn again when $ring changes):
        - class: our class (the tests find the button by it).
        - variant: "fill" sweeps across a Button, "ring" fills a ring around a round IconButton.
        - size and icon: the icon sits before the label (the ring look shows only the icon).
        - doneIcon: the mark when it worked (true = the built-in check, false = none, or your own icon).
        - tone: any theme colour token; "danger" for deletes.
        - duration: ms to hold; short here so the Lab is quick to try.
        - disabled: reactive; a locked button ignores presses and keys.
        - resetAfter: ms after success before it is ready again; reset: a value whose change puts it back at once.
        - haptic: the vibration at the end ("success" by default; false for none, or another kind).
        - labels: every text; `error` may be a function that receives the error.
        - motion: "spring" (the fill springs back, the check pops), "none" / false, or our own function. Ours gets the
          root and the phase; here a small shake on release. animate() from march/motion honours reduced motion.
          The progress itself always shows (it is information), even with reduced motion.
        - onCancel: let go early (with how far it got); onConfirm: the hook, a promise shows busy, then done or error.
        - children: the label of the fill look (it wins over labels.label there). */}
    {() => {
      const ring = $ring
      return <HoldButton class="lab-hold" variant={ring ? "ring" : "fill"} size="md" icon="lucide:send" doneIcon="lucide:party-popper"
        tone="brand-blue" duration={600} disabled={() => $locked} resetAfter={4000} reset={() => $attempt} haptic="heavy"
        labels={{ label: "Bülteni gönder", holding: "Bırakma…", hint: "Göndermek için basılı tut", busy: "Gönderiliyor…", done: "Gönderildi",
          error: (e: unknown) => `Gönderilemedi: ${(e as Error).message}` }}
        motion={$own ? (el: HTMLElement, phase: string) => (phase === "release" ? animate(el, { transform: ["translateX(0px)", "translateX(-4px)", "translateX(4px)", "translateX(0px)"] }, { duration: 240 }) : undefined) : "spring"}
        onCancel={(p: number) => { $log = `vazgeçildi %${Math.round(p * 100)}` }}
        onConfirm={() => new Promise<void>((ok, no) => setTimeout(() => {
          if ($fail) { $log = "hata"; no(new Error("bağlantı yok")) } else { $log = "gönderildi"; ok() }
        }, 300))}>
        Bülteni 2.400 kişiye gönder
      </HoldButton>
    }}
  </div>
}
