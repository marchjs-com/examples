// ProfileCompletionLab: the full-featured ProfileCompletion example; it uses every prop at least once.
//
// Props shown here: steps, onAction, onComplete, variant, weights, next, collapse, celebrate, hideDone, renderStep,
// checkIcons, labels, motion and class.
// Use it as a reference when you need one specific option: find the prop below, copy the line.
// ProfileCompletionLab.test.tsx (next to this file) checks this example; it runs in MarchIDE's Tests tab when you save.
import { Button } from "march/ui"
import { ProfileCompletion } from "march/account"
import { animate } from "march/motion"

type Step = { id: string; label: string; hint?: string; weight?: number; done?: boolean; action?: string }

const START: Step[] = [
  { id: "name", label: "Adını yaz", weight: 1, done: true },
  { id: "photo", label: "Fotoğraf ekle", hint: "Kare bir fotoğraf en iyisi", weight: 2, action: "Yükle" },
  { id: "bio", label: "Kendini anlat", weight: 1, action: "Yaz" },
]

export function ProfileCompletionLab() {
  // The Lab's own state: the steps, how many times onComplete ran, and switches that change the props live.
  let $steps: Step[] = START
  let $completed = 0
  let $bar = false
  let $hideDone = false
  let $log = "—"
  return <div sx={{ flex: "col", gap: 2 }} style={{ maxWidth: "34rem" }}>
    <div sx={{ flex: ["row", "wrap"], gap: 2 }}>
      <Button size="sm" on:click={() => $bar = !$bar}>{() => ($bar ? "Halka" : "Çubuk")}</Button>
      <Button size="sm" on:click={() => $hideDone = !$hideDone}>{() => ($hideDone ? "Tamamlananları göster" : "Tamamlananları gizle")}</Button>
      <Button size="sm" on:click={() => { $steps = START; $log = "—" }}>Baştan</Button>
    </div>
    <p sx={{ text: "sm", color: "muted" }}>{() => `Tamamlanma: ${$completed} · son istek: ${$log}`}</p>
    {/* The props, group by group:
        - class: our class (the tests find the component by it).
        - steps: an accessor, so the component follows our list. onAction: a step's button; we mark it done.
        - onComplete: runs once when the percent reaches 100.
        - variant: "ring" or "bar" (switched live above). weights: the "+50%" badges.
        - next: which step to highlight; here always "bio" while it is open (default: the one that adds the most).
        - collapse / celebrate: fold the list at 100% under a quiet celebration (both on by default).
        - hideDone: leave out the done steps (switched live above).
        - renderStep: our own step text. checkIcons: own glyphs for done / open (CheckMark `icons`).
        - labels: every text the component writes (here a few, in our words).
        - motion: how the list folds: "slide", "fade", "none" / false, or a function (list, complete) => playback.
          Ours fades it with march/motion's animate, which honours reduced motion. */}
    <ProfileCompletion class="lab-profile"
      steps={() => $steps}
      onAction={(s: Step) => { $log = s.id; $steps = $steps.map((x) => (x.id === s.id ? { ...x, done: true } : x)) }}
      onComplete={() => { $completed++ }}
      variant={() => ($bar ? "bar" : "ring")}
      weights next="bio" collapse celebrate hideDone={() => $hideDone}
      renderStep={(s: Step) => <span>{s.label}{s.hint ? "" : " ✦"}</span>}
      checkIcons={{ yes: "✓", no: "○" }}
      labels={{ title: "Profilini doldur", complete: "Hepsi tamam", next: "Önce bu", left: (n: number) => `${n} adım daha`, show: "Adımları aç", hide: "Adımları kapat" }}
      motion={(el: HTMLElement, complete: boolean) => animate(el, { opacity: complete ? [1, 0] : [0, 1] }, { duration: 200 })} />
  </div>
}
