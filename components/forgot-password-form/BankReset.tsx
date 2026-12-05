// BankReset: a real "forgot password" page of an online bank: the address typed on the sign-in page comes along, the
// server limits how often a link may be sent, and the page says where the link went.
//
// What it shows:
// - `email` starts the form with what was typed on the sign-in page (SignInForm's onForgot gives it).
// - The server's limit: a rejection's message is shown in an Alert and the form stays as it was.
// - `onResend` is a separate hook from `onSubmit` (a different endpoint, or a log line), with a 60 s `cooldown`.
// - `onStepChange("form" | "sent")` lets the page react: here a security tip shows only on the second step.
// - `backHref` puts "Back to sign in" in the footer as a link; `onBack` would run a hook instead.
// - Every text can change through `labels`; `sentText(email)` gets the address as a node to place in the sentence.
import { ForgotPasswordForm } from "march/account"
import { Alert } from "march/ui"

const wait = (ms: number) => new Promise((r) => setTimeout(r, ms))

export function BankReset() {
  let $sent = false
  let $tries = 0
  return <div sx={{ flex: "col", gap: 3 }} style={{ maxWidth: "28rem" }}>
    <ForgotPasswordForm email="musteri@banka.com" cooldown={60} backHref="#giris"
      title="İnternet şubesi parolası"
      labels={{ submit: "Sıfırlama bağlantısı iste", sentText: (who: unknown) => ["Bağlantı ", who, " adresine gönderildi. 15 dakika geçerlidir."] }}
      onSubmit={async () => {
        await wait(800)
        $tries++
        // the third request within a session is refused by "the server"
        if ($tries > 2) throw new Error("Çok fazla istek yaptın. 10 dakika sonra yeniden dene.")
      }}
      onResend={async () => { await wait(600) }}
      onStepChange={(step: string) => { $sent = step === "sent" }} />
    {() => ($sent ? <Alert tone="warn" title="Güvenlik">Bankamız sizden asla parolanızı e-postayla istemez.</Alert> : null)}
  </div>
}
