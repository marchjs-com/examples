// ShopSetup: a real e-commerce admin's "get started" card. The done steps come from the server (bind:done), each
// action is an async call (busy on the button, an error line if it fails), the card floats in the corner and folds
// into a pill that keeps the progress, and it can be dismissed for good.
//
// What it shows:
// - bind:done={$done}: the done ids are ours (load them from the account, save them back); the card reads and writes them.
// - onAction returns a promise of `true` after the work is done: the button shows a spinner meanwhile, and a rejection
//   shows the error's message under the step.
// - floating: pinned to the bottom end corner of the screen; the fold button turns it into a pill ("3/5"), the pill
//   opens it again. Focus follows both ways.
// - onDismiss shows the × button; the card hides itself and we remember it.
// - onComplete runs once at 100% (a good moment to tell the server).
// When to use it: the first-run experience of a product, kept in view until the account is set up.
import { OnboardingChecklist } from "march/guide"
import { Button } from "march/ui"

const STEPS = [
  { id: "account", title: "Hesabını oluştur" },
  { id: "logo", title: "Mağazana logo ekle", description: "Kare bir görsel en iyisi; vitrinde ve faturalarda görünür.", action: "Logo yükle", icon: "lucide:image" },
  { id: "product", title: "İlk ürününü ekle", description: "Ad, fiyat ve bir fotoğraf yeterli.", action: "Ürün ekle", icon: "lucide:package" },
  { id: "shipping", title: "Kargo seçeneklerini belirle", description: "Anlaşmalı firmanı seç ya da sabit ücret gir.", action: "Kargoyu ayarla", icon: "lucide:truck", skippable: true },
  { id: "payment", title: "Ödeme yöntemini bağla", description: "Kart ve havale ile ödeme al.", action: "Bağla", icon: "lucide:credit-card" },
]

// A pretend server: every call takes a moment; connecting payments fails the first time.
let paymentTries = 0
const run = (id: string) => new Promise<boolean>((ok, no) => setTimeout(() => (id === "payment" && paymentTries++ === 0 ? no(new Error("Ödeme sağlayıcısına ulaşılamadı, yeniden dene")) : ok(true)), 700))

export function ShopSetup() {
  // From the account: what is already done, and whether the card was dismissed.
  let $done: string[] = ["account"]
  let $dismissed = false
  let $note = ""
  // The stage keeps the floating card inside itself: a transform makes it the box `position: fixed` is placed in.
  return <div style={{ position: "relative", minHeight: "32rem", transform: "translateZ(0)", padding: "16px", background: "var(--m-surface-2)", borderRadius: "12px" }}>
    <p sx={{ text: "sm", color: "muted" }} aria-live="polite">{() => $note || "Yönetim paneli"}</p>
    {() => ($dismissed
      ? <Button size="sm" on:click={() => { $dismissed = false }}>Kurulum listesini geri getir</Button>
      : <OnboardingChecklist steps={STEPS} bind:done={$done} floating
          labels={{ title: "Mağazanı kur" }}
          onAction={(step: { id: string }) => run(step.id)}
          onSkip={(step: { title: string }) => { $note = `Atlandı: ${step.title}` }}
          onComplete={() => { $note = "Mağaza yayına hazır!" }}
          onDismiss={() => { $dismissed = true; $note = "Liste gizlendi (hesap ayarlarından geri açılır)" }} />)}
  </div>
}
