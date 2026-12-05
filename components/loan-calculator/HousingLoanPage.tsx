// HousingLoanPage: a realistic "plan your home loan" screen of a property listing site. The reader sets the amount,
// the yearly rate and the term, switches between equal payments and equal principal, and sees the monthly figure, the
// totals and a yearly chart; our own summary card next to it repeats the key numbers in plain sentences.
//
// What it shows:
// - `bind:amount`, `bind:rate`, `bind:months`, `bind:method`: our page owns the four inputs, so the "Hazır senaryo"
//   buttons can fill them in.
// - `onSummary(summary)`: every change reports { payment, lastPayment, total, interest, months[] }; we keep it in a
//   signal for our own sentences (rounded with Math.round, so they read the same in every language).
// - `currency="TRY"`, `minMonths={12}`, `maxMonths={240}`: a home loan's realistic range.
// - The chart (default on) stacks principal and interest per year; `labels.year(n)` names the bars "1. yıl".
// - The estimate note stays on (the default text, or ours through labels.note). This is UI only: it computes a
//   schedule from the numbers typed in; it does not apply for anything and gives no advice.
// - Keyboard: the term is a Slider (arrow keys, Page Up / Down), the method a Segmented (arrow keys).
// When to use it: property listings, a bank-agnostic budgeting app, a personal finance notebook.
import { LoanCalculator, type LoanMethod, type LoanSummary } from "march/calc"
import { Card, Button, Badge } from "march/ui"

export function HousingLoanPage() {
  let $amount = 1500000
  let $rate = 30
  let $months = 120
  let $method: LoanMethod = "annuity"
  let $sum: LoanSummary | null = null
  const r = (v: number) => Math.round(v).toLocaleString("tr-TR")
  return <div sx={{ flex: ["row", "wrap"], gap: 4 }} style={{ alignItems: "flex-start" }}>
    <div style={{ flex: "2 1 28rem" }}>
      <LoanCalculator currency="TRY" bind:amount={$amount} bind:rate={$rate} bind:months={$months} bind:method={$method}
        minMonths={12} maxMonths={240} onSummary={(s: LoanSummary) => { $sum = s }}
        labels={{ amount: "Kredi tutarı", rate: "Yıllık oran", term: "Vade", method: "Geri ödeme", annuity: "Eşit taksit", linear: "Eşit anapara",
          payment: "Aylık taksit", firstPayment: "İlk taksit", total: "Toplam geri ödeme", interest: "Toplam faiz", principal: "Anapara",
          interestPart: "Faiz", chart: "Yıllara göre anapara ve faiz", year: (n: number) => `${n}. yıl`,
          note: "Bu bir tahmindir; bağlayıcı rakamları kredi veren kurum belirler." }} />
    </div>
    <div style={{ flex: "1 1 16rem" }}>
      <Card title="Özet" subtitle="Seçtiğin rakamlarla">
        <div sx={{ flex: "col", gap: 2 }}>
          {() => ($sum ? <p sx={{ text: "sm" }}>{`${$months} ay boyunca ilk taksit ${r($sum.payment)} ₺, toplam geri ödeme ${r($sum.total)} ₺.`}</p> : null)}
          {() => ($sum ? <Badge tone="info">{`Faiz payı: %${Math.round(($sum.interest / Math.max(1, $sum.total)) * 100)}`}</Badge> : null)}
          <p sx={{ text: "sm", color: "muted" }}>Hazır senaryolar:</p>
          <div sx={{ flex: ["row", "wrap"], gap: 2 }}>
            <Button size="sm" variant="ghost" on:click={() => { $amount = 1500000; $rate = 30; $months = 120 }}>Daire, 10 yıl</Button>
            <Button size="sm" variant="ghost" on:click={() => { $amount = 800000; $rate = 30; $months = 60 }}>Stüdyo, 5 yıl</Button>
          </div>
        </div>
      </Card>
    </div>
  </div>
}
