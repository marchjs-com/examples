import { ChoicePicker, Card } from "march/ui"
import { SafeEmbed } from "march/library"

// MovieNight: the creative-simple SafeEmbed example, a "Friday movie night" card with a privacy-friendly video.
// What it shows: SafeEmbed in two steps. First it loads NOTHING from the video site, not even a thumbnail: you see a
// poster made locally from the video id (title, length, where it comes from), a short notice and a Play button.
// Only when the viewer presses Play is the player frame created, on the site's privacy host. A two-option picker
// lets the viewer choose which of two video sites the same film is played from.
// Props shown here: url (changes live), title, duration, lang, labels.play (a function of title and site name).
// The film is an openly licensed one (CC BY 3.0); its credit is in the card's subtitle.
// How to use it as a reference: copy it for any page that shows an outside video and must not leak a visit before
// the viewer asks for it. Add `consent="remember"` (see SharedLink) when people watch several videos in a row.

// The two links point at the same film on two different video sites; the picker's value is the link itself, so
// binding it to `$url` is enough to switch the site.
const SOURCES = [
  { value: "https://www.youtube.com/watch?v=aqz-KE-bpKQ", label: "YouTube" },
  { value: "https://vimeo.com/1084537", label: "Vimeo" },
]

export function MovieNight() {
  // The link that is currently chosen. Starts with the first source.
  let $url = SOURCES[0]!.value
  return <Card m:theme="night" title="Cuma sinema gecesi" subtitle="Big Buck Bunny · © Blender Foundation | www.bigbuckbunny.org · CC BY 3.0">
    <div sx={{ flex: "col", gap: 3 }}>
      {/* The source picker. bind:value links its choice to `$url`; aria-label names the group for screen readers. */}
      <ChoicePicker bind:value={$url} options={SOURCES} aria-label="Nereden izlensin" />
      {/* The embed. url: the video link (the site and the video id are read from it; switching `$url` swaps the
          poster and the site name). title: names the poster, the Play button and the player frame. duration: seconds,
          printed on the generated poster. lang: the player's language. labels.play: the Play button's accessible
          name, a function that receives the title and the site name so the name says where the video loads from. */}
      <SafeEmbed url={$url} title="Big Buck Bunny" duration={634} lang="tr"
        labels={{ play: (title: string, site: string) => `${title} oynat (${site} üzerinden)` }} />
    </div>
  </Card>
}
