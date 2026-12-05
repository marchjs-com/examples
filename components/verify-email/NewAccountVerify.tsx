// NewAccountVerify: the real step after sign-up — "enter the 6-digit code we sent to you", with resend, change e-mail
// and the server's answers (wrong code, too many tries, expired code).
//
// What it shows:
// - `email` goes into the sentence (bold, breaks anywhere when long).
// - Paste: a code copied from the e-mail ("482 913" with a space works too) fills every box and, because `autoSubmit`
//   is on by default, is checked at once. Typing the last digit does the same.
// - `onResend` adds the resend button; `cooldown={45}` makes it wait 45 s, starting at once (`startCooldown`
//   defaults to true: a code was just sent). After a resend, a polite status line says a new code is on its way.
// - `onChangeEmail` adds "Change e-mail" (here back to the sign-up step).
// - Errors are just rejections: every message is the server's, written for people.
import { VerifyEmail } from "march/account"
import { Alert, Button } from "march/ui"

const wait = (ms: number) => new Promise((r) => setTimeout(r, ms))

export function NewAccountVerify() {
  let $step: "verify" | "change" | "done" = "verify"
  // the server's state: the right code changes on resend, three wrong tries lock it
  let code = "482913"
  let wrong = 0
  return <div sx={{ flex: "col", gap: 3 }} style={{ maxWidth: "28rem" }}>
    {() => $step === "done"
      ? <Alert tone="success" title="Hesabın etkin">Panoya yönlendiriliyorsun…</Alert>
      : $step === "change"
        ? <Alert tone="info" title="E-postanı değiştir">Kayıt formuna dönülürdü. <Button variant="link" on:click={() => { $step = "verify" }}>Geri</Button></Alert>
        : <VerifyEmail email="selin.kaya@posta.com" cooldown={45}
            onVerify={async (c: string) => {
              await wait(700)
              if (wrong >= 3) throw new Error("Çok fazla yanlış deneme. Yeni bir kod iste.")
              if (c !== code) { wrong++; throw new Error(`Kod yanlış. ${3 - wrong} hakkın kaldı.`) }
            }}
            onResend={async () => { await wait(600); code = "135790"; wrong = 0 }}
            onChangeEmail={() => { $step = "change" }}
            onVerified={() => { $step = "done" }} />}
    <p sx={{ text: "sm", color: "muted" }}>Deneme kodu: 482913 (yeniden gönderince 135790)</p>
  </div>
}
