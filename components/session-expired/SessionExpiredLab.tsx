// SessionExpiredLab: the full-featured SessionExpired example; it uses every prop at least once.
//
// Props shown here: reason, look, open, watch, onSignIn, account, keepsWork, keepsIcon, labels, illustration, motion,
// dialogMotion, headingLevel, class and children.
// Use it as a reference when you need one specific option: find the prop below, copy the line.
// SessionExpiredLab.test.tsx (next to this file) checks this example; it runs in MarchIDE's Tests tab when you save.
import { Button } from "march/ui"
import { SessionExpired } from "march/guide"
import { session, configureSession } from "march/managers/session"

// This tab only, and no extension on activity: the Lab decides when the session ends.
configureSession({ storageKey: null, extendOnActivity: false })

type Reason = "expired" | "elsewhere" | "revoked"
const NEXT: Record<Reason, Reason> = { expired: "elsewhere", elsewhere: "revoked", revoked: "expired" }

export function SessionExpiredLab() {
  // The Lab's state: the reason, the look, open (for the page and card looks), whether sign-in fails, whether the
  // drawing is ours, and a log of what happened.
  let $reason: Reason = "expired"
  let $look: "inline" | "page" | "overlay" = "inline"
  let $open = true
  let $fail = false
  let $own = false
  let $log = "—"
  // The sign-in hook: a promise. It fails while $fail is on (the error line shows), else it "signs in".
  const signIn = () => new Promise<void>((done, fail) => setTimeout(() => {
    if ($fail) { $log = "giriş başarısız"; fail(new Error("denied")); return }
    $log = "giriş yapıldı"
    $open = false
    session().start(60_000)
    done()
  }, 50))
  return <div sx={{ flex: "col", gap: 2 }}>
    <div sx={{ flex: ["row", "wrap"], gap: 2 }}>
      <Button size="sm" on:click={() => { $reason = NEXT[$reason] }}>Sonraki neden</Button>
      <Button size="sm" on:click={() => { $look = $look === "inline" ? "page" : "inline" }}>{() => ($look === "inline" ? "Tam sayfa" : "Kart")}</Button>
      <Button size="sm" on:click={() => { $look = "overlay"; $open = true; session().start(-1) }}>Oturumu bitir (üst katman)</Button>
      <Button size="sm" on:click={() => { $open = true }}>Yeniden göster</Button>
      <Button size="sm" on:click={() => { $fail = !$fail }}>{() => ($fail ? "Giriş çalışsın" : "Giriş başarısız olsun")}</Button>
      <Button size="sm" on:click={() => { $own = !$own }}>{() => ($own ? "Hazır çizim" : "Kendi çizimim")}</Button>
    </div>
    <p sx={{ text: "sm", color: "muted" }}>{() => `Son olay: ${$log}`}</p>
    {/* The props, group by group (drawn again when the look or the drawing changes):
        - class: our class on the root (the dialog panel in the overlay); the tests find it by it.
        - reason: "expired", "elsewhere" or "revoked"; the title, the text and the drawing follow it (live).
        - look: "page" (full screen), "inline" (a Card) or "overlay" (a Dialog nobody can dismiss).
        - open: shown while true. watch: the overlay follows the SessionManager instead (shown while expired()).
        - onSignIn: a promise keeps the button busy; a rejection shows labels.error in an Alert.
        - account / keepsWork / keepsIcon: who was signed in, the "your work is kept" note and its icon.
        - labels: every text; `account` is a function because it carries the name.
        - illustration: our own node instead of the drawing (parts with data-m-move loop like the built-in ones).
        - motion: "subtle" (default), "none" / false, or our own (art, reason) => …; dialogMotion: the overlay's entrance.
        - headingLevel: the heading's level in the page and card looks (h2 here).
        - children: more steps after the button. */}
    {() => {
      const look = $look, own = $own, overlay = look === "overlay"
      return <SessionExpired class="lab-sesx" reason={() => $reason} look={look}
        open={() => $open} watch={overlay} onSignIn={signIn}
        account="deniz@ornek.com" keepsWork keepsIcon="lucide:cloud"
        labels={{ signIn: "Tekrar giriş yap", account: (n: string) => `Hesap: ${n}`, keeps: "Taslaklarınız bu cihazda duruyor.", error: "Giriş yapılamadı" }}
        illustration={own ? <span data-m-move="bob" style={{ fontSize: "3rem", display: "inline-block" }}>🔒</span> : undefined}
        motion={own ? (art: Element, reason: string) => { $log = `kendi hareketim: ${reason}` } : "subtle"}
        dialogMotion="rise" headingLevel={2}>
        <Button variant="ghost" on:click={() => { $log = "başka hesap" }}>Başka hesap</Button>
      </SessionExpired>
    }}
  </div>
}
