// OnboardingChecklistLab: the full-featured OnboardingChecklist example; it uses every prop at least once.
//
// Props shown here: steps, done / setDone (bind:done), skipped / setSkipped (bind:skipped), onAction, onSkip,
// onComplete, onDismiss, title, collapsed / setCollapsed (bind:collapsed), defaultCollapsed (in the comment below),
// collapsible, floating, ring, celebrate, finalMessage, color, labels, motion and class.
// Use it as a reference when you need one specific option: find the prop below, copy the line.
// OnboardingChecklistLab.test.tsx (next to this file) checks this example; it runs in MarchIDE's Tests tab when you save.
import { Button } from "march/ui"
import { OnboardingChecklist } from "march/guide"
import { animate } from "march/motion"

const STEPS = [
  { id: "profile", title: "Profilini tamamla", description: "Fotoğraf ve kısa bir tanıtım.", action: "Profili düzenle" },
  { id: "team", title: "Ekibini davet et", action: "Davet et", skippable: true },
  { id: "app", title: "Mobil uygulamayı indir", action: false as const, skippable: true },
]

export function OnboardingChecklistLab() {
  // The Lab's own state: done and skipped ids, the folded state, whether the card is gone, and a log of the hooks.
  let $done: string[] = []
  let $skipped: string[] = []
  let $folded = false
  let $gone = false
  let $log = "—"
  return <div sx={{ flex: "col", gap: 3 }}>
    <div sx={{ flex: ["row", "wrap"], gap: 2 }}>
      <Button size="sm" on:click={() => $folded = !$folded}>{() => ($folded ? "Dışarıdan aç" : "Dışarıdan küçült")}</Button>
      <Button size="sm" on:click={() => { $done = []; $skipped = []; $gone = false; $log = "baştan" }}>Baştan başla</Button>
    </div>
    <p sx={{ text: "sm", color: "muted" }}>{() => `Biten: ${$done.join(", ") || "—"} · atlanan: ${$skipped.join(", ") || "—"} · son: ${$log}`}</p>
    {/* The props, group by group:
        - class: our class (the tests find the root by it).
        - steps: { id, title, description, action (text, or false for no button), icon, skippable }.
        - bind:done / bind:skipped: the ids are ours; the card reads and writes them.
        - onAction: the step button's hook; `true` marks the step done. A promise shows busy, a rejection its error.
        - onSkip, onComplete (once at 100%), onDismiss (shows the × button).
        - title: the heading (labels.title is the same text for the pill's name).
        - bind:collapsed: folded into the pill, controlled; without it, defaultCollapsed={true} would start folded.
        - collapsible: the fold button (true by default); floating: pinned to the screen's corner (off here).
        - ring: the progress ring; celebrate: the burst at 100% (true, false, or our own function on the ring);
          finalMessage: what replaces the steps at 100% (true = the built-in message, false, or our own node).
        - color: a theme colour token for the ring, the checks and the buttons.
        - labels: every text; progress is a function of (finished, total).
        - motion: "pop" (default), "none" / false, or our own function called with the element and the phase
          ("expand", "collapse", "complete"); ours fades with march/motion's animate (it honours reduced motion). */}
    {() => ($gone ? <p>Liste kapatıldı.</p> : <OnboardingChecklist class="lab-ob" steps={STEPS}
      bind:done={$done} bind:skipped={$skipped} bind:collapsed={$folded}
      onAction={(s: { id: string }) => new Promise<boolean>((ok) => setTimeout(() => { $log = `eylem ${s.id}`; ok(true) }, 200))}
      onSkip={(s: { id: string }) => { $log = `atlandı ${s.id}` }}
      onComplete={() => { $log = "tamamlandı" }}
      onDismiss={() => { $gone = true; $log = "kapatıldı" }}
      title="Hoş geldin, Deniz" collapsible floating={false} ring
      celebrate={(el: HTMLElement) => animate(el, { transform: ["rotate(0deg)", "rotate(360deg)"] }, { duration: 600 })}
      finalMessage={<p sx={{ p: 3 }}>🎉 Hepsi tamam! Keyfini çıkar.</p>}
      color="brand-green"
      labels={{ title: "Hoş geldin", progress: (n: number, all: number) => `${n}/${all} tamam`, start: "Başla", skip: "Şimdi değil",
        done: "Bitti", notDone: "Bekliyor", skipped: "Atlandı", collapse: "Küçült", expand: "Listeyi aç", dismiss: "Listeyi kapat" }}
      motion={(el: HTMLElement, phase: string) => (phase === "complete" ? undefined : animate(el, { opacity: [0, 1] }, { duration: 200 }))} />)}
  </div>
}
