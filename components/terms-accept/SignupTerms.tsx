// SignupTerms: the last step of a real sign-up form. The terms come as sections from your CMS, the "I have read and
// accept" checkbox unlocks after the end has been seen, and the Create account button waits for it.
//
// What it shows:
// - `mode="checkbox"`: inside a form a checkbox reads better than a second button. It is disabled (and described
//   by "Read to the end to accept.") until the end was seen; ticking it calls onAccept(version), unticking calls
//   onChange(false). We keep the answer in `$agreed` and enable our own submit button with it.
// - `sections`: an array of { title, body } (text or nodes), e.g. straight from a CMS.
// - `version` and `updated` show above the text; send the version to your server with the sign-up, so you know which
//   terms each person accepted.
// - `onPrint` / `onDownload` put Print and Download buttons in the heading (a print view, a PDF from your server).
// How to adapt: use mode="button" (default) on a standalone "new terms" screen, with `onDecline` for the way out.
import { TermsAccept } from "march/account"
import { Button, Card } from "march/ui"

const SECTIONS = [
  { title: "1. Hizmet", body: "Uygulama, ekiplerin görev ve dosyalarını tek yerde yönetmesini sağlar. Hizmeti sürekli geliştiririz; önemli değişiklikleri önceden bildiririz." },
  { title: "2. Hesabın ve güvenliğin", body: "Giriş bilgilerini gizli tutmak senin sorumluluğundadır. Şüpheli bir giriş görürsen hemen şifreni değiştir ve bize yaz." },
  { title: "3. Verilerin", body: "Yüklediğin dosyaların ve yazdıklarının hakları sende kalır. Onları yalnız hizmeti sunmak için saklar, yedekler ve senin izin verdiğin kişilere gösteririz." },
  { title: "4. Ödemeler", body: "Ücretsiz plan süresizdir. Ücretli planlar aylık ya da yıllık yenilenir; iptal ettiğinde dönem sonuna kadar kullanmaya devam edersin." },
  { title: "5. Gizlilik", body: "Kişisel verilerin KVKK ve GDPR kapsamında işlenir. Verilerinin bir kopyasını indirebilir, hesabını istediğin an silebilirsin." },
  { title: "6. Sorumluluk", body: "Hizmeti özenle sunarız; ancak kesintisiz ya da hatasız olacağını garanti edemeyiz. Önemli verilerinin ayrıca yedeğini almanı öneririz." },
]

export function SignupTerms() {
  let $agreed = false
  let $note = ""
  return <Card sx={{ p: 4, gap: 3 }} style={{ maxWidth: "40rem", display: "grid" }}>
    <TermsAccept title="Kullanım Koşulları" version="2026.12" updated="2026-12-01" sections={SECTIONS} mode="checkbox"
      // The answer goes to our state; a promise here would keep the checkbox busy until it settles.
      onAccept={(version) => { $agreed = true; $note = `Kabul edilen sürüm: ${version}` }}
      onChange={(on) => { $agreed = on }}
      onPrint={() => globalThis.print?.()}
      onDownload={() => { $note = "PDF indirilecekti" }} />
    <div sx={{ flex: "row", gap: 2 }} style={{ alignItems: "center", justifyContent: "space-between" }}>
      <span sx={{ text: "sm", color: "muted" }}>{() => $note}</span>
      <Button variant="primary" disabled={() => !$agreed} on:click={() => { $note = "Hesap oluşturuldu" }}>Hesap oluştur</Button>
    </div>
  </Card>
}
