// BankSession: a real online-banking screen. After two quiet minutes it warns, counts the last minute down and signs
// out; the signed-out screen is a SessionExpired card with "Sign in again".
//
// What it shows:
// - `onStay` returns a promise (the pretend server refreshes the session): the button stays busy until it settles, and
//   a failure would keep the dialog open with a message.
// - `onSignOut` and `onTimeout` both end the session; `enabled` stops the watching while nobody is signed in.
// - `children` adds a line inside the dialog (what happens to the open transfer form).
// - The timings are real minutes here; read IdleWarningLab for a stage clock that skips ahead.
// When to use it: banking, health records, admin panels: anywhere an unattended screen is a risk.
import { Card } from "march/ui"
import { IdleWarning, SessionExpired } from "march/guide"

// The pretend server: refreshing a session takes a moment.
const refreshSession = () => new Promise<void>((done) => setTimeout(done, 700))

export function BankSession() {
  // Signed in or not, and why the last session ended (for the signed-out screen).
  let $signedIn = true
  let $reason: "expired" | "revoked" = "expired"
  const signOut = (why: "expired" | "revoked") => { $reason = why; $signedIn = false }
  return <div sx={{ flex: "col", gap: 3, p: 3 }}>
    {() => ($signedIn
      ? <Card title="Hesaplarım">
          <p>Vadesiz hesap · 12.480,00 ₺</p>
          <p sx={{ text: "sm", color: "muted" }}>İki dakika hiçbir şeye dokunmazsanız oturum kapanmadan önce uyarılırsınız.</p>
        </Card>
      // Signed out: the inline card says why and offers to sign in again (a promise: busy while it runs).
      : <SessionExpired look="inline" reason={$reason} account="ayse@ornek.com" keepsWork
          onSignIn={() => refreshSession().then(() => { $signedIn = true })} />)}
    {/* The warning: watching only while signed in. "Şimdi çıkış yap" counts as a choice to leave (reason "revoked"
        is used here only to show another drawing on the signed-out card). */}
    <IdleWarning timeout={2 * 60_000} countdown={60_000} enabled={() => $signedIn}
      onStay={refreshSession} onSignOut={() => signOut("revoked")} onTimeout={() => signOut("expired")}>
      <p sx={{ text: "sm", color: "muted" }}>Yarım kalan havale formunuz bu cihazda saklanır.</p>
    </IdleWarning>
  </div>
}
