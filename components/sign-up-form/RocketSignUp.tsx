// RocketSignUp: a playful SignUpForm — the strength meter drives a little rocket: the stronger the password, the
// higher it flies. A small creative use of the form's own rules.
//
// What it shows:
// - The rules checklist and the meter tick while typing; the form reads them from `rules` (default: at least 8
//   characters, a letter, a number, a symbol). Every rule must be met before `onSubmit` is called.
// - `strength(password)` replaces the meter's score (0–4). We compute our own score AND keep it in a signal, so the
//   rocket beside the form follows the same number.
// - `parts` drops the name field and the providers: e-mail + password only.
// When to use it: a sign-up where the password matters and you want people to see why.
import { SignUpForm } from "march/account"

const wait = (ms: number) => new Promise((r) => setTimeout(r, ms))

export function RocketSignUp() {
  // The score the meter shows (0–4), mirrored for the rocket.
  let $score = 0
  let $done = ""
  // Our own score: one point per kind of character and one for a long password.
  const strength = (p: string) => {
    const s = [/\p{Ll}/u, /\p{Lu}/u, /\p{N}/u, /[^\p{L}\p{N}\s]/u].filter((re) => re.test(p)).length - 1 + ([...p].length >= 14 ? 1 : 0)
    $score = Math.max(0, Math.min(4, s))
    return $score
  }
  return <div sx={{ flex: "row", gap: 4 }} style={{ alignItems: "flex-end", flexWrap: "wrap" }}>
    <SignUpForm parts={["meter", "rules"]} strength={strength} title="Fırlatmaya hazır mısın?" subtitle="Güçlü bir parola roketi uçurur"
      onSubmit={async () => { await wait(600) }} onSuccess={({ email }: { email: string }) => { $done = `${email} yörüngede! 🛰️` }} />
    {/* The rocket: its height follows $score (a style object; the transition uses the theme's duration token). */}
    <div aria-hidden="true" style={{ height: "14rem", width: "4rem", position: "relative", borderRadius: "2rem", background: "var(--m-surface-2)" }}>
      <span style={() => ({ position: "absolute", insetInlineStart: "1rem", bottom: `${0.5 + $score * 2.6}rem`, fontSize: "2rem", transition: "bottom var(--m-dur-slow) var(--m-ease)" })}>🚀</span>
    </div>
    <p sx={{ text: "sm", color: "muted" }}>{() => $done}</p>
  </div>
}
