// MorningRoutine: the smallest fun OnboardingChecklist — a morning routine you tick off. Every step's button marks it
// done; at 100% the ring bursts quietly and the card says you are ready for the day.
//
// What it shows:
// - steps: { id, title, description?, action?, skippable? } each. The first step not done opens by itself.
// - onAction is the step button's hook: returning `true` marks the step done (no state of ours needed: the checklist
//   keeps the done ids itself when there is no bind:done).
// - labels: the heading, the "3 of 5" line and the final message, in our words.
// - The burst at 100% and the drawn checks play on the motion engine; reduced motion keeps them still.
// When to use it: any short list of things to do once, where finishing should feel good.
import { OnboardingChecklist } from "march/guide"

const STEPS = [
  { id: "water", title: "Bir bardak su iç", action: "İçtim 💧" },
  { id: "stretch", title: "5 dakika esne", description: "Boyun, omuz, sırt: yavaş ve derin nefesle.", action: "Esnedim 🧘" },
  { id: "plan", title: "Günün üç işini yaz", action: "Yazdım ✍️" },
  { id: "walk", title: "Kısa bir yürüyüş", action: "Yürüdüm 🚶", skippable: true },
]

export function MorningRoutine() {
  return <div style={{ maxWidth: "24rem" }}>
    {/* collapsible={false}: this card has no fold button; there is no onDismiss, so no dismiss button either. */}
    <OnboardingChecklist steps={STEPS} collapsible={false} onAction={() => true}
      labels={{ title: "Günaydın ☀️", progress: (n: number, all: number) => `${all} adımın ${n} tanesi bitti`, complete: "Güne hazırsın!", completeText: "Harika bir gün geçir." }} />
  </div>
}
