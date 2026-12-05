// PostcardReset: the smallest ForgotPasswordForm — the reset link "travels" like a postcard: after sending, the card
// shows where it went and a short cooldown before you may send again.
//
// What it shows:
// - Two steps in one component: the e-mail first; when our `onSubmit({ email })` hook fulfils, the card turns into
//   "Check your inbox" with the address and a resend button that counts down (`cooldown`, in seconds).
// - `markIcon` replaces the envelope of the second step with any icon or text (here a postcard emoji).
// - The step change rises in on the motion engine; with reduced motion it just appears.
// When to use it: any app with passwords.
import { ForgotPasswordForm } from "march/account"

const wait = (ms: number) => new Promise((r) => setTimeout(r, ms))

export function PostcardReset() {
  return <div style={{ maxWidth: "26rem" }}>
    <ForgotPasswordForm markIcon="🏤" cooldown={10}
      // our hook: pretend to send; the component only shows busy / success / error from this promise
      onSubmit={async () => { await wait(700) }} />
  </div>
}
