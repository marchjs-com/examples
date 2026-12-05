// TeamWorkspace: a real team workspace whose session lasts 20 seconds (real apps: 30 minutes or more). When it runs
// out, an overlay says so over the work and offers to sign in again; the work under it is kept.
//
// What it shows:
// - The SessionManager (march/managers/session) keeps the deadline: start() begins a session, expired() turns true
//   when it runs out, and the same deadline is shared by every tab (storageKey null keeps it to this example).
// - `watch` makes SessionExpired follow that manager: it appears by itself when the session expires. Its module is
//   loaded only because `watch` asks for it.
// - `look="overlay"` is a Dialog that Escape, the scrim and stray clicks cannot close: only signing in does.
// - `onSignIn` returns a promise (the pretend sign-in): the button is busy, and a rejection would show an error line.
// When to use it: any app with sessions that end; pair it with IdleWarning to warn before the end.
import { Card } from "march/ui"
import { SessionExpired } from "march/guide"
import { session, configureSession } from "march/managers/session"

// A short session for the example; this tab only.
configureSession({ duration: 20_000, warnBefore: 5_000, storageKey: null })

export function TeamWorkspace() {
  session().start()
  // The pretend sign-in: a moment later the session starts again (that closes the overlay).
  const signIn = () => new Promise<void>((done) => setTimeout(() => { session().start(); done() }, 800))
  return <div sx={{ flex: "col", gap: 3, p: 3 }}>
    <Card title="Ekip panosu">
      <p>Pazartesi planı: tasarım incelemesi, sürüm notları, müşteri görüşmesi.</p>
      {/* session().remaining() is reactive (it ticks every second while a session runs). */}
      <p sx={{ text: "sm", color: "muted" }}>{() => `Oturumun bitmesine: ${Math.ceil(session().remaining() / 1000)} sn`}</p>
    </Card>
    {/* The overlay: shown while session().expired() is true. account and keepsWork reassure the person that
        nothing is lost; reason "expired" picks the hourglass drawing and its words. */}
    <SessionExpired look="overlay" watch reason="expired" account="ekip@ornek.com" keepsWork onSignIn={signIn} />
  </div>
}
