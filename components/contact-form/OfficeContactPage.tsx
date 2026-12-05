// OfficeContactPage: a real "Contact us" page: the form on one side, the office on the other: a map with the office
// marker, the address, the opening hours and direct phone and e-mail links.
//
// What it shows:
// - `location` { lng, lat, label }: draws a MapView with the office marker. No outside map tiles are loaded: without
//   `map.tiles` the map shows the marker on a plain background, which needs no change to the page's CSP. To use a
//   tile server of your own, pass it through `map` (tiles, attribution) and allow its host in your CSP.
// - `address` / `hours`: lines under the map. `phone` / `email`: tel: and mailto: link buttons.
// - `topics` + `phoneField`: a topic picker and the optional phone field.
// - `onSubmit`: a promise. While it runs the send button spins; a rejection shows an Alert with its message (try the
//   word "hata" in the message to see it); success turns the form into the thank-you.
// - Validation is built in: required name, e-mail and message, an e-mail check, the shortest message and the consent.
//   The first wrong field gets the focus.
// When to use it: company contact pages, a clinic's or a shop's "find us" page.
import { ContactForm, type ContactMessage } from "march/company"

// A stand-in for your API: waits a moment, fails when the message says "hata", succeeds otherwise.
const sendToApi = (m: ContactMessage): Promise<void> => new Promise((ok, fail) => {
  setTimeout(() => (m.message.toLocaleLowerCase("tr").includes("hata") ? fail(new Error("Sunucumuz şu an yanıt vermiyor. Lütfen birazdan yeniden deneyin.")) : ok()), 800)
})

export function OfficeContactPage() {
  return <div sx={{ flex: "col", gap: 2 }}>
    {/* map: MapView props passed through; zoom and height are ours, there is no `tiles`, so nothing is fetched. */}
    <ContactForm onSubmit={sendToApi} topics={["Satış", "Destek", "Basın", "İş başvurusu"]} phoneField
      location={{ lng: 29.026, lat: 40.987, label: "Moda ofisi" }}
      address={["Moda Cd. No: 12, Kat 3", "Kadıköy, İstanbul"]}
      hours={["Hafta içi 09:00–18:00", "Cumartesi 10:00–14:00"]}
      phone="+90 216 000 00 00" email="merhaba@ornek.test"
      map={{ zoom: 15, height: "15rem", label: "Ofisimizin konumu" }}
      labels={{
        title: "Bize yazın", name: "Adınız", email: "E-posta", phone: "Telefon (isteğe bağlı)", topic: "Konu", message: "Mesajınız",
        consent: "Bilgilerimin bu mesajı yanıtlamak için kullanılmasını kabul ediyorum.", send: "Mesajı gönder",
        required: "Lütfen bu alanı doldurun.", badEmail: "Geçerli bir e-posta adresi yazın.", short: (min: number) => `En az ${min} karakter yazın.`,
        needConsent: "Yanıt verebilmemiz için onay gerekiyor.", failed: "Mesaj gönderilemedi.",
        thanks: "Teşekkürler!", thanksText: "Mesajınız bize ulaştı; genellikle bir iş günü içinde dönüyoruz.", again: "Yeni bir mesaj gönder",
        visit: "Bizi ziyaret edin", hours: "Çalışma saatleri",
      }} />
  </div>
}
