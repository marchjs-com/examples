// InvoiceLine: a real-life CalcInput. One line of an invoice: quantity x unit price, plus VAT.
//
// What it shows and why: people who fill in invoices do small sums all day: "12 boxes of 6", "1250 net plus 20 percent".
// With `trigger="="` the price field only calculates when the text starts with "=", so a plain price such as "1250,50"
// is never mistaken for a sum, while "=1250*1,2" adds the VAT in place. The quantity field keeps the default trigger
// ("any"), so "12*6" works without the equals sign. The totals below update as soon as a value is committed.
import { Field, Card } from "march/ui"
import { CalcInput } from "march/entry"

// Writes a number as Turkish lira ("1.500,00 ₺").
const tl = (n: number) => n.toLocaleString("tr-TR", { style: "currency", currency: "TRY" })

export function InvoiceLine() {
  // The three committed values: quantity, unit price (net) and VAT rate in percent. null means the field is empty.
  let $qty: number | null = 12
  let $price: number | null = 1250
  let $vat: number | null = 20
  // The last sum the price field calculated, to show where a number came from.
  let $note = "Fiyat alanına =1250*1,2 yazmayı dene"
  // The amounts shown under the fields; an empty field counts as zero.
  const net = () => ($qty ?? 0) * ($price ?? 0)
  const tax = () => net() * (($vat ?? 0) / 100)
  return <Card title="Fatura satırı" subtitle="Adet x birim fiyat, KDV dahil toplam">
    <div sx={{ flex: "col", gap: 3 }}>
      {/* A row of three fields, each a CalcInput:
          - Adet: bind:value with min={0}, whole numbers only (decimals={0}) and the default trigger, so "12*6" works.
          - Birim fiyat: trigger="=" (only text that starts with "=" is calculated), decimals={2} (kuruş), grouping
            (the shown value gets thousands separators: "1.250,00"), the "₺" suffix and onCalc, which runs once when a
            calculation is committed with its result and the text that was typed.
          - KDV: a percentage clamped to 0 to 100 with a "%" suffix.
          All three use locale="tr", so "1,5" is one and a half on every machine. */}
      <div sx={{ flex: ["row", "wrap"], gap: 3 }}>
        <Field label="Adet">
          <CalcInput bind:value={$qty} min={0} decimals={0} locale="tr" />
        </Field>
        <Field label="Birim fiyat (net)">
          <CalcInput bind:value={$price} trigger="=" min={0} decimals={2} grouping suffix="₺" locale="tr"
            onCalc={(r: number, text: string) => { $note = `${text} = ${r}` }} />
        </Field>
        <Field label="KDV">
          <CalcInput bind:value={$vat} min={0} max={100} suffix="%" locale="tr" />
        </Field>
      </div>
      {/* The totals and the last calculation. */}
      <div sx={{ flex: "col", gap: 1 }}>
        <span>Ara toplam: {tl(net())}</span>
        <span>KDV: {tl(tax())}</span>
        <span sx={{ text: ["lg", "bold"] }}>Genel toplam: {tl(net() + tax())}</span>
        <span sx={{ text: "xs", color: "muted" }}>Son hesap: {$note}</span>
      </div>
    </div>
  </Card>
}
