// CookieJar: the smallest useful RateLimitNotice — a cookie jar that lets you take three cookies, then makes you wait
// ten seconds. The jar's quota lives in the rate manager; the notice counts down and holds the button back.
//
// What it shows:
// - rateLimit().quota(key, { limit, per }) from march/managers/rate keeps the count: take() is false once it is used
//   up, and resetIn() says how long until a unit frees up.
// - <RateLimitNotice quota={jar}> reads that quota by itself: when it has nothing left, the notice appears with a
//   ring that runs down, and the button inside is disabled (and described by the notice for screen readers).
// - When the wait is over the notice clears itself and the button works again; nothing else to write.
// When to use it: any action with a limit (send the code again, export, invite), with the limit kept in one place.
import { Button } from "march/ui"
import { RateLimitNotice } from "march/guide"
import { rateLimit } from "march/managers/rate"

export function CookieJar() {
  // Three cookies per ten seconds, shared by everything that asks for the "cookies" quota.
  const jar = rateLimit().quota("cookies", { limit: 3, per: "10s" })
  // How many cookies we ate (just for the fun of it).
  let $eaten = 0
  return <div sx={{ flex: "col", gap: 2, p: 3 }}>
    {/* jar.remaining() is reactive: the cookies left, an empty jar while it rests. */}
    <p style={{ fontSize: "2.5rem", margin: "0" }}>{() => "🍪".repeat(jar.remaining()) || "🫙"}</p>
    <p sx={{ text: "sm", color: "muted" }}>{() => `Yenen kurabiye: ${$eaten}`}</p>
    {/* labels.message gets the time ("0:07") and the seconds; tone "info" makes it friendly instead of a warning. */}
    <RateLimitNotice quota={jar} tone="info" labels={{ message: (time: string) => `Kavanoz dinleniyor, ${time} sonra yine gel`, ready: "Kavanoz yine dolu" }}>
      <Button variant="primary" on:click={() => { if (jar.take()) $eaten = $eaten + 1 }}>Kurabiye al</Button>
    </RateLimitNotice>
  </div>
}
