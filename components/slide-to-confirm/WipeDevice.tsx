// WipeDevice: a real "lost phone" screen. Erasing a device is final, so it is confirmed by sliding all the way, and the
// request goes to a server: the track shows "Erasing…" while it runs, then "Erase sent", or the error and the thumb
// comes back for another try.
//
// What it shows:
// - tone="danger" makes the thumb and its trail red; threshold={1} means the thumb must reach the very end.
// - onConfirm returns a promise: busy (a spinner on the thumb) until it settles; a rejection shows labels.error (a
//   function that reads the error) and the thumb slides back.
// - onCancel tells you a slide was given up (with how far it got).
// - Accessibility: the thumb is a slider (arrows / Home / End, Enter at the end); labels.button names the one-step
//   button screen readers get.
// When to use it: one irreversible action on a full screen (erase, cancel an order, end a call for everyone).
import { SlideToConfirm } from "march/confirm"
import { Card, Badge, KeyValue } from "march/ui"

// A pretend server: answers after a second; the first call fails so you can see the error state.
let calls = 0
const eraseDevice = () => new Promise<void>((ok, no) => setTimeout(() => (++calls === 1 ? no(new Error("Cihaz çevrimdışı")) : ok()), 1000))

export function WipeDevice() {
  let $sent = false
  let $note = ""
  return <Card title="Deniz'in telefonu" style={{ maxWidth: "26rem" }}>
    <div sx={{ flex: "col", gap: 3 }}>
      <div>{() => ($sent ? <Badge tone="danger">Silme isteği gönderildi</Badge> : <Badge tone="warn">Kayıp olarak işaretli</Badge>)}</div>
      <KeyValue items={[{ label: "Son görülme", value: "Bugün 14:32, Kadıköy" }, { label: "Pil", value: "%23" }]} />
      <p sx={{ text: "sm", color: "muted" }}>Telefondaki tüm fotoğraflar, uygulamalar ve ayarlar silinir. Bu geri alınamaz.</p>
      {/* The props: tone, threshold, labels (every text, error as a function), onCancel and the async onConfirm. */}
      <SlideToConfirm tone="danger" threshold={1} disabled={() => $sent}
        labels={{ label: "Telefonu silmek için kaydır", busy: "Silme isteği gönderiliyor…", done: "İstek gönderildi", button: "Telefonu sil",
          error: (e: unknown) => `${(e as Error).message}. Yeniden kaydır` }}
        onCancel={(p: number) => { $note = `Vazgeçildi (%${Math.round(p * 100)})` }}
        onConfirm={async () => { await eraseDevice(); $sent = true; $note = "Telefon bir sonraki bağlantısında silinecek" }} />
      <p sx={{ text: "sm", color: "muted" }} aria-live="polite">{() => $note}</p>
    </div>
  </Card>
}
