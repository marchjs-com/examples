// NewsArticle: a real-life Footnote. A news article that cites its sources with sidenotes, as long reads and
// reports do.
//
// What it shows and why: on a wide screen the default mode, "side", sets each note beside its paragraph (Tufte
// style), so the reader sees the source without losing their place; hovering or focusing a number lights up the note
// and the words it belongs to. On a narrow screen the same number opens the note in place. One note uses mode="tip"
// because it holds a link: the number opens a small floating panel where the link can be clicked.
// Numbers count themselves in reading order inside the nearest [data-m-notes].
import { Footnote } from "march/text"

export function NewsArticle() {
  // The article is the numbering scope. --m-fn-width sets the sidenote's width; --m-fn-shift would push the notes out
  // into a margin that your layout leaves for them.
  return <article data-m-notes="" style={{ maxWidth: "46rem", "--m-fn-width": "12rem" }} sx={{ flex: "col", gap: 3, p: 4 }}>
    <h2>Şehirde bisiklet yolları ikiye katlandı</h2>
    {/* wideFrom={700}: from 700 px wide the note sits beside the text; below it, the number opens it in place.
        The default is 900; this article is narrow, so it moves to the side earlier. */}
    <p>
      {"Belediyenin yeni raporuna göre bisiklet yollarının toplam uzunluğu iki yılda "}
      <Footnote wideFrom={700} note="Ulaşım Daire Başkanlığı, Bisiklet Altyapısı Raporu, Ekim 2026.">312 kilometreye</Footnote>
      {" ulaştı."}
    </p>
    <p>
      {"Hafta içi bisikletle işe gidenlerin oranı ise "}
      <Footnote wideFrom={700} note="Akıllı sayaçların 14 noktadaki ortalaması; hafta sonu verileri dahil değil.">yüzde 6'ya</Footnote>
      {" çıktı. Bu, beş yıl önceki oranın üç katı."}
    </p>
    {/* mode="tip": a floating panel (a Popover: Escape and an outside click close it, focus stays on the number).
        The note is nodes here, a sentence with a link, which is why a tip suits it better than a sidenote. */}
    <p>
      {"Yeni hatların haritası belediyenin açık veri portalında yayımlandı."}
      <Footnote mode="tip" note={<span>Tüm veri setleri için <a href="#acik-veri">açık veri sayfasına</a> bakın.</span>} />
    </p>
  </article>
}
