// LaunchCountdown: the smallest useful RelativeTime — two timestamps that keep themselves true, one in the past and one
// in the future, with nothing to start or stop.
//
// What it shows:
// - RelativeTime writes "3 dakika önce" / "2 saat içinde" with Intl.RelativeTimeFormat in the active language.
// - Every RelativeTime on the page shares ONE clock: each tells it when its text next changes (each second under a
//   minute, each minute under an hour…), one timer serves them all, and it sleeps while the tab is hidden.
// - Hover a time: the full date is its title. The number rolls gently when it changes (the motion engine; still when
//   the system asks for reduced motion).
// When to use it: feeds, comments, "last seen", "updated", "starts in".
import { Card } from "march/ui"
import { RelativeTime } from "march/time"

export function LaunchCountdown() {
  // Moments relative to when the example opened.
  const opened = Date.now()
  return <Card sx={{ p: 3, gap: 2 }} style={{ maxWidth: "24rem" }}>
    <span>🚀 Uygulama yayına girer: <strong><RelativeTime date={opened + 2 * 60 * 60 * 1000} /></strong></span>
    <span>📝 Son kayıt: <strong><RelativeTime date={opened - 25 * 1000} /></strong></span>
    {/* format="short" uses the short words ("dk.", "sa."), numeric="always" says "1 gün önce" instead of "dün". */}
    <span sx={{ text: "sm", color: "muted" }}>Sürüm notu yazıldı: <RelativeTime date={opened - 26 * 60 * 60 * 1000} format="short" numeric="always" /></span>
  </Card>
}
