// ContactFormLab: the full-featured ContactForm example; it uses every prop at least once.
//
// Props shown here: onSubmit, topics, location, address, hours, phone, email, map (MapView props), phoneField,
// consent, minLength, labels (title, name, email, phone, topic, message, consent, send, required, badEmail, short,
// needConsent, failed, thanks, thanksText, again, visit, hours), motion and class.
// Use it as a reference when you need one specific option: find the prop below, copy the line.
// ContactFormLab.test.tsx (next to this file) checks this example; it runs in MarchIDE's Tests tab when you save.
import { ContactForm, type ContactMessage } from "march/company"
import { Toggle } from "march/ui"

export function ContactFormLab() {
  // Everything the panel changes, as signals.
  let $phoneField = true
  let $consent = true
  let $fail = false
  let $still = false
  let $sent: ContactMessage[] = []
  // onSubmit: resolves at once (no timer, so the tests stay quick and exact), or rejects when "Gönderim hata versin"
  // is on; the rejection's message is shown in the Alert under labels.failed.
  const submit = (m: ContactMessage): Promise<void> => {
    if ($fail) return Promise.reject(new Error("Sunucu yanıt vermedi (deneme)."))
    $sent = [...$sent, m]
    return Promise.resolve()
  }
  const last = (): string => { const m = $sent[$sent.length - 1]; return m ? `${m.name} · ${m.email} · ${m.topic ?? "konusuz"} · ${m.phone ?? "telefonsuz"}` : "—" }
  return <div class="lab-contact-root" sx={{ flex: "col", gap: 3 }}>
    <div sx={{ flex: ["row", "wrap"], gap: 2 }} style={{ alignItems: "center" }}>
      <Toggle label="Telefon alanı" bind:value={$phoneField} />
      <Toggle label="Onay kutusu" bind:value={$consent} />
      <Toggle label="Gönderim hata versin" bind:value={$fail} />
      <Toggle label="Hareketsiz" bind:value={$still} />
    </div>
    <p sx={{ text: "sm", color: "muted" }}>{() => `gönderilen: ${$sent.length} · son: ${last()}`}</p>
    {/* The props, group by group:
        - onSubmit: gets { name, email, phone?, topic?, message }; a promise keeps the button busy, a rejection shows
          its message in an Alert.
        - topics: the topic chips (none: no topic field). phoneField: the optional phone field.
        - consent: the checkbox text, or false for none. minLength: the shortest message (default 10).
        - location / address / hours / phone / email: the side panel; location draws the map with the office marker.
        - map: MapView props (zoom, height, label…). No `tiles` here, so no outside host is contacted.
        - labels: every text of the form, the errors (short(min) is a function), the thank-you and the side panel.
        - motion: false / "none": no pop, no drawn check, no shake; reduced motion does the same. The thank-you
          reads it when it is drawn, so "Hareketsiz" redraws the form (the block below).
        - class: our class on the root (the tests find the form by it).
        Accessibility: every field has a visible label tied to its error; the first wrong field gets the focus; the
        thank-you is a status, so it is read out. */}
    {() => {
      const still = $still
      return <ContactForm class="lab-contact" onSubmit={submit} topics={["Satış", "Destek", "Basın"]}
        location={{ lng: 32.854, lat: 39.92, label: "Ankara ofisi" }}
        address={["Atatürk Blv. No: 100", "Çankaya, Ankara"]} hours={["Hafta içi 09:00–18:00"]}
        phone="+90 312 000 00 00" email="iletisim@ornek.test"
        map={{ zoom: 14, height: "14rem", label: "Ofis haritası" }}
        phoneField={() => $phoneField} consent={() => ($consent ? "Bilgilerimin yanıt için kullanılmasını kabul ediyorum." : false)}
        minLength={12} motion={still ? "none" : true}
        labels={{
          title: "Bize ulaşın", name: "Adınız", email: "E-posta adresiniz", phone: "Telefon (isteğe bağlı)", topic: "Konu", message: "Mesajınız",
          consent: "Onaylıyorum", send: "Mesajı gönder", required: "Bu alan zorunlu.", badEmail: "E-posta adresi geçersiz.",
          short: (min: number) => `En az ${min} karakter.`, needConsent: "Onay kutusunu işaretleyin.", failed: "Gönderilemedi.",
          thanks: "Teşekkürler!", thanksText: "Mesajınız ulaştı.", again: "Yeni mesaj", visit: "Ofisimiz", hours: "Saatler",
        }} />
    }}
  </div>
}
