// PasswordlessLogin: a real password-less sign-in — after "e-mail me a link", this screen waits, offers the mail
// apps, lets people resend after a cooldown or switch to a password, and finds out by itself when the link was opened.
//
// What it shows:
// - `apps` is data: each `{ id, label, icon, href }` becomes a button; with `href` it is a link opening a new tab
//   (rel="noopener noreferrer"), without it `onOpenApp(id)` runs (a native app shell can open the mail app).
// - `check()` is our hook, asked every `checkEvery` seconds, one call at a time: it returns true once the link was
//   opened (the server knows). A rejection (the network) counts as "not yet". While it polls, a status line with a
//   spinner says the screen is waiting; on true the card turns into the success state.
// - `onResend` + `cooldown`: resend waits 30 s, starting at once (a link was just sent).
// - `onUsePassword`: back to the password form.
import { MagicLinkWait } from "march/account"
import { Alert } from "march/ui"

const wait = (ms: number) => new Promise((r) => setTimeout(r, ms))

export function PasswordlessLogin() {
  let $mode: "wait" | "password" | "in" = "wait"
  // "the server": the link counts as opened on the fourth check (about 12 s)
  let checks = 0
  return <div sx={{ flex: "col", gap: 3 }} style={{ maxWidth: "28rem" }}>
    {() => $mode === "password"
      ? <Alert tone="info" title="Parola ile giriş">Burada SignInForm açılırdı.</Alert>
      : $mode === "in"
        ? <Alert tone="success" title="Hoş geldin">Panoya geçiliyor…</Alert>
        : <MagicLinkWait email="baris@sirket.com" cooldown={30} checkEvery={3}
            apps={[
              { id: "gmail", label: "Gmail", icon: "simple-icons:gmail", href: "https://mail.google.com" },
              { id: "native", label: "Posta uygulaması", icon: "lucide:mail" },
            ]}
            onOpenApp={() => { /* a native shell would open the mail app here */ }}
            check={async () => { await wait(300); checks++; return checks >= 4 }}
            onResend={async () => { await wait(600); checks = 0 }}
            onUsePassword={() => { $mode = "password" }}
            onConfirmed={() => { $mode = "in" }} />}
  </div>
}
