// SignInFormLab: the full-featured SignInForm example; it uses every prop at least once.
//
// Props shown here: onSubmit, onSuccess, email, remember, providers, onProvider, onForgot, forgotHref, onMagicLink,
// onSignUp, signUpHref, parts, capsIcon, magicIcon, disabled, labels, logo, title, subtitle, headingLevel, footer,
// plain, motion and class.
// Use it as a reference when you need one specific option: find the prop below, copy the line.
// SignInFormLab.test.tsx (next to this file) checks this example; it runs in MarchIDE's Tests tab when you save.
import { SignInForm } from "march/account"
import { Button } from "march/ui"

const wait = (ms: number) => new Promise((r) => setTimeout(r, ms))

export function SignInFormLab() {
  // The Lab's own switches and the log of what the hooks received.
  let $locked = false
  let $plain = false
  let $links = false
  let $log = "—"
  return <div sx={{ flex: "col", gap: 2 }}>
    <div sx={{ flex: ["row", "wrap"], gap: 2 }}>
      <Button size="sm" on:click={() => $locked = !$locked}>{() => ($locked ? "Kilidi aç" : "Kilitle")}</Button>
      <Button size="sm" on:click={() => $plain = !$plain}>{() => ($plain ? "Kartlı" : "Çerçevesiz")}</Button>
      <Button size="sm" on:click={() => $links = !$links}>{() => ($links ? "Kancalar" : "Bağlantılar")}</Button>
    </div>
    <p sx={{ text: "sm", color: "muted" }}>{() => `Son: ${$log}`}</p>
    {/* The props, group by group:
        - onSubmit / onSuccess: our hooks. onSubmit returns a promise (busy meanwhile); a rejection's message goes to
          the Alert. onSuccess runs only after a fulfilled onSubmit.
        - email / remember: starting values (a returning user, "remember me" ticked).
        - providers / onProvider: "Continue with …" buttons from data; the pressed one spins while the hook runs.
        - onForgot or forgotHref, onSignUp or signUpHref: each link is a hook or an address (the address wins).
        - onMagicLink: adds "E-mail me a link instead"; it checks the e-mail first.
        - parts: which optional pieces show (here all of them, listed by name).
        - capsIcon / magicIcon: own icons for the Caps Lock warning and the magic-link button.
        - disabled: locks every field and button (a maintenance window, say).
        - labels: every text, including the validation messages and "Continue with …".
        - logo / title / subtitle / headingLevel: the top of the card (h2 here: the Lab is a section of a page).
        - footer: replaces the default sign-up line under the card.
        - plain: no card frame, for a dialog or a panel of your own.
        - motion: "subtle" (default) or "none" / false; reduced motion is honoured either way.
        - class: our class on the card (the tests find it by it). */}
    {() => <SignInForm class="lab-signin"
      onSubmit={async (v: { email: string; password: string; remember: boolean }) => { await wait(300); if (v.password !== "laboratuvar") throw new Error("Lab parolası yanlış"); $log = `onSubmit ${v.email} hatırla=${v.remember}` }}
      onSuccess={() => { $log = `${$log} · onSuccess` }}
      email="lab@ornek.com"
      remember
      providers={[{ id: "github", label: "GitHub", icon: "simple-icons:github" }, { id: "sso", label: "Kurum girişi", icon: "lucide:building-2" }]}
      onProvider={async (id: string) => { await wait(300); $log = `onProvider ${id}` }}
      onForgot={(email: string) => { $log = `onForgot ${email}` }}
      forgotHref={$links ? "#parola" : undefined}
      onMagicLink={async (email: string) => { await wait(300); $log = `onMagicLink ${email}` }}
      onSignUp={() => { $log = "onSignUp" }}
      signUpHref={$links ? "#kayit" : undefined}
      parts={["remember", "forgot", "providers", "magic", "signUp", "capsLock"]}
      capsIcon="lucide:triangle-alert"
      magicIcon="lucide:wand-sparkles"
      disabled={$locked}
      labels={{ submit: "Laboratuvara gir", magic: "Sihirli bağlantı yolla", remember: "Bu cihazı hatırla", capsLock: "Büyük harf kilidi açık!", continueWith: (n: string) => `${n} ile gir` }}
      logo={<span sx={{ text: "2xl" }}>🧪</span>}
      title="Laboratuvar"
      subtitle="Tüm seçenekler bir arada"
      headingLevel={2}
      footer={<span>Hesabın yok mu? <Button variant="link" on:click={() => { $log = "kendi alt bilgim" }}>Davet iste</Button></span>}
      plain={$plain}
      motion="subtle" />}
  </div>
}
