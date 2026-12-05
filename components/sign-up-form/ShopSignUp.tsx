// ShopSignUp: a real create-an-account page of an online shop — name, e-mail, a new password with its checklist, a
// confirm field, the terms consent with two links and a provider, with the server's "already registered" answer.
//
// What it shows:
// - `confirm` adds a second password field that must match; `minLength={10}` raises the length rule.
// - The consent appears because terms / privacy links are given: `termsHref` is a plain address, `onPrivacy` a hook
//   (here: it opens the text below the form). The checkbox must be ticked before `onSubmit` runs.
// - A rejection's message is shown in the Alert (here an address that is already registered).
// - `onSignIn` / `signInHref` fill the footer ("Already have an account? Sign in").
// - Accessibility: every field has a label and the right autocomplete ("name", "email", "new-password"), so the
//   browser can suggest a strong password; the first wrong field gets the focus.
import { SignUpForm } from "march/account"
import { Alert } from "march/ui"

const wait = (ms: number) => new Promise((r) => setTimeout(r, ms))
const TAKEN = new Set(["ayse@ornek.com"])

export function ShopSignUp() {
  let $privacy = false
  let $welcome = ""
  return <div sx={{ flex: "col", gap: 3 }} style={{ maxWidth: "28rem" }}>
    {() => ($welcome
      ? <Alert tone="success" title="Hesabın hazır">{$welcome}</Alert>
      : <SignUpForm confirm minLength={10} title="Mağazaya üye ol" subtitle="Siparişlerini izle, adreslerini kaydet"
          termsHref="#satis-sozlesmesi" onPrivacy={() => { $privacy = true }}
          providers={[{ id: "google", label: "Google", icon: "simple-icons:google" }]}
          onProvider={async () => { await wait(700); $welcome = "Google hesabınla üye oldun." }}
          onSubmit={async ({ email }: { email: string }) => {
            await wait(800)
            if (TAKEN.has(email)) throw new Error("Bu e-posta ile zaten üyesin. Giriş yapmayı dene.")
          }}
          onSuccess={({ name }: { name: string }) => { $welcome = `Hoş geldin ${name}! İlk siparişine %10 indirim tanımlandı.` }}
          signInHref="#giris" />)}
    {() => ($privacy ? <Alert tone="info" title="Gizlilik" dismissable onDismiss={() => { $privacy = false }}>Verilerin yalnızca siparişlerin için kullanılır.</Alert> : null)}
  </div>
}
