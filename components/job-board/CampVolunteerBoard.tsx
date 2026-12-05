// CampVolunteerBoard: the smallest fun JobBoard: a summer camp looking for volunteers. Same board as a careers page,
// but the "positions" are marshmallow duty and the night-time story reader.
//
// What it shows:
// - `jobs`: only `id` and `title` are required; team, location, type, remote, tags and summary are optional, and the
//   chips for teams / types / places appear by themselves once there are two or more different values.
// - `onApply`: giving it puts an "Apply" button on every card (our own wording through labels.apply); here it just
//   writes a thank-you line. Without onApply (and onOpen) the cards have no buttons at all.
// - `labels.type`: renames the work types ("internship" becomes "Tek gün").
// - The search box looks in the title, team, place and tags; Turkish letters fold ("çay" finds "Çay").
// - Motion: the cards glide as the filters change; motion="none" or reduced motion turns it off.
// When to use it: volunteer sign-ups, a club's roles, a school's helper list.
import { JobBoard, type Job } from "march/company"

const ROLES: Job[] = [
  { id: "s1", title: "Marshmallow sorumlusu", team: "Ateş başı", type: "part-time", tags: ["Sabır", "Uzun çubuk"], summary: "Hiçbirinin yanmamasından sen sorumlusun." },
  { id: "s2", title: "Gece masalcısı", team: "Çadırlar", type: "part-time", tags: ["Sesli okuma", "Fener"], summary: "Korkutmayan ama heyecanlı masallar." },
  { id: "s3", title: "Kano kaptanı", team: "Göl", type: "full-time", tags: ["Yüzme", "Can yeleği"], summary: "Sabah turları, göl kenarında güvenlik." },
  { id: "s4", title: "Çay ocağı ustası", team: "Ateş başı", type: "internship", tags: ["Demlik", "Sabahçı"], summary: "Kamp 06:30'da uyanır; çay hazır olmalı." },
  { id: "s5", title: "Yıldız rehberi", team: "Çadırlar", type: "internship", tags: ["Teleskop", "Gece"], summary: "Hangi yıldız hangisi, sen bilirsin." },
]

export function CampVolunteerBoard() {
  let $thanks = ""
  return <div sx={{ flex: "col", gap: 2 }} style={{ maxWidth: "40rem" }}>
    <h3>Yaz Kampı gönüllü arıyor 🏕️</h3>
    {/* labels: the button and the counter in our tone; found(n) is a function of the number of cards shown.
        role="status" on our thank-you line: it is read out when it changes. */}
    <JobBoard jobs={ROLES} onApply={(job: Job) => { $thanks = `Teşekkürler! "${job.title}" için seni arayacağız.` }}
      labels={{
        search: "Görev ara", apply: "Ben varım!", found: (n: number) => `${n} görev boşta`, teams: "Alan", types: "Süre",
        type: { "full-time": "Tüm gün", "part-time": "Yarım gün", internship: "Tek gün" },
        none: "Bu aramaya uyan görev yok", noneHint: "Başka bir kelime dene.", clear: "Süzgeçleri temizle",
      }} />
    <p sx={{ text: "sm", color: "muted" }} role="status">{() => $thanks}</p>
  </div>
}
