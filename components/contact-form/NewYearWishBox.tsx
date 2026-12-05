// NewYearWishBox: the smallest fun ContactForm: the neighbourhood's New Year committee collects wishes. No office,
// no map: just the form, a playful topic list and a thank-you that draws a check.
//
// What it shows:
// - Only the form: without location, address, hours, phone and email the side panel is not drawn at all.
// - `topics`: the topic field appears only when there are topics; it is a ChoicePicker (chips).
// - `consent={false}`: no consent checkbox (nothing personal is kept here).
// - `minLength={5}`: the shortest wish; labels.short(min) says it in our words.
// - `onSubmit`: may return a promise; the button spins until it settles, then the thank-you appears. Here a short
//   timer stands in for a real request.
// - `labels`: every text of the form and the thank-you, in our own playful tone.
// - Motion: the thank-you pops in and the check draws; a wrong field gives a small shake. motion="none" (or reduced
//   motion) turns all of it off.
// When to use it: wish boxes, suggestion boxes, a school's question form.
import { ContactForm, type ContactMessage } from "march/company"

export function NewYearWishBox() {
  let $count = 0
  return <div sx={{ flex: "col", gap: 2 }} style={{ maxWidth: "30rem" }}>
    <p sx={{ text: "sm", color: "muted" }}>{() => `Bu yıl kutuya atılan dilek: ${$count}`}</p>
    <ContactForm topics={["Kar yağsın", "Mahalleye kaydırak", "Sürpriz"]} consent={false} minLength={5}
      onSubmit={(m: ContactMessage) => new Promise<void>((done) => { setTimeout(() => { $count = $count + 1; done() }, 600); void m })}
      labels={{
        title: "Yeni yıl dilek kutusu 🎄", name: "Adın", email: "E-postan (cevap için)", topic: "Dilek türü", message: "Dileğin",
        send: "Kutuya at", required: "Bunu boş bırakma.", badEmail: "Bu bir e-posta gibi görünmüyor.",
        short: (min: number) => `En az ${min} harflik bir dilek yaz.`,
        thanks: "Dileğin kutuda!", thanksText: "Yılbaşı gecesi tüm dilekler meydanda okunacak.", again: "Bir dilek daha",
      }} />
  </div>
}
