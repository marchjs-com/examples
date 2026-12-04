import { TitleCard, TitleDetail, type TitleDetailItem } from "march/video"

// CardToDetail: press the card's "More info" (or the card): the detail dialog grows out of it (a container
// transform on the motion engine) and shrinks back into it when closed. The header plays the muted trailer.
// Use this pattern for the jump from a browse grid to a title's page without leaving the page.
export function CardToDetail() {
  const title: TitleDetailItem = { id: "kuzey", title: "Kuzey Işığı", image: "/media/cover-2.jpg", trailer: "/media/video.webm", rating: "13+", seasons: 2, year: 2026,
    match: 97, tags: ["Gizem", "Dram"], synopsis: "Bir fener kasabasında her gece yanan ışığın kime yol gösterdiğini çözmeye çalışan bir bekçi.",
    cast: [{ name: "Ada Yıldız", role: "Bekçi", image: "/media/cover-1.jpg" }, { name: "Bora Aksoy", role: "Kızı", image: "/media/cover-3.jpg" }] }
  let $open = false
  let card: HTMLElement | null = null
  return <div style={{ width: "16rem", padding: "1rem" }}>
    <div ref={(el: HTMLElement) => { card = el }}><TitleCard title={title} onInfo={() => { $open = true }} onPlay={() => { $open = true }} /></div>
    {/* from: the element the dialog grows from (and shrinks back into) */}
    <TitleDetail open={() => $open} onClose={() => { $open = false }} title={title} from={() => card} />
  </div>
}
