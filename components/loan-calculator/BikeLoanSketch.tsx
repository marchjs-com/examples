// BikeLoanSketch: the smallest LoanCalculator — a dream bicycle paid in monthly instalments, sketched on a napkin.
// Three numbers in (price, yearly rate, months), one figure out (the monthly instalment), plus what it adds up to.
//
// What it shows:
// - `currency="TRY"`: every figure is formatted as Turkish lira in the page's language (Intl).
// - `amount`, `rate`, `months`: the starting numbers; not bound, so the calculator keeps its own state.
// - `minMonths` / `maxMonths`: the term slider runs 6…36 months, the range a small purchase needs.
// - `methods={false}` hides the "equal payments / equal principal" switch; `chart={false}` hides the yearly bars.
// - `note`: our own short line under the figures. This is UI only: it multiplies numbers, nothing is applied for and
//   no money moves; it is not a recommendation of any kind.
// - Motion: the figures glide to their new values; reduced motion (or motion="none") makes them jump.
// When to use it: a "what would it cost per month?" corner on a hobby blog, a savings diary, a classroom maths page.
import { LoanCalculator } from "march/calc"

export function BikeLoanSketch() {
  return <div sx={{ flex: "col", gap: 2 }} style={{ maxWidth: "34rem" }}>
    <p sx={{ text: "lg" }}>🚲 Hayalimdeki bisiklet</p>
    <LoanCalculator currency="TRY" amount={36000} rate={24} months={12} minMonths={6} maxMonths={36}
      methods={false} chart={false}
      note="Kâğıt üstünde bir hesap: yalnız rakamları gösterir, bir öneri değildir."
      labels={{ amount: "Bisikletin fiyatı", rate: "Yıllık oran", term: "Kaç ay", payment: "Aylık taksit", total: "Toplam", interest: "Fark" }} />
  </div>
}
