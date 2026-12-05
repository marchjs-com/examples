// AboutUsTeam: a real "About us · our team" page: a short intro, the team grid with team chips and a search, and a
// "Write to …" panel that opens when the e-mail button of an open card is pressed.
//
// What it shows:
// - `members` with every field: photo (left out here, so the initials show), bio, e-mail, links and skills.
// - `onContact(member)`: the e-mail button calls our hook instead of opening a mailto: link, so the page can show
//   its own message form. Without onContact the button is a mailto: link.
// - `links`: each { label, href } is a real link button on the open card (here pages of this site, made up).
// - `columns={3}`: a fixed number of columns; leave it out for "as many as fit".
// - `search`: the search box is on from nine people by itself; with fewer people we turn it on.
// - `bind:open`: the open card (a member id) is ours, so a button in the intro can open Elif's card for the reader.
// When to use it: about pages, a school's staff page, a community's organisers.
import { TeamGrid, type TeamMember } from "march/company"
import { Card, Button, Field, Textarea } from "march/ui"

const TEAM: TeamMember[] = [
  { id: "elif", name: "Elif Arslan", role: "Genel müdür", team: "Yönetim", city: "İstanbul", email: "elif@ornek.test", bio: "On yıldır küçük işletmeler için yazılım yapıyor.", skills: ["Strateji", "Satış"], links: [{ label: "Yazıları", href: "/blog/elif-arslan" }] },
  { id: "can", name: "Can Öztürk", role: "Baş geliştirici", team: "Yazılım", city: "İzmir", email: "can@ornek.test", bio: "Hız ve sadelik takıntılı.", skills: ["TypeScript", "Veritabanı"], links: [{ label: "Konuşmaları", href: "/etkinlikler/can-ozturk" }] },
  { id: "deniz", name: "Deniz Kara", role: "Geliştirici", team: "Yazılım", city: "Ankara", email: "deniz@ornek.test", bio: "Erişilebilirlik testlerinin sahibi.", skills: ["Erişilebilirlik", "Test"] },
  { id: "zeynep", name: "Zeynep Koç", role: "Ürün tasarımcısı", team: "Tasarım", city: "İstanbul", email: "zeynep@ornek.test", bio: "Kullanıcı görüşmelerinden çıkan çizimler.", skills: ["Arayüz", "Araştırma"] },
  { id: "emir", name: "Emir Aydın", role: "Destek uzmanı", team: "Destek", city: "Eskişehir", email: "emir@ornek.test", bio: "Her soruya bir gün içinde yanıt.", skills: ["İletişim"] },
  { id: "nil", name: "Nil Şahin", role: "Grafik tasarımcı", team: "Tasarım", city: "Bursa", bio: "Logolar, afişler, sunumlar." },
]

export function AboutUsTeam() {
  let $open: string | null = null
  let $writeTo: TeamMember | null = null
  let $sent = false
  return <div sx={{ flex: "col", gap: 3 }}>
    <div sx={{ flex: "col", gap: 1 }}>
      <h3>Biz kimiz?</h3>
      <p sx={{ text: "sm", color: "muted" }}>Altı kişilik bir ekibiz; dört şehirden çalışıyoruz.</p>
      <div><Button size="sm" variant="ghost" on:click={() => { $open = "elif" }}>Genel müdürle tanışın</Button></div>
    </div>
    {/* labels: Turkish texts; count(n) is announced as a status when the filter changes the number of people. */}
    <TeamGrid members={TEAM} columns={3} search bind:open={$open}
      onContact={(m: TeamMember) => { $writeTo = m; $sent = false }}
      labels={{ all: "Herkes", teams: "Ekipler", search: "Ekipte ara", email: "Mesaj yaz", count: (n: number) => `${n} kişi`, none: "Aramaya uyan kimse yok." }} />
    {/* Our message panel for onContact: nothing is sent anywhere in this example. */}
    {() => {
      const m = $writeTo
      if (!m) return null
      return <div style={{ maxWidth: "28rem" }}>
        <Card title={`${m.name} için mesaj`}>
          {$sent
            ? <p role="status">Mesajınız iletildi. Teşekkürler!</p>
            : <div sx={{ flex: "col", gap: 2 }}>
                <Field label="Mesajınız" required><Textarea rows={4} /></Field>
                <div sx={{ flex: "row", gap: 2 }}>
                  <Button size="sm" variant="primary" on:click={() => { $sent = true }}>Gönder</Button>
                  <Button size="sm" variant="ghost" on:click={() => { $writeTo = null }}>Vazgeç</Button>
                </div>
              </div>}
        </Card>
      </div>
    }}
  </div>
}
