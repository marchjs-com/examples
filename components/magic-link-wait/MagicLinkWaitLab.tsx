// MagicLinkWaitLab: the full-featured MagicLinkWait example; it uses every prop at least once.
//
// Props shown here: email, apps, onOpenApp, onResend, cooldown, startCooldown, now, onUsePassword, passwordHref, check,
// checkEvery, onConfirmed, successDelay, illustration, confirmed, labels, logo, title, subtitle, headingLevel, footer,
// plain, motion and class.
// Use it as a reference when you need one specific option: find the prop below, copy the line.
// MagicLinkWaitLab.test.tsx (next to this file) checks this example; it runs in MarchIDE's Tests tab when you save.
import { MagicLinkWait } from "march/account"
import { Button } from "march/ui"

export function MagicLinkWaitLab() {
  // our clock for the countdown (a fixed date; "+30 sn" moves it), the outside "opened" switch and the log
  let $now = new Date(2026, 5, 15, 12, 0).getTime()
  let $opened = false
  let $still = false
  let $log = "—"
  return <div sx={{ flex: "col", gap: 2 }}>
    <div sx={{ flex: ["row", "wrap"], gap: 2 }}>
      <Button size="sm" on:click={() => $now = $now + 30_000}>+30 sn</Button>
      <Button size="sm" on:click={() => $opened = true}>Açıldı say</Button>
      <Button size="sm" on:click={() => $still = !$still}>{() => ($still ? "Hareket açık" : "Hareketsiz")}</Button>
    </div>
    <p sx={{ text: "sm", color: "muted" }}>{() => `Son: ${$log}`}</p>
    {/* The props, group by group:
        - email: shown in the sentence. apps / onOpenApp: mail app buttons from data (href → a link, else the hook).
        - onResend / cooldown / startCooldown / now: resend, its wait, whether it waits at once, our clock.
        - onUsePassword / passwordHref: "Use a password instead" (the address wins when both are given).
        - check / checkEvery: our polling hook (here it never says yes; "Açıldı say" uses `confirmed` instead).
        - confirmed: the success state from outside; onConfirmed / successDelay: what follows it and when.
        - illustration: the drawing (undefined keeps the envelope); motion: "subtle" floats it, false keeps it still
          (the card is drawn again when "Hareketsiz" flips it: the float starts with the drawing).
        - labels: every text; resendIn(n) writes the countdown, sentText(email) the sentence.
        - logo / title / subtitle / headingLevel / footer / plain / class: the card. */}
    {() => <MagicLinkWait class="lab-magic"
      email="lab@ornek.com"
      apps={[{ id: "web", label: "Web postası", icon: "lucide:globe", href: "https://mail.example.com" }, { id: "app", label: "Uygulama", icon: "lucide:mail" }]}
      onOpenApp={(id: string) => { $log = `onOpenApp ${id}` }}
      onResend={async () => { $log = "onResend" }}
      cooldown={30}
      startCooldown
      now={() => $now}
      onUsePassword={() => { $log = "onUsePassword" }}
      passwordHref={undefined}
      check={async () => false}
      checkEvery={10}
      onConfirmed={() => { $log = "onConfirmed" }}
      successDelay={200}
      illustration={undefined}
      confirmed={() => $opened}
      labels={{ resendIn: (n: number) => `${n} sn sonra yeniden`, resend: "Yeniden yolla", password: "Parolayla gir", doneTitle: "Laboratuvardasın" }}
      logo={<span sx={{ text: "2xl" }}>🧪</span>}
      title={undefined}
      subtitle={undefined}
      headingLevel={2}
      footer={<span>Bağlantı 15 dakika geçerli.</span>}
      plain={false}
      motion={$still ? false : "subtle"} />}
  </div>
}
