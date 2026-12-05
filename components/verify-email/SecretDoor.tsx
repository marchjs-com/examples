// SecretDoor: a playful VerifyEmail — a four-letter "password of the door". A wrong word shakes the boxes and clears
// them; the right one shows the check mark and the door opens.
//
// What it shows:
// - `length` and `pattern` change the boxes: four letters ("alpha"), uppercase by default.
// - `onVerify(code)` is our hook. Rejecting it (throwing) means "wrong": the boxes shake on the motion engine, empty
//   and focus the first box again, and the Error's message shows in an Alert. Fulfilling it shows the success state.
// - `onVerified` runs `successDelay` ms after the success mark (here 900 ms), the moment to move on.
// - Without `email` the sentence leaves the address out; without `onResend` there is no resend button.
// When to use it: any one-time code (e-mail, SMS, an invite code).
import { VerifyEmail } from "march/account"

const wait = (ms: number) => new Promise((r) => setTimeout(r, ms))

export function SecretDoor() {
  let $open = false
  return <div sx={{ flex: "col", gap: 3 }} style={{ maxWidth: "26rem" }}>
    {() => ($open
      ? <p sx={{ text: "2xl" }}>🚪✨ Kapı açıldı. İçeride sıcak çay var.</p>
      : <VerifyEmail length={4} pattern="alpha" title="Kapının şifresi" subtitle="İpucu: bir sıcak içecek" successDelay={900}
          onVerify={async (code: string) => { await wait(500); if (code !== "ÇAY" && code !== "CAY") throw new Error("Kapı kıpırdamadı. Bir daha dene.") }}
          onVerified={() => { $open = true }} />)}
  </div>
}
