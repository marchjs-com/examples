// VerifyCode: a real "enter the code we sent you" step. The pretend server answers like a real one: a wrong code three
// times in a row returns 429 with Retry-After: 30, and the form waits before it lets you try again.
//
// What it shows:
// - `retryAfter` takes the server's Retry-After in seconds (a Date works too). Setting it starts the wait; we set it
//   back to null in `onReady`, so the next 429 starts a new one.
// - `look="banner"` puts the notice above the form as an Alert with a bar that runs down; `labels.title` gives it a
//   bold first line. The verify button inside is held back until the time is up.
// - Screen readers hear the message once when the wait starts and "You can try again now." once when it ends (the
//   ticking text is never a live region).
// When to use it: sign-in, one-time codes, password reset, anything a server rate-limits.
import { Button, TextInput, Field } from "march/ui"
import { RateLimitNotice } from "march/guide"

// The pretend server: "123456" is right; the third wrong code in a row answers 429 with Retry-After: 30.
let wrong = 0
const verify = (code: string): Promise<{ status: number; retryAfter?: number }> => new Promise((done) => setTimeout(() => {
  if (code === "123456") { wrong = 0; done({ status: 200 }); return }
  wrong = wrong + 1
  done(wrong >= 3 ? { status: 429, retryAfter: 30 } : { status: 401 })
}, 400))

export function VerifyCode() {
  // The typed code, the server's wait (null: none), a line about the last answer, and busy while asking.
  let $code = ""
  let $retry: number | null = null
  let $msg = "Telefonunuza gelen 6 haneli kodu girin (doğrusu 123456)."
  let $busy = false
  const send = async () => {
    $busy = true
    const r = await verify($code)
    $busy = false
    if (r.status === 200) $msg = "Doğrulandı ✓"
    else if (r.status === 429) { $retry = r.retryAfter ?? 30; $msg = "Çok fazla yanlış kod." }
    else $msg = "Kod yanlış, yeniden deneyin."
  }
  return <div sx={{ flex: "col", gap: 3, p: 3 }} style={{ maxWidth: "24rem" }}>
    <Field label="Doğrulama kodu">
      <TextInput bind:value={$code} inputmode="numeric" autocomplete="one-time-code" />
    </Field>
    <p aria-live="polite" sx={{ text: "sm", color: "muted" }}>{() => $msg}</p>
    {/* The notice with the action it guards inside. onReady: clear the wait and reset the pretend counter. */}
    <RateLimitNotice retryAfter={() => $retry} look="banner" tone="danger" labels={{ title: "Biraz bekleyin" }}
      onReady={() => { $retry = null; wrong = 0; $msg = "Yeniden deneyebilirsiniz." }}>
      <Button variant="primary" loading={() => $busy} on:click={send}>Doğrula</Button>
    </RateLimitNotice>
  </div>
}
