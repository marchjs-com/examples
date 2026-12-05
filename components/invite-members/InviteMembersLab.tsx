// InviteMembersLab: the full-featured InviteMembers example; it uses every prop at least once.
//
// Props shown here: onSend, roles, defaultRole, seatsLeft, seatsTotal, message, validate, pending, onResend, onRevoke,
// now, inviteLink, onResetLink, onEmailsChange, renderPending, sendIcon, resendIcon, revokeIcon, linkIcon, labels,
// motion and class.
// Use it as a reference when you need one specific option: find the prop below, copy the line.
// InviteMembersLab.test.tsx (next to this file) checks this example; it runs in MarchIDE's Tests tab when you save.
import { Button } from "march/ui"
import { InviteMembers } from "march/account"
import { animate } from "march/motion"

type Pending = { id: string; email: string; role?: string; sentAt: Date | number | string }
type Request = { emails: string[]; role: string; message: string }

// A fixed "now": the "3 days ago" texts never depend on the machine's clock (and the tests stay stable).
const NOW = new Date(2026, 5, 15, 12, 0).getTime()
const DAY = 86400000

export function InviteMembersLab() {
  // The Lab's own state: seats, the pending list, what the hooks were asked last, and a switch for failing sends.
  let $seats = 2
  let $pending: Pending[] = [{ id: "p1", email: "sena@ornek.com", role: "editor", sentAt: NOW - 3 * DAY }]
  let $log = "—"
  let $typed = 0
  let $fail = false
  return <div sx={{ flex: "col", gap: 2 }} style={{ maxWidth: "38rem" }}>
    <div sx={{ flex: ["row", "wrap"], gap: 2 }}>
      <Button size="sm" on:click={() => $seats++}>Koltuk ekle</Button>
      <Button size="sm" on:click={() => $fail = !$fail}>{() => ($fail ? "Gönderim çalışsın" : "Gönderim hata versin")}</Button>
    </div>
    <p sx={{ text: "sm", color: "muted" }}>{() => `Adres: ${$typed} · son istek: ${$log}`}</p>
    {/* The props, group by group:
        - class: our class (the tests find the component by it).
        - onSend: gets { emails, role, message }; returns a result per address. Here "@ornek.org" addresses are
          "already a member"; with the failing switch on, the promise rejects and its message shows.
        - roles / defaultRole: the choices and the one picked first; each hint shows under the picker.
        - seatsLeft / seatsTotal: "2 of 4 seats left"; more valid addresses than seats turn Send off with a reason.
        - message: the personal message field (true is the default; false hides it).
        - validate: our own rule: only company addresses; the text is the reason screen readers hear.
        - pending / onResend / onRevoke / renderPending: the waiting invitations, their buttons and our own title.
        - now: the clock for "Sent 3 days ago" and the link's expiry.
        - inviteLink / onResetLink: the link to copy and "New link".
        - onEmailsChange: hears every change of the tokens.
        - sendIcon / resendIcon / revokeIcon / linkIcon: own icons (false hides one).
        - labels: every text the component writes (here a few, in our words).
        - motion: how the results come in: "rise", "fade", "pop", "none" / false, or a function. Ours slides them in
          with march/motion's animate, which honours reduced motion. */}
    <InviteMembers class="lab-invite"
      onSend={async (r: Request) => {
        if ($fail) throw new Error("Davet servisi şu an kapalı")
        $log = `gönder: ${r.emails.length} · ${r.role} · ${r.message || "mesajsız"}`
        $seats = Math.max(0, $seats - r.emails.length)
        return r.emails.map((email) => ({ email, status: email.endsWith("@ornek.org") ? "member" as const : "sent" as const }))
      }}
      roles={[
        { value: "editor", label: "Editör", hint: "Yazıları yazar ve düzenler." },
        { value: "viewer", label: "Okuyucu", hint: "Yalnız okur, yorum yazar." },
      ]}
      defaultRole="viewer"
      seatsLeft={() => $seats} seatsTotal={4}
      message
      validate={(e: string) => (/@ornek\.(com|org)$/.test(e) ? true : "Yalnız şirket adresi")}
      pending={() => $pending}
      onResend={(i: Pending) => { $log = `yeniden: ${i.email}` }}
      onRevoke={(i: Pending) => { $pending = $pending.filter((x) => x.id !== i.id); $log = `geri al: ${i.email}` }}
      renderPending={(i: Pending) => <span>✉️ {i.email}</span>}
      now={NOW}
      inviteLink={{ url: "https://ornek.com/katil/lab", expiresAt: NOW + 5 * DAY }}
      onResetLink={() => { $log = "yeni bağlantı" }}
      onEmailsChange={(list: string[]) => { $typed = list.length }}
      sendIcon="lucide:send" resendIcon="lucide:rotate-cw" revokeIcon="lucide:user-x" linkIcon="lucide:link-2"
      labels={{ send: "Davetleri yolla", role: "Yetki", seats: (l: number, t: number | null) => `${l}/${t ?? "∞"} koltuk boş`,
        overSeats: (n: number, l: number) => `${n} kişi için yalnız ${l} koltuk var`, pending: "Bekleyenler", revoke: "İptal", sent: "Yollandı" }}
      motion={(el: HTMLElement) => animate(el, { opacity: [0, 1], transform: ["translateX(-8px)", "none"] }, { duration: 220 })} />
  </div>
}
