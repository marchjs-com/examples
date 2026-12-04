import { Card } from "march/ui"
import { SafeEmbed } from "march/library"

// SafeEmbedLab: every SafeEmbed prop in one place, the full-featured reference example.
// Props shown here: url, title, duration, poster (the generated one, your own node, false), thumbnail, aspect, start,
// autoplay, consent (ask, remember, always), notice, privacyHref, fallback, privacy, captions, lang, muted, loop,
// labels, motion (all off, or one animation off), class, onActivate, onLoad.
// Use it to look up a prop, to compare the consent modes side by side, and as the fixture SafeEmbedLab.test.tsx checks.
// Each embed is a separate case, one idea each (see the notes before every one). The film is the open-licensed short
// Big Buck Bunny (CC BY 3.0; its credit page is the privacyHref address used below).
// Nothing is loaded from a video site until Play is pressed, so opening this page contacts none of them.
const YT = "https://www.youtube.com/watch?v=aqz-KE-bpKQ"
const VIMEO = "https://vimeo.com/1084537"

export function SafeEmbedLab() {
  // The last event text; onActivate and onLoad write to it, the live region below announces it.
  let $log = "henüz oynatılmadı"
  return <div sx={{ flex: "col", gap: 4 }}>
    {/* aria-live="polite": a screen reader reads each new event without interrupting. */}
    <div class="lab-log" aria-live="polite">{`Olay: ${$log}`}</div>
    <div sx={{ grid: "fit", gap: 3 }}>
      {/* lab-main: the most complete one. start={30}: the player starts at second 30. autoplay: it plays as soon as it
          has loaded after the click. captions: subtitles on. lang: the player and subtitle language. consent="ask":
          the notice shows every time and nothing is remembered (the click itself is the consent for this one video).
          privacyHref: where the notice's privacy link goes. onActivate(how): the viewer pressed Play ("frame" means the
          player frame was created, "link" the video's own page was opened). onLoad: the player frame has loaded. */}
      <SafeEmbed class="lab-main" url={YT} title="Big Buck Bunny" duration={634} start={30} autoplay captions lang="tr"
        consent="ask" privacyHref="https://www.bigbuckbunny.org"
        onActivate={(how: string) => { $log = `başladı (${how})` }} onLoad={() => { $log = "oynatıcı yüklendi" }} />
      {/* The second embed: another video site. consent="remember": adds an "always allow this site" box, saved in the consent
          manager when ticked. thumbnail="provider": the site's own still image replaces the generated poster, loaded
          only once outside content is allowed. muted / loop: player options. motion={{ breathe: false }}: only the
          breathing Play button is turned off, hover and swap stay. labels: your own texts; notice and remember are
          functions of the site name, privacy is plain text (the notice's link). */}
      <SafeEmbed class="lab-vimeo" url={VIMEO} title="Big Buck Bunny (Vimeo)" duration={596} consent="remember" thumbnail="provider"
        muted loop motion={{ breathe: false }}
        labels={{ notice: (site: string) => `Oynatınca ${site} çerez koyabilir.`, remember: (site: string) => `${site} için hatırla`, privacy: "Gizlilik sayfası" }} />
      {/* lab-square: the bare minimum look. aspect={1}: a square frame instead of 16:9. poster={false}: a plain dark
          surface, no generated poster. notice={false}: no notice at all. motion={false}: every animation off.
          consent="always": the app already has the viewer's consent, so no notice is needed. privacy={false}: the
          site's normal host instead of its privacy host. autoplay={false}: the viewer presses play in the player. */}
      <SafeEmbed class="lab-square" url={YT} title="Kare kesit" aspect={1} poster={false} notice={false} motion={false}
        consent="always" privacy={false} autoplay={false} />
      {/* lab-link: fallback="link": Play opens the video on the site in a new tab instead of embedding a frame (also
          what is shown when the page's content security policy blocks frames). aspect={4 / 3}: another shape.
          poster: any node of your own replaces the generated poster. labels.open: the link's text, a function of the
          site name. */}
      <SafeEmbed class="lab-link" url={VIMEO} title="Yeni sekmede aç" fallback="link" aspect={4 / 3}
        poster={<div sx={{ p: 4 }} class="lab-own-poster">Kendi afişim</div>}
        labels={{ open: (site: string) => `${site} sitesinde izle` }} />
      {/* lab-bad: a link that is not a video. Nothing is embedded; labels.invalid is the message shown in its place. */}
      <SafeEmbed class="lab-bad" url="https://example.com/video" labels={{ invalid: "Bu bir video bağlantısı değil" }} />
    </div>
    {/* The same embed on a dark theme (m:theme="night"). notice accepts your own text instead of the built-in one. */}
    <Card m:theme="night">
      <SafeEmbed url={YT} title="Koyu zeminde" notice="Oynatınca video sitesinden içerik yüklenir." />
    </Card>
  </div>
}
