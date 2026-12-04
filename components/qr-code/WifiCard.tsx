// WifiCard: the creative-but-minimal QrCode example.
//
// What it shows: a "join our Wi-Fi" card. Type a network name and a password and the code redraws as you type: the old
// code fades out while the new one reveals in a wave from the centre.
// When to use this pattern: any code that encodes text the user can change (a share link, a table number, a coupon).
// QrCode only needs `value`; everything else is the look.
//
// How the Wi-Fi string works: phones understand "WIFI:T:WPA;S:<name>;P:<password>;;" and offer to join the network.
// The code is rebuilt from the two signals because `value` is computed from them.
//
// Animation: the reveal wave and the fade of the old code run on the motion engine, so the global speed, "Stop all"
// and reduced motion apply. Set reveal={false} to draw it at once.
// Accessibility: the card is role="img"; `label` gives it a short name instead of reading out the whole string.
import { QrCode, TextInput } from "march/ui"

export function WifiCard() {
  // Two signals the code is made from. Every keystroke changes them and QrCode encodes again.
  let $name = "Kafe Misafir"
  let $pass = "simit-cay-42"
  return <div sx={{ flex: ["col", "center"], gap: 3, p: 3 }}>
    {/* shape="dot" + eyes="circle": a softer, friendly look. color paints the modules with a theme colour; the
        default paper background keeps it dark on light, so it scans in dark mode too. */}
    <QrCode value={`WIFI:T:WPA;S:${$name};P:${$pass};;`} shape="dot" eyes="circle" color="brand-purple" size={180}
      label={`Wi-Fi: ${$name}`} caption="Kameranla okut, ağa katıl" />
    {/* bind:value writes the typed text back into the signals. */}
    <div sx={{ flex: "col", gap: 2, w: "full" }}>
      <TextInput bind:value={$name} aria-label="Ağ adı" placeholder="Ağ adı" />
      <TextInput bind:value={$pass} aria-label="Şifre" placeholder="Şifre" />
    </div>
  </div>
}
