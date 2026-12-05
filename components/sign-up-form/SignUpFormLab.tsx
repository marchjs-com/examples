// SignUpFormLab: the full-featured SignUpForm example; it uses every prop at least once.
//
// Props shown here: onSubmit, onSuccess, name, email, minLength, rules, strength, confirm, providers, onProvider,
// termsHref, onTerms, privacyHref, onPrivacy, onSignIn, signInHref, parts, disabled, labels, logo, title, subtitle,
// headingLevel, footer, plain, motion and class.
// Use it as a reference when you need one specific option: find the prop below, copy the line.
// SignUpFormLab.test.tsx (next to this file) checks this example; it runs in MarchIDE's Tests tab when you save.
import { SignUpForm } from "march/account"
import { Button } from "march/ui"

const wait = (ms: number) => new Promise((r) => setTimeout(r, ms))

export function SignUpFormLab() {
  let $own = false
  let $locked = false
  let $log = "—"
  return <div sx={{ flex: "col", gap: 2 }}>
    <div sx={{ flex: ["row", "wrap"], gap: 2 }}>
      <Button size="sm" on:click={() => $own = !$own}>{() => ($own ? "Hazır kurallar" : "Kendi kurallarım")}</Button>
      <Button size="sm" on:click={() => $locked = !$locked}>{() => ($locked ? "Kilidi aç" : "Kilitle")}</Button>
    </div>
    <p sx={{ text: "sm", color: "muted" }}>{() => `Son: ${$log}`}</p>
    {/* The props, group by group:
        - onSubmit / onSuccess: our hooks ({ name, email, password, consent }); a rejection's message goes to the Alert.
        - name / email: starting values (an invitation link that knows them).
        - minLength: the length rule of the ready rules; rules: our own list instead ({ id, label, test }).
        - strength: our own 0–4 score for the meter (here: length based).
        - confirm: a second password field that must match.
        - providers / onProvider: "Continue with …" buttons from data.
        - termsHref / onTerms, privacyHref / onPrivacy: the consent's links, an address or a hook each.
        - onSignIn / signInHref: the footer link (replaced here by our own `footer`, so it is shown in the log only).
        - parts: the optional pieces by name; disabled: locks everything.
        - labels: every text, the strength words (`levels`) and the consent sentence (`consent(terms, privacy)`).
        - logo / title / subtitle / headingLevel / footer / plain / motion / class: the card around it. */}
    {() => <SignUpForm class="lab-signup"
      onSubmit={async (v: { name: string; email: string }) => { await wait(300); $log = `onSubmit ${v.name} <${v.email}>` }}
      onSuccess={() => { $log = `${$log} · onSuccess` }}
      name="Lab Kullanıcısı"
      email="lab@ornek.com"
      minLength={10}
      rules={$own ? [{ id: "lab", label: "“lab” kelimesi geçsin", test: (p: string) => p.includes("lab") }, { id: "six", label: "En az 6 karakter", test: (p: string) => p.length >= 6 }] : undefined}
      strength={(p: string) => Math.min(4, Math.floor(p.length / 4))}
      confirm
      providers={[{ id: "github", label: "GitHub", icon: "simple-icons:github" }]}
      onProvider={async (id: string) => { await wait(300); $log = `onProvider ${id}` }}
      termsHref="#kosullar"
      onTerms={() => { $log = "onTerms" }}
      privacyHref={undefined}
      onPrivacy={() => { $log = "onPrivacy" }}
      onSignIn={() => { $log = "onSignIn" }}
      signInHref={undefined}
      parts={["name", "providers", "meter", "rules", "consent", "signIn"]}
      disabled={$locked}
      labels={{ submit: "Laboratuvara katıl", levels: ["Çok zayıf", "Zayıf", "İdare eder", "İyi", "Kaya gibi"], consent: (terms: unknown, privacy: unknown) => ["Okudum: ", terms, " ve ", privacy] }}
      logo={<span sx={{ text: "2xl" }}>🧪</span>}
      title="Laboratuvar kaydı"
      subtitle="Tüm seçenekler bir arada"
      headingLevel={2}
      footer={<Button variant="link" on:click={() => { $log = "kendi alt bilgim" }}>Zaten üyeyim</Button>}
      plain={false}
      motion="subtle" />}
  </div>
}
