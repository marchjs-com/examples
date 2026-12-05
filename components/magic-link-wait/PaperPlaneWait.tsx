// PaperPlaneWait: the smallest MagicLinkWait — the "we sent you a link" screen with its own drawing (a paper plane
// instead of the envelope) and a button that pretends the link was opened.
//
// What it shows:
// - `illustration` replaces the drawn envelope with any node; the screen's motion ("float") moves it too, on the
//   motion engine, and keeps it still under reduced motion or with `motion={false}`.
// - `confirmed` drives the success state from outside (here a button; in an app: a message on a channel saying the
//   link was opened in another tab). `onConfirmed` runs after the success mark.
// When to use it: password-less sign-in, "confirm your e-mail" after sign-up.
import { MagicLinkWait } from "march/account"
import { Button } from "march/ui"

export function PaperPlaneWait() {
  let $opened = false
  let $in = false
  return <div sx={{ flex: "col", gap: 3 }} style={{ maxWidth: "26rem" }}>
    <MagicLinkWait email="ece@ornek.com" illustration={<span style={{ fontSize: "3.5rem" }}>🕊️</span>}
      confirmed={() => $opened} successDelay={800} onConfirmed={() => { $in = true }} />
    <Button variant="ghost" on:click={() => { $opened = true }}>Bağlantıyı açmış gibi yap</Button>
    <p sx={{ text: "sm", color: "muted" }}>{() => ($in ? "Giriş tamam: uygulama açılırdı." : "Bekleniyor…")}</p>
  </div>
}
