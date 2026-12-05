// VerifyEmailLab: the full-featured VerifyEmail example; it uses every prop at least once.
//
// Props shown here: email, onVerify, onVerified, onResend, length, pattern, autoSubmit, cooldown, startCooldown, now,
// onChangeEmail, changeEmailHref, successDelay, disabled, labels, logo, title, subtitle, headingLevel, footer, plain,
// motion and class.
// Use it as a reference when you need one specific option: find the prop below, copy the line.
// VerifyEmailLab.test.tsx (next to this file) checks this example; it runs in MarchIDE's Tests tab when you save.
import { VerifyEmail } from "march/account"
import { Button } from "march/ui"
import { animate } from "march/motion"

const wait = (ms: number) => new Promise((r) => setTimeout(r, ms))

export function VerifyEmailLab() {
  // our clock for the countdown: "+15 sn" moves it (a fixed date, never "today")
  let $now = new Date(2026, 5, 15, 12, 0).getTime()
  let $own = false
  let $log = "—"
  return <div sx={{ flex: "col", gap: 2 }}>
    <div sx={{ flex: ["row", "wrap"], gap: 2 }}>
      <Button size="sm" on:click={() => $now = $now + 15_000}>+15 sn</Button>
      <Button size="sm" on:click={() => $own = !$own}>{() => ($own ? "Hazır hareket" : "Kendi hareketim")}</Button>
    </div>
    <p sx={{ text: "sm", color: "muted" }}>{() => `Son: ${$log}`}</p>
    {/* The props, group by group:
        - email: shown in the sentence. onVerify: our check (reject = wrong). onVerified: after the success mark.
        - onResend + cooldown + startCooldown + now: the resend button, its wait, whether it waits at once, our clock.
        - length / pattern: 6 characters, letters and digits. autoSubmit={false}: only the Verify button submits.
        - onChangeEmail / changeEmailHref: "Change e-mail" (the address wins when both are given; here the hook).
        - successDelay: how long the success state shows before onVerified. disabled: locks the boxes.
        - labels: every text; prompt(email, length) writes the sentence, resendIn(n) the countdown.
        - motion: "subtle" (shake + pop), "none" / false, or our own function `(el, moment)`: moment is "enter",
          "shake", "success" or "float". Ours bumps the boxes up instead of shaking them (march/motion's animate,
          which honours reduced motion).
        - logo / title / subtitle / headingLevel / footer / plain / class: the card. */}
    <VerifyEmail class="lab-verify"
      email="lab@ornek.com"
      onVerify={async (c: string) => { await wait(200); $log = `onVerify ${c}`; if (c !== "LAB123") throw new Error("Lab kodu LAB123") }}
      onVerified={() => { $log = `${$log} · onVerified` }}
      onResend={async () => { await wait(200); $log = "onResend" }}
      length={6}
      pattern="alphanumeric"
      autoSubmit={false}
      cooldown={30}
      startCooldown
      now={() => $now}
      onChangeEmail={() => { $log = "onChangeEmail" }}
      changeEmailHref={undefined}
      successDelay={300}
      disabled={false}
      labels={{ verify: "Kodu dene", resendIn: (n: number) => `${n} sn sonra yeni kod`, resend: "Yeni kod", prompt: (who: unknown, n: number) => [`${n} karakterlik kod `, who, " adresinde."] }}
      logo={<span sx={{ text: "2xl" }}>🧪</span>}
      title="Laboratuvar doğrulaması"
      subtitle={undefined}
      headingLevel={2}
      footer={<span>Kod gelmedi mi? Spam klasörüne bak.</span>}
      plain={false}
      motion={() => ($own
        ? (el: HTMLElement, moment: string) => (moment === "shake" ? animate(el, { transform: ["translateY(0px)", "translateY(-10px)", "translateY(0px)"] }, { duration: 300 }) : undefined)
        : "subtle")} />
  </div>
}
