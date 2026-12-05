// CustomerImport: a real-life ImportWizard. A CRM's "import customers" screen that sends the rows to a server in
// batches, with progress, and keeps a log of what happened.
//
// What it shows and why:
// - A schema with the usual customer fields: required name and e-mail, a phone, a city picked from a list (cells may
//   hold the city's name in any case), a date and an amount in Turkish form ("1.250,50").
// - `decimal=","` and `dateOrder="dmy"`: how ambiguous numbers and dates are read when the file came from a Turkish
//   spreadsheet (without them the person's locale decides).
// - `onImport(rows, { onProgress, skipped, source })`: the import sends 25 rows at a time and reports each batch, so
//   the progress bar moves; throwing (a failed request) shows the error in the wizard and keeps the rows.
// - `onDone(imported, skipped)`: a line in the activity log after a finished import.
// - `accept`: only the file types this CRM wants (Excel included: its reader is loaded only when an .xlsx is chosen).
import { schema } from "march/schema"
import { Card } from "march/ui"
import { ImportWizard } from "march/workspace"

const Customer = schema({
  name: { type: "text", label: "Müşteri", required: true },
  email: { type: "email", label: "E-posta", required: true },
  phone: { type: "phone", label: "Telefon" },
  city: { type: "pick", label: "Şehir", options: ["İstanbul", "Ankara", "İzmir", "Bursa"] },
  since: { type: "date", label: "Müşteri olduğu tarih" },
  balance: { type: "money", label: "Bakiye", currency: "TRY" },
})

// A pretend API: it waits a little per batch, like a network request would.
const api = { createMany: (rows: unknown[]) => new Promise<number>((done) => setTimeout(() => done(rows.length), 120)) }

// The file as a Turkish spreadsheet saves CSV: semicolons, comma decimals, day-first dates. The third row has a
// broken e-mail and a date that does not exist (30 February): the review step marks both.
const FILE = [
  "Müşteri;E-posta;Telefon;Şehir;Müşteri olduğu tarih;Bakiye",
  "Kaya Ltd.;info@kaya.com.tr;0212 555 10 10;istanbul;12.03.2021;1.250,50",
  "Demir A.Ş.;muhasebe@demir.com.tr;0312 444 20 20;Ankara;01.09.2019;0",
  "Yıldız Kırtasiye;yildiz@ornek;;İzmir;30.02.2022;75,00",
].join("\n")

export function CustomerImport() {
  let $log: string[] = []
  return <Card title="Müşterileri içe aktar">
    <ImportWizard schema={Customer} data={FILE} decimal="," dateOrder="dmy" accept=".csv,.xlsx"
      onImport={async (rows, { onProgress, skipped, source }) => {
        // Send in batches of 25 and report each one: the wizard turns it into its progress bar.
        for (let i = 0; i < rows.length; i += 25) {
          await api.createMany(rows.slice(i, i + 25))
          onProgress(Math.min(i + 25, rows.length), rows.length)
        }
        $log = [...$log, `${source || "Yapıştırılan liste"}: ${rows.length} gönderildi, ${skipped} atlandı`]
      }}
      onDone={(imported) => { $log = [...$log, `Tamamlandı: ${imported} müşteri eklendi`] }} />
    {/* The activity log: what the app learned from onImport and onDone. */}
    <ul sx={{ m: 0, p: 3 }}>{() => $log.map((l) => <li>{l}</li>)}</ul>
  </Card>
}
