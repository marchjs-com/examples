import { ErrorPage, type ErrorPageKind } from "march/app"
import { Segmented, Card } from "march/ui"

// The error states of an online shop: the real-life use of ErrorPage.
// One component covers every page an app needs when it cannot show the real one:
// - "500": our side broke. `details` (an Error or a text) opens in a Disclosure with a copy button, `requestId` is shown
//   so a customer can quote it to support, and `onRetry` retries (its promise keeps the button busy).
// - "maintenance": `eta` is when the work ends; the page counts down to it and `onEtaEnd` fires once at zero.
// - "forbidden": `contactHref` adds "Contact us" (a mailto:, https:// or a route).
// - "offline": the browser lost its connection; retry is the natural next step.
// The Segmented control only switches the kind so you can compare them; in an app each route shows the one it needs.

const FAILURE = new Error("Ödeme servisine ulaşılamadı (504)")

export function ShopStatus() {
  let $kind: ErrorPageKind = "500"
  let $note = ""
  // a maintenance window that ends 15 minutes from now
  const endsAt = Date.now() + 15 * 60e3
  return <Card>
    <div sx={{ flex: "col", gap: 3 }}>
      <Segmented value={$kind} setValue={(v: ErrorPageKind | null) => { if (v) $kind = v }} ariaLabel="Durum"
        options={[{ value: "500", label: "500" }, { value: "maintenance", label: "Bakım" }, { value: "forbidden", label: "Yetki" }, { value: "offline", label: "Çevrimdışı" }]} />
      {/* The page reads $kind through a function, so switching redraws its parts in place. */}
      {() => <ErrorPage kind={$kind} size="section" headingLevel={2}
        details={FAILURE} requestId="ord-2026-48151"
        onRetry={() => new Promise<void>((done) => setTimeout(() => { $note = "Yeniden denendi: ödeme servisi hâlâ yanıt vermiyor"; done() }, 800))}
        eta={endsAt} onEtaEnd={() => { $note = "Bakım bitti" }}
        contactHref="mailto:destek@ornek-magaza.com" />}
      <p sx={{ m: 0, color: "muted" }} aria-live="polite">{() => $note}</p>
    </div>
  </Card>
}
