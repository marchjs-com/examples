// ForgotPasswordFormLab: the full-featured ForgotPasswordForm example; it uses every prop at least once.
//
// Props shown here: onSubmit, onResend, email, cooldown, now, onBack, backHref, onStepChange, markIcon, disabled,
// labels, logo, title, subtitle, headingLevel, footer, plain, motion and class.
// Use it as a reference when you need one specific option: find the prop below, copy the line.
// ForgotPasswordFormLab.test.tsx (next to this file) checks this example; it runs in MarchIDE's Tests tab when you save.
import { ForgotPasswordForm } from "march/account"
import { Button } from "march/ui"

const wait = (ms: number) => new Promise((r) => setTimeout(r, ms))

export function ForgotPasswordFormLab() {
  // `now` is the clock the countdown reads. A signal of our own: "+10 sn" moves time forward without waiting, the
  // same trick a test uses (a fixed date, never "today").
  let $now = new Date(2026, 5, 15, 12, 0).getTime()
  let $log = "—"
  return <div sx={{ flex: "col", gap: 2 }}>
    <div sx={{ flex: ["row", "wrap"], gap: 2 }}>
      <Button size="sm" on:click={() => $now = $now + 10_000}>+10 sn</Button>
    </div>
    <p sx={{ text: "sm", color: "muted" }}>{() => `Son: ${$log}`}</p>
    {/* The props, group by group:
        - onSubmit / onResend: our hooks ({ email } → promise); onResend defaults to onSubmit.
        - email: the starting address; cooldown: seconds before resending; now: the clock (ms or a Date).
        - onBack / backHref: "Back to sign in" (the address wins when both are given; here only the hook).
        - onStepChange: "form" → "sent" → "form".
        - markIcon: the mark of the second step; disabled: locks the form.
        - labels: every text; resendIn(n) writes the countdown.
        - logo / title / subtitle / headingLevel / footer / plain / motion / class: the card around it. */}
    <ForgotPasswordForm class="lab-forgot"
      onSubmit={async ({ email }: { email: string }) => { await wait(200); $log = `onSubmit ${email}` }}
      onResend={async ({ email }: { email: string }) => { await wait(200); $log = `onResend ${email}` }}
      email="lab@ornek.com"
      cooldown={20}
      now={() => $now}
      onBack={() => { $log = "onBack" }}
      backHref={undefined}
      onStepChange={(step: string) => { $log = `adım ${step}` }}
      markIcon="lucide:mail-check"
      disabled={false}
      labels={{ submit: "Bağlantı yolla", resendIn: (n: number) => `${n} sn bekle`, resend: "Bir daha yolla", back: "Girişe dön" }}
      logo={<span sx={{ text: "2xl" }}>🧪</span>}
      title="Laboratuvar parolası"
      subtitle="Adresini yaz, bağlantı yollayalım"
      headingLevel={2}
      footer={undefined}
      plain={false}
      motion="subtle" />
  </div>
}
