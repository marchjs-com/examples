// TeamSignIn: a real sign-in page of a team tool — company single sign-on providers, "e-mail me a link instead",
// forgot password and the way to a new account, with the server's answers turned into helpful messages.
//
// What it shows:
// - `providers` is data: `{ id, label, icon }`. Each becomes a full-width "Continue with …" button; `onProvider(id)`
//   runs when one is pressed, and its button spins while the returned promise runs (redirect to the provider there).
// - The server's errors: a rejection may carry `field: "email"` to put the focus on the e-mail instead of the password
//   (an unknown account), and a plain Error for everything else. The component shows `error.message` as it is, so
//   write messages people understand.
// - `onMagicLink(email)`: the "E-mail me a link instead" button checks the address first and is busy while the hook
//   runs; we then switch the page to a "check your inbox" note (MagicLinkWait is the full screen for that).
// - `onForgot(email)` gets what was typed, so the forgot-password page can start with it.
// - Keyboard: Enter submits from any field; Tab walks providers → fields → remember → forgot → submit.
import { SignInForm } from "march/account"
import { Alert, Button } from "march/ui"

const wait = (ms: number) => new Promise((r) => setTimeout(r, ms))

// A pretend user table on "the server".
const USERS: Record<string, string> = { "deniz@ekip.com": "mavi-kalem-7" }

export function TeamSignIn() {
  // What the page shows: the form, a "link sent" note or the signed-in state.
  let $view: "form" | "link" | "in" = "form"
  let $note = ""
  return <div sx={{ flex: "col", gap: 3 }} style={{ maxWidth: "28rem" }}>
    {() => $view === "link"
      ? <Alert tone="success" title="Bağlantı gönderildi">{$note}<Button variant="link" on:click={() => { $view = "form" }}>Geri dön</Button></Alert>
      : $view === "in"
        ? <Alert tone="success" title="Giriş yapıldı">{$note}</Alert>
        : <SignInForm
            title="Ekibe giriş"
            subtitle="Çalışma alanın seni bekliyor"
            providers={[{ id: "google", label: "Google Workspace", icon: "simple-icons:google" }, { id: "microsoft", label: "Microsoft", icon: "lucide:building-2" }]}
            onProvider={async (id: string) => { await wait(900); $note = `${id} ile giriş yapıldı.`; $view = "in" }}
            onSubmit={async ({ email, password }: { email: string; password: string }) => {
              await wait(800)
              // An unknown address: the e-mail field gets the focus (field: "email").
              if (!(email in USERS)) throw Object.assign(new Error("Bu e-posta ile bir hesap bulamadık."), { field: "email" })
              // A wrong password: the default, the password is focused and selected.
              if (USERS[email] !== password) throw new Error("Parola yanlış. 5 denemeden sonra hesap 15 dakika kilitlenir.")
            }}
            onSuccess={({ email, remember }: { email: string; remember: boolean }) => { $note = `${email}${remember ? " · bu cihazda hatırlanacak" : ""}`; $view = "in" }}
            onMagicLink={async (email: string) => { await wait(700); $note = `${email} adresine tek kullanımlık bir giriş bağlantısı gönderdik.`; $view = "link" }}
            onForgot={(email: string) => { $note = `Parola sıfırlama sayfası ${email || "boş adresle"} açılırdı.`; $view = "link" }}
            signUpHref="#kayit" />}
    <p sx={{ text: "sm", color: "muted" }}>Deneme hesabı: deniz@ekip.com · mavi-kalem-7</p>
  </div>
}
