// LoanCalculatorLab: the full-featured LoanCalculator example; it uses every prop at least once.
//
// Props shown here: amount + setAmount (bind:amount), rate + setRate (bind:rate), months + setMonths (bind:months),
// method + setMethod (bind:method), methods, currency, minMonths, maxMonths, chart, note, onSummary, labels (amount, rate,
// term, method, annuity, linear, payment, firstPayment, total, interest, principal, interestPart, chart, year, months,
// lastPayment, note), motion and class.
// Use it as a reference when you need one specific option: find the prop below, copy the line.
// LoanCalculatorLab.test.tsx (next to this file) checks this example; it runs in MarchIDE's Tests tab when you save.
// UI only: the component computes a schedule from the numbers typed in; it applies for nothing and advises nothing.
import { LoanCalculator, type LoanMethod, type LoanSummary } from "march/calc"
import { Segmented, Toggle, Button } from "march/ui"

export function LoanCalculatorLab() {
  // The four inputs, bound both ways.
  let $amount = 100000
  let $rate = 12
  let $months = 12
  let $method: LoanMethod = "annuity"
  // The panel.
  let $currency = "TRY"
  let $methods = true
  let $chart = true
  let $note = true
  let $still = false
  // onSummary's last summary, rounded so the line reads the same in every language.
  let $status = ""
  const r = (v: number) => String(Math.round(v))
  return <div class="lab-loan-root" sx={{ flex: "col", gap: 3 }}>
    <div sx={{ flex: ["row", "wrap"], gap: 2 }} style={{ alignItems: "center" }}>
      <Segmented size="sm" aria-label="Para birimi" bind:value={$currency}
        options={[{ value: "TRY", label: "₺ TRY" }, { value: "EUR", label: "€ EUR" }, { value: "USD", label: "$ USD" }]} />
      <Toggle label="Yöntem seçici" bind:value={$methods} />
      <Toggle label="Grafik" bind:value={$chart} />
      <Toggle label="Not" bind:value={$note} />
      <Toggle label="Hareketsiz" bind:value={$still} />
    </div>
    <p sx={{ text: "sm", color: "muted" }} role="status">{() => `Durum: ${$method} · ${$months} ay · ${$status}`}</p>
    {/* The props, group by group:
        - amount / rate / months / method (all bound): the inputs; method is "annuity" (equal payments) or "linear"
          (equal principal: the first payment is the largest, labels.lastPayment shows the last one).
        - methods: the method switch. currency: an ISO 4217 code for every figure.
        - minMonths / maxMonths: the ends of the term slider (it moves in 6-month steps).
        - chart: the stacked yearly bars of principal and interest. note: our own estimate line, or false for none.
        - onSummary: every new summary { payment, lastPayment, total, interest, months[] }.
        - labels: every text; year(n) names a bar, months(n) is the term slider's value text.
        - motion: false / "none" makes the figures jump and the bars appear without growing (reduced motion too).
        - class: our class on the root (the tests find the Lab by it). */}
    <LoanCalculator class="lab-loan" bind:amount={$amount} bind:rate={$rate} bind:months={$months} bind:method={$method}
      methods={() => $methods} currency={() => $currency} minMonths={6} maxMonths={120}
      chart={() => $chart} note={() => ($note ? "Yalnız bir tahmindir; gerçek rakamları kredi veren belirler." : false)}
      onSummary={(s: LoanSummary) => { $status = `taksit ${r(s.payment)} · son ${r(s.lastPayment)} · toplam ${r(s.total)} · faiz ${r(s.interest)}` }}
      motion={() => ($still ? "none" : true)}
      labels={{ amount: "Tutar", rate: "Yıllık oran", term: "Vade", method: "Geri ödeme yöntemi", annuity: "Eşit taksit", linear: "Eşit anapara",
        payment: "Aylık taksit", firstPayment: "İlk taksit", total: "Toplam geri ödeme", interest: "Toplam faiz", principal: "Anapara",
        interestPart: "Faiz", chart: "Yıllara göre anapara ve faiz", year: (n: number) => `${n}. yıl`, months: (n: number) => `${n} ay`,
        lastPayment: (amount: string) => `Son taksit: ${amount}`, note: "Varsayılan not (note prop'u yoksa)" }} />
    <div sx={{ flex: ["row", "wrap"], gap: 2 }}>
      <Button size="sm" variant="ghost" on:click={() => { $rate = 0 }}>Faizsiz</Button>
      <Button size="sm" variant="ghost" on:click={() => { $amount = 100000; $rate = 12; $months = 12; $method = "annuity" }}>Başa dön</Button>
    </div>
  </div>
}
