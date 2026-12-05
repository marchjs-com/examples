// WorkshopCertificates: the end of a real two-day training. The attendance list comes from the sign-in sheet; the
// organiser checks the names, picks a look in the panel and prints one certificate per attendee, each with two
// signatures and a QR code that leads to a verification page.
//
// What it shows:
// - bind:names: the list is ours; the panel's text box (one name per line) writes edits back, and our counter reads
//   the same signal.
// - `signers`: up to three { name, title } signature lines at the bottom of each page.
// - `verify(name)`: a verification link per attendee, drawn as a QR code in the corner (named "Verify the certificate
//   of …" for screen readers). Use your own address; here it is an invented one.
// - `text`: a sentence under the event (hours, place).
// - paper="a4": every page is landscape A4 with narrow margins; "letter" or "legal" for other countries.
// When to use it: trainings, conferences, volunteer programmes, online courses.
import { CertificateMaker } from "march/events"
import { Badge } from "march/ui"

export function WorkshopCertificates() {
  let $names = ["Gizem Aktaş", "Onur Bilgin", "Seda Erdem", "Hakan Uçar"]
  // A slug for the verification link: lower case, spaces as dashes.
  const slug = (name: string) => name.toLocaleLowerCase("tr").replace(/\s+/g, "-")
  return <div sx={{ flex: "col", gap: 3 }}>
    <div sx={{ flex: "row", gap: 2 }} style={{ alignItems: "center" }}>
      <h3>Erişilebilir Arayüz Eğitimi · sertifikalar</h3>
      <Badge tone="success">{() => `${$names.length} katılımcı`}</Badge>
    </div>
    <CertificateMaker bind:names={$names} title="Katılım Sertifikası" event="Erişilebilir Arayüz Eğitimi"
      text="12 saatlik uygulamalı eğitim · Eskişehir, 3–4 Aralık 2026" date="2026-12-04" paper="a4" look="classic"
      signers={[{ name: "Nil Karaca", title: "Eğitmen" }, { name: "Tolga Sezer", title: "Program sorumlusu" }]}
      verify={(name: string) => `https://example.com/dogrula/${slug(name)}`}
      labels={{ names: "Katılımcılar", namesHint: "Her satıra bir ad", count: (n: number) => `${n} sertifika` }} />
  </div>
}
