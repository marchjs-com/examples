// ProfileSetup: the profile card of a new member in a team app. Each missing step opens its editor through a hook
// that takes a moment (a pretend server); when it resolves, the app marks the step done and the ring glides on.
//
// What it shows:
// - `onAction(step)` may return a promise: the step's button is busy while it runs, and a rejection shows its
//   message under the step (here verifying the phone fails the first time, like a wrong code would).
// - The "next best step" is the open step that adds the most (its button is primary); `next` can name another.
// - Done steps stay, ticked, so the person sees progress; `hideDone` would leave only what is missing.
// - At 100% `onComplete` runs once (a good moment for a toast or a badge); the steps fold under a short, quiet
//   celebration and a "Show steps" toggle brings them back.
// How to adapt: derive `done` from your user record (`done: !!user.photo`), and open your real editors in onAction.
import { ProfileCompletion } from "march/account"

type Step = { id: string; label: string; hint?: string; weight?: number; done?: boolean; action?: string }

const wait = (ms: number) => new Promise((r) => setTimeout(r, ms))
let phoneTries = 0

export function ProfileSetup() {
  let $steps: Step[] = [
    { id: "photo", label: "Profil fotoğrafı ekle", hint: "Ekip seni tanısın", weight: 2, done: true, action: "Yükle" },
    { id: "title", label: "Unvanını yaz", hint: "Örneğin: Ürün tasarımcısı", weight: 1, done: true, action: "Yaz" },
    { id: "phone", label: "Telefonunu doğrula", hint: "Hesap kurtarma için gerekli", weight: 3, action: "Doğrula" },
    { id: "timezone", label: "Saat dilimini seç", hint: "Toplantılar doğru saatte görünsün", weight: 2, action: "Seç" },
    { id: "team", label: "Bir ekibe katıl", weight: 2, action: "Ekiplere bak" },
  ]
  let $toast = ""
  // Opening an editor and saving takes a moment; the phone check fails once.
  const open = async (s: Step) => {
    await wait(700)
    if (s.id === "phone" && phoneTries++ === 0) throw new Error("Kod yanlış görünüyor. Yeniden deneyin.")
    $steps = $steps.map((x) => (x.id === s.id ? { ...x, done: true } : x))
  }
  return <div sx={{ flex: "col", gap: 2, p: 3 }} style={{ maxWidth: "34rem", borderRadius: "14px", background: "var(--m-surface-2)" }}>
    <ProfileCompletion steps={() => $steps} onAction={open} onComplete={() => { $toast = "Profilin tamam: artık herkes seni bulabilir." }} />
    <p sx={{ text: "sm", color: "muted" }} aria-live="polite">{() => $toast}</p>
  </div>
}
