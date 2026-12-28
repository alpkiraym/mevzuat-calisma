# Mevzuat çalışma defteri

Telefon ve tablette çalışan statik bir çalışma sitesi: on haftalık program, aralıklı tekrar kartları, çoktan seçmeli sorular ve kompozisyon defteri.

- `veri.js`: kartlar, sorular ve program. İçerik yalnızca buradan değişir.
- `aksam.js`: akşam sorulan çoktan seçmeli sorular, tarihiyle.
- `metin/`: kanun ve yönetmeliklerin resmî metni, madde madde. Büyük kanunlarda yalnızca çalışma programındaki bölümler var.
- `anlatim/`: maddelerin sade anlatımı. Satır: `madde|anlatım|dikkat`; konu başlığı: `#aralık|ad|giriş`. Bir madde değişirse ikisi de güncellenir.
- `uygulama.js`, `stil.css`, `index.html`: uygulama.
- Kurulum ve derleme yok. GitHub Pages `main` dalının kökünden yayımlar.

İlerleme kaydı depoya yazılmaz, kullananın tarayıcısında durur. Kanunlar 27-28.12.2026'da mevzuat.gov.tr'deki, yönetmelikler Diyanet İşleri Başkanlığı Hukuk Müşavirliği sitesindeki metinden kontrol edildi; resmî metin yerine geçmez. Sade anlatım kanun metni değildir, çelişki olursa resmî metin geçerlidir. Arapça ve dinî bilgiler soruları ders notlarındaki konulardan ve genel bilgiden yeniden yazıldı.
