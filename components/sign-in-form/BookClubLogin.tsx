// BookClubLogin: the smallest useful SignInForm — a cosy sign-in card for a neighbourhood book club, with a logo,
// its own heading and nothing more than e-mail, password and "remember me".
//
// What it shows:
// - SignInForm is UI only. It never talks to a server: `onSubmit` is OUR hook. It gets `{ email, password, remember }`
//   and returns a promise. While the promise runs the button spins and the form is locked; when it rejects, the
//   message of the Error appears in a red Alert above the form and the password field is focused and selected, ready
//   to be typed again.
// - `parts` picks the optional pieces. Here only "remember": no providers, no e-mail link, no forgot / sign-up links.
// - `logo`, `title` and `subtitle` fill the top of the card; any node works as a logo.
// When to use it: a small app with plain e-mail + password accounts.
import { SignInForm } from "march/account"

// A pretend wait, standing in for the network.
const wait = (ms: number) => new Promise((r) => setTimeout(r, ms))

export function BookClubLogin() {
  // Who is signed in (empty: nobody yet). One signal: the card is swapped for a greeting when it is set.
  let $member = ""
  return <div sx={{ flex: "col", gap: 3 }} style={{ maxWidth: "26rem" }}>
    {() => ($member
      ? <p sx={{ text: "lg" }}>📚 Hoş geldin, {$member}! Bu ayın kitabı: “Saatleri Ayarlama Enstitüsü”.</p>
      : <SignInForm
          logo={<span style={{ fontSize: "2.5rem" }}>📚</span>}
          title="Kitap Kulübü"
          subtitle="Bu ayın okumasına katıl"
          parts={["remember"]}
          // The hook: any e-mail works, the password must be "okuma". A thrown Error becomes the Alert's text.
          onSubmit={async ({ email, password }: { email: string; password: string }) => {
            await wait(700)
            if (password !== "okuma") throw new Error("Parola yanlış. İpucu: kulübün en sevdiği eylem.")
          }}
          // Called only after onSubmit fulfilled: show the greeting with the part of the address before "@".
          onSuccess={({ email }: { email: string }) => { $member = email.split("@")[0] }} />)}
  </div>
}
