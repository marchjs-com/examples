// TeamSettings: the "Members" tab of a team's settings. A plan with 10 seats (3 free), invites that go through a
// (pretend) server, the pending invitations with Resend / Revoke, and a join link to copy.
//
// What it shows:
// - `seatsLeft` + `seatsTotal` draw "3 of 10 seats left" with a thin bar. Paste more valid addresses than there are
//   seats and Send turns off with the reason next to it (also linked to the button for screen readers).
// - `onSend` returns one result per address: `{ email, status: "sent" | "member" | "failed", error }`. Sent ones and
//   members leave the field; failed ones stay so they can be fixed and sent again. While the promise runs, Send is
//   busy; if it rejects, its message shows and nothing is lost.
// - `pending` is our list; `onResend` / `onRevoke` are hooks per row (busy and error per row as well). "Sent 2 days
//   ago" is computed from `now`: pass your own clock (here a fixed time, so the text never depends on the machine).
// - `inviteLink` shows the link with a CopyButton and "Expires in 6 days"; `onResetLink` makes a new one.
// How to adapt: replace `server` with your API; keep returning the promises so the UI can follow them.
import { InviteMembers } from "march/account"

type Pending = { id: string; email: string; role: string; sentAt: number }

const NOW = new Date(2026, 5, 15, 12, 0).getTime()
const DAY = 86400000
const wait = (ms: number) => new Promise((r) => setTimeout(r, ms))
// The pretend server: "elif@lale.studio" is already in the team, addresses on "hata.com" bounce.
const server = {
  async invite(emails: string[]) {
    await wait(800)
    return emails.map((email) => email.endsWith("@hata.com") ? { email, status: "failed" as const, error: "Alan adı bulunamadı" }
      : email === "elif@lale.studio" ? { email, status: "member" as const } : { email, status: "sent" as const })
  },
}

export function TeamSettings() {
  let $seats = 3
  let $pending: Pending[] = [
    { id: "p1", email: "deniz@lale.studio", role: "admin", sentAt: NOW - 2 * DAY },
    { id: "p2", email: "can@lale.studio", role: "member", sentAt: NOW - 5 * 3600000 },
  ]
  let $link = { url: "https://lale.studio/katil/9f3k2", expiresAt: NOW + 6 * DAY }
  return <div sx={{ flex: "col", gap: 2 }} style={{ maxWidth: "38rem" }}>
    <InviteMembers seatsLeft={() => $seats} seatsTotal={10} now={NOW}
      onSend={async (r: { emails: string[]; role: string }) => {
        const results = await server.invite(r.emails)
        // the sent ones become pending invitations and take a seat each
        const sent = results.filter((x) => x.status === "sent")
        $pending = [...$pending, ...sent.map((x, i) => ({ id: `n${$pending.length + i}`, email: x.email, role: r.role, sentAt: NOW }))]
        $seats = Math.max(0, $seats - sent.length)
        return results
      }}
      pending={() => $pending}
      onResend={async () => { await wait(600) }}
      onRevoke={async (i: Pending) => { await wait(600); $pending = $pending.filter((x) => x.id !== i.id); $seats++ }}
      inviteLink={() => $link}
      onResetLink={async () => { await wait(600); $link = { url: `https://lale.studio/katil/${Math.random().toString(36).slice(2, 7)}`, expiresAt: NOW + 7 * DAY } }} />
  </div>
}
