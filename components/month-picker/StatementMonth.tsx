// StatementMonth: a real billing page. The month field filters the shop's orders; months before the shop opened and
// after the current month cannot be picked, and months whose books are closed are crossed out.
//
// What it shows:
// - The field form of MonthPicker: a button that looks like a text field, showing "Haziran 2026" in the locale, and
//   opens the month grid in a popover. A pick closes it and returns focus to the field.
// - min / max limit the range ("YYYY-MM"); isDisabled blocks single months (here: closed books).
// - The year in the popup's header is a button: it opens a decade of years, so a far year is two presses away.
// - Keyboard: ArrowDown opens the field; inside, arrows move (and run on into the next year), PageUp / PageDown change
//   the year, Enter picks, Escape closes.
// When to use it: statements, reports, payroll, subscriptions: anything billed or summed per month.
import { Card, Field, Badge } from "march/ui"
import { MonthPicker } from "march/time"

const ORDERS = [
  { id: "S-1041", month: "2026-04", who: "Deniz Kaya", total: 420 },
  { id: "S-1042", month: "2026-05", who: "Ece Yıldız", total: 1280 },
  { id: "S-1043", month: "2026-05", who: "Mert Arslan", total: 310 },
  { id: "S-1044", month: "2026-06", who: "Selin Demir", total: 860 },
  { id: "S-1045", month: "2026-06", who: "Can Öztürk", total: 2150 },
  { id: "S-1046", month: "2026-06", who: "Elif Şahin", total: 95 },
]
// Months whose books are closed: they stay visible but cannot be picked.
const CLOSED = new Set(["2026-01", "2026-02"])
const money = new Intl.NumberFormat("tr", { style: "currency", currency: "TRY" })

export function StatementMonth() {
  let $month: string | null = "2026-06"
  const orders = () => ORDERS.filter((o) => o.month === $month)
  return <Card sx={{ p: 3, gap: 3 }} style={{ maxWidth: "32rem" }}>
    {/* Field gives the picker its visible label; the field button is named by it. */}
    <Field label="Ekstre ayı">
      {/* min: the shop opened in March 2025; max: nothing after this month (the demo's clock is fixed to June 2026
          with `now`, so the "this month" ring is the same on every machine). name="month" adds a hidden input, so
          the value is sent with a surrounding form. */}
      <MonthPicker bind:value={$month} min="2025-03" max="2026-06" isDisabled={(m: string) => CLOSED.has(m)}
        now={() => new Date(2026, 5, 15)} name="month" placeholder="Ay seçin" />
    </Field>
    <div sx={{ flex: "col", gap: 1 }} role="status">
      {() => orders().length === 0
        ? <span sx={{ color: "muted" }}>Bu ay sipariş yok.</span>
        : orders().map((o) => <div sx={{ flex: "row", gap: 2 }} style={{ justifyContent: "space-between" }}>
          <span><Badge>{o.id}</Badge> {o.who}</span><strong>{money.format(o.total)}</strong>
        </div>)}
    </div>
    <strong>{() => `Toplam: ${money.format(orders().reduce((s, o) => s + o.total, 0))}`}</strong>
  </Card>
}
