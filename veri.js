// İçerik dosyası. Kanunlar 27-28.12.2026'da mevzuat.gov.tr, yönetmelikler Diyanet Hukuk Müşavirliği sitesindeki metinden kontrol edildi.
// Var olan satırın ders anahtarını ve soru metnini değiştirmeyin: ilerleme kaydı bu ikisine bağlıdır.
// Kart satırı:  madde | soru | cevap
// Soru satırı:  madde | soru | doğru seçenek | yanlış | yanlış | yanlış | gerekçe   (seçenekler ekranda karışık gelir)
const MEVZUAT = "https://www.mevzuat.gov.tr/anasayfa/MevzuatFihristDetayIframe?MevzuatTur=1&MevzuatTertip=5&MevzuatNo=";
const DERSLER = {
  ANY: { ad: "Anayasa", metin: 1, kisa: "Anayasa", no: 2709 },
  D633: { ad: "633 sayılı Diyanet Kanunu", metin: 1, kisa: "633", no: 633 },
  D657: { ad: "657 sayılı Devlet Memurları Kanunu", metin: 1, kisa: "657", no: 657 },
  D4483: { ad: "4483 sayılı Memur Yargılama Kanunu", metin: 1, kisa: "4483", no: 4483 },
  TCK: { ad: "Türk Ceza Kanunu", metin: 1, kisa: "TCK", no: 5237 },
  CMK: { ad: "Ceza Muhakemesi Kanunu", metin: 1, kisa: "CMK", no: 5271 },
  RTY: { ad: "Rehberlik ve Teftiş Yönetmeliği", metin: 1, kisa: "Teftiş Yön." },
  GCY: { ad: "Görev ve Çalışma Yönetmeliği", metin: 1, kisa: "Görev Yön." },
  KKY: { ad: "Kur'an Kursları Yönetmeliği", metin: 1, kisa: "Kur'an Kursları Yön." },
  ATY: { ad: "Atama ve Yer Değiştirme Yönetmeliği", metin: 1, kisa: "Atama Yön." },
  DAY: { ad: "Disiplin Amirleri Yönetmeliği", metin: 1, kisa: "Disiplin Amirleri" },
  HUY: { ad: "Hac ve Umre Yönetmeliği", metin: 1, kisa: "Hac ve Umre Yön." },
  AR: { ad: "Arapça", kisa: "Arapça" },
  DIN: { ad: "Dinî bilgiler", kisa: "Dinî bilgiler" }
};

const KARTLAR = {
ANY: `
2|Cumhuriyetin nitelikleri nelerdir?|Toplumun huzuru, millî dayanışma ve adalet anlayışı içinde; insan haklarına saygılı, Atatürk milliyetçiliğine bağlı, başlangıçtaki temel ilkelere dayanan, demokratik, laik ve sosyal bir hukuk devleti.
4|Hangi maddeler değiştirilemez, değiştirilmesi teklif edilemez?|Devletin şeklinin Cumhuriyet olduğu hükmü (m.1), Cumhuriyetin nitelikleri (m.2) ve m.3 hükümleri.
13|Temel haklar hangi ölçütlerle sınırlanır?|Öze dokunulmaz. Yalnızca ilgili maddedeki sebeple ve ancak kanunla sınırlanır. Sınırlama; Anayasanın sözüne ve ruhuna, demokratik toplum düzeninin ve laik Cumhuriyetin gereklerine, ölçülülük ilkesine aykırı olamaz.
15|Savaş ve olağanüstü hâlde bile dokunulamayan haklar hangileridir?|Yaşama hakkı ile maddi ve manevi varlığın bütünlüğü (savaş hukukuna uygun ölümler dışında), din, vicdan ve düşünceyi açıklamaya zorlanmama, suç ve cezanın geçmişe yürümemesi, masumiyet karinesi.
20|Gecikmesinde sakınca olan hâlde yetkili merciin arama ve elkoyma emri hangi sürelere bağlıdır?|24 saat içinde görevli hâkimin onayına sunulur. Hâkim, elkoymadan itibaren 48 saat içinde kararını açıklar; yoksa elkoyma kendiliğinden kalkar.
24|Din kültürü ve ahlak öğretimi ile bunun dışındaki din eğitimi neye bağlıdır?|Din kültürü ve ahlak dersi ilk ve ortaöğretimde zorunludur. Diğer din eğitimi kişinin kendi isteğine, küçüklerde kanuni temsilcinin talebine bağlıdır.
38|Ceza hukukunun Anayasadaki ana güvencelerini sayın.|Suç ve cezada kanunilik, masumiyet karinesi, kendini ve yakınlarını suçlamaya zorlanmama, hukuka aykırı bulgunun delil sayılmaması, ceza sorumluluğunun şahsiliği, ölüm ve genel müsadere cezası yasağı.
40|Devlet, işlemlerinde ilgililere neyi belirtmek zorundadır?|Hangi kanun yollarına ve mercilere, hangi sürede başvurabileceklerini.
68|Kimler siyasi partiye üye olamaz?|Hâkim ve savcılar, Sayıştay dâhil yüksek yargı mensupları, memur statüsündeki görevliler, işçi niteliği taşımayan diğer kamu görevlileri, Silahlı Kuvvetler mensupları ve yükseköğretim öncesi öğrenciler.
74|Kamu Başdenetçisini kim, kaç yıl için seçer?|TBMM, gizli oyla dört yıl için seçer.
75|TBMM kaç milletvekilinden oluşur?|600.
77|TBMM ve Cumhurbaşkanlığı seçimleri ne sıklıkla yapılır?|Beş yılda bir, aynı günde.
87|Genel ve özel af için hangi çoğunluk aranır?|TBMM üye tamsayısının beşte üçü.
89|Cumhurbaşkanı kanunu ne kadar sürede yayımlar? Geri gönderilen kanun nasıl aynen kabul edilir?|15 gün içinde yayımlar veya geri gönderir. Meclis üye tamsayısının salt çoğunluğuyla aynen kabul ederse yayımlanır. Bütçe kanunları geri gönderilemez.
98|TBMM'nin bilgi edinme ve denetim yolları nelerdir?|Meclis araştırması, genel görüşme, Meclis soruşturması ve yazılı soru. Gensoru 2017'de kaldırıldı. Yazılı soru en geç 15 günde cevaplanır.
101|Cumhurbaşkanı seçilme şartları ve görev süresi nedir?|40 yaşını doldurmuş, yükseköğrenim yapmış, milletvekili seçilme yeterliliğine sahip Türk vatandaşı olmak. Görev süresi beş yıldır, en fazla iki defa seçilebilir.
105|Cumhurbaşkanı hakkında soruşturma süreci hangi çoğunluklarla işler?|Önerge: üye tamsayısının salt çoğunluğu. Soruşturma açılması: beşte üç, gizli oy. Yüce Divana sevk: üçte iki, gizli oy.
119|Olağanüstü hâl kim tarafından, en çok ne kadar süreyle ilan edilir?|Cumhurbaşkanı, altı ayı geçmemek üzere ilan eder. Karar aynı gün Resmî Gazetede yayımlanır ve TBMM onayına sunulur.
125|Yargı, idari işlemi hangi yönden denetleyemez?|Yerindelik yönünden. Denetim hukuka uygunlukla sınırlıdır.
128|Kamu hizmetinin asli ve sürekli görevlerini kim görür?|Memurlar ve diğer kamu görevlileri. Nitelik, atama, hak ve yükümlülükleri kanunla düzenlenir; mali ve sosyal haklarda toplu sözleşme hükümleri saklıdır.
129|Memurlarla ilgili üç anayasal güvenceyi söyleyin.|Savunma alınmadan disiplin cezası verilemez. Disiplin kararları yargı denetimi dışında bırakılamaz. Yetki kullanırken işlenen kusurdan doğan tazminat davası ancak idareye açılır, idare rücu eder.
136|Anayasa Diyanet İşleri Başkanlığını nasıl tanımlar?|Genel idare içinde yer alır. Laiklik ilkesi doğrultusunda, bütün siyasi görüş ve düşünüşlerin dışında kalarak, milletçe dayanışma ve bütünleşmeyi amaç edinerek özel kanunundaki görevleri yapar.
137|Kanunsuz emirde memur ne yapar?|Aykırılığı emri verene bildirir ve yerine getirmez. Üst ısrar edip yazıyla yenilerse yerine getirir, sorumlu olmaz. Konusu suç olan emir hiçbir şekilde yerine getirilmez.
146|Anayasa Mahkemesi kaç üyeden kurulur?|15.
148|Anayasa Mahkemesi Anayasa değişikliklerini nasıl denetler?|Yalnızca şekil bakımından: teklif ve oylama çoğunluğu ile ivedilikle görüşülmeme şartı.
153|Anayasa Mahkemesinin iptal kararları ne zaman yürürlüğe girer, geçmişe yürür mü?|Resmî Gazetede yayımlandığı tarihte hüküm yürürlükten kalkar. Mahkeme bu tarihi en çok bir yıl erteleyebilir. İptal kararları geriye yürümez.
159|Hâkimler ve Savcılar Kurulu nasıl oluşur?|13 üye, iki daire. Başkanı Adalet Bakanıdır.
175|Anayasa değişikliği hangi çoğunluklarla teklif ve kabul edilir?|Teklif: üye tamsayısının en az üçte biri, yazıyla. Kabul: beşte üç, gizli oyla. Teklif Genel Kurulda iki defa görüşülür.`,
D633: `
1|Diyanet İşleri Başkanlığı hangi işler için kurulmuştur, nereye bağlıdır?|İslam dininin inançları, ibadet ve ahlak esaslarıyla ilgili işleri yürütmek, toplumu din konusunda aydınlatmak ve ibadet yerlerini yönetmek. Cumhurbaşkanlığına bağlıdır.
2|Başkanlık hangi teşkilatlardan oluşur?|Merkez, taşra ve yurt dışı teşkilatı.
4|En fazla kaç Başkan yardımcısı atanır? Vekâlet nasıl işler?|En fazla beş. Başkanın gösterdiği yardımcı vekâlet eder; göstermemişse Din İşleri Yüksek Kurulu Başkanı.
5|Din İşleri Yüksek Kurulu üyeleri nasıl belirlenir?|16 üye: Aday Tespit Kurulunun belirlediği 24 adaydan 12 kişi, ilahiyat fakültesi öğretim üyelerinden 4 kişi.
5|Din İşleri Yüksek Kurulunda görev süresi, toplantı ve karar yeter sayısı nedir?|Görev süresi beş yıl. Üye tamsayısının salt çoğunluğuyla toplanır ve salt çoğunluğuyla karar alır.
5|Sakıncalı bulunan meal için süreç nasıl işler?|Kurul tespit eder, Başkanlık yargı merciine başvurur. Basım ve yayımın durdurulmasına, dağıtılanların toplatılıp imhasına karar verilir. İtiraz süresi iki haftadır, itiraz üzerine verilen karar kesindir. (7549 sayılı Kanun, 29.05.2025)
6|Mushafları İnceleme ve Kıraat Kurulu kaç kişidir, görev süresi nedir?|Bir başkan ve on iki üye. Süre beş yıldır, yeniden atanabilirler.
6|Mushafları İnceleme ve Kıraat Kurulu üyeliğinin şartları nelerdir?|Başkanlıkta en az üç yıl görev, dinî yükseköğrenim, hafızlık ve aşere-takrib-tayyibede yetkinlik ya da tefsirde doktora.
6|Basımcılar bastıkları mushaf ve cüzlerden Başkanlığa kaç adet gönderir?|İmzalı ikişer adet.
7|Rehberlik ve Teftiş Başkanlığının teftiş görevi kanunda nasıl tanımlanır?|Müfettiş sıfat ve niteliklerini taşıyan bir başkanın yönetiminde, Başkanlığın bütün işlerini Başkan adına müfettiş ve müfettiş yardımcıları eliyle, eğitici ve rehberlik edici bir anlayışla teftiş etmek; hizmeti ve personeli denetlemek, inceleme ve soruşturma yapmak.
7|Rehberlik ve Teftiş Başkanlığının diğer iki görev grubu nedir?|Müfettiş raporlarını değerlendirip istatistik ve önerilerle sunmak. Denetim yöntem, teknik, standart ve ilkelerini geliştirmek, denetim rehberleri hazırlamak.
7|Merkezde en fazla kaç Başkanlık müşaviri ve Başkanlık müftüsü atanabilir?|Kırk müşavir, kırk Başkanlık müftüsü.
7/A|Diyanet Akademisi hangi merkezlerden oluşur, kime bağlıdır?|Dinî yüksek ihtisas merkezleri, dinî ihtisas merkezleri ve eğitim merkezleri. Doğrudan Başkana bağlıdır.
8|Taşra teşkilatı nelerden oluşur?|İl ve ilçe müftülükleri ile doğrudan Başkanlığa bağlı Kur'an eğitim merkezleri, dinî yüksek ihtisas merkezleri, dinî ihtisas merkezleri ve eğitim merkezleri.
8|İl ve ilçe müftüleri nereye bağlıdır?|İl müftüsü Başkanlığa, ilçe müftüsü il müftülüğüne bağlıdır.
9|En az lisans düzeyinde dinî yükseköğrenim hangi görevlerde şarttır?|Başkan, başkan yardımcısı, Diyanet Akademisi Başkanı, genel müdür, Rehberlik ve Teftiş Başkanı, il ve ilçe müftüsü, Başkanlık vaizi ve vaiz. Yönetim Hizmetleri Genel Müdürü için dört yıllık yükseköğrenim yeterlidir.
10|KPSS (B) puanıyla ilk defa açıktan atamada sözlüye kaç kat aday çağrılır?|Her unvan için boş kadro sayısının üç katına kadar.
13|Sözleşmeye uymayan hac ve umre acentasına kim yaptırım uygular?|Bakanlıklararası Hac ve Umre Kurulu. Uyarma, kınama, kontenjan kısıtlaması, süresiz veya 1-3 yıl organizasyondan men.
13|Hac ve Umre Komisyonu kimlerden oluşur?|Başkan veya görevlendireceği başkan yardımcısının başkanlığında Hac ve Umre Hizmetleri Genel Müdürü, üç genel müdür ve bir hukuk müşaviri.
13|Hac ve Umre Hesabını kimler denetler?|Her yıl hac mevsimi sonunda Başkanlık, Sayıştay ve gerektiğinde Cumhurbaşkanlığınca görevlendirilen denetim elemanları.
35|Cami ve mescitler nasıl ibadete açılır ve yönetilir?|Başkanlığın izniyle açılır, Başkanlıkça yönetilir. Gerçek ve tüzel kişilerin yaptığı camilerin yönetimi üç ay içinde Başkanlığa devredilir.`,
D657: `
10|Amirin maiyetine karşı yasakları nelerdir?|Kanunlara ve Cumhurbaşkanlığı kararnamelerine aykırı emir veremez, özel menfaat sağlayacak talepte bulunamaz, hediyesini kabul edemez, borç alamaz.
12|Memurun verdiği zarar hangi bedelle ödenir, küçük zararda usul nedir?|Rayiç bedelle. En alt derecenin birinci kademesindeki memurun brüt aylığının yarısını geçmeyen zarar, memur kabul ederse disiplin amiri veya disiplin kurulu kararıyla ödenir.
13|Kamu görevi nedeniyle zarar gören kişi kime dava açar?|Personele değil, ilgili kuruma. Kurumun sorumlu personele rücu hakkı saklıdır.
15|Basına bilgi veya demeci kim verebilir?|Bakanın yetkili kılacağı görevli; illerde valiler veya valinin yetkili kılacağı görevli.
28|Eşin veya çocuğun yasak kapsamındaki kazanç faaliyeti ne kadar sürede bildirilir?|15 gün içinde kuruma. Bildirmemenin cezası kınamadır (m.125/B-b).
94|Hangi durumda memur çekilmiş sayılır?|İzinsiz veya kabul edilen mazereti olmaksızın görevi kesintisiz 10 gün terk ederse, yazılı başvuru aranmaz.
102|Yıllık izin süreleri nedir?|1 yıldan 10 yıla kadar (10 yıl dâhil) 20 gün, 10 yıldan fazla 30 gün. Zorunlu hâllerde gidiş ve dönüş için en çok ikişer gün eklenir.
104|Analık izni toplam kaç haftadır?|Doğumdan önce 8, doğumdan sonra 16, toplam 24 hafta. Çoğul gebelikte doğum öncesine 2 hafta eklenir.
104|Babalık, evlilik ve ölüm izinleri kaç gündür?|Babalık 10 gün. Memurun veya çocuğunun evlenmesi ile eş, çocuk, kendisinin veya eşinin ana, baba ve kardeşinin ölümünde 7 gün.
105|Hastalık izni üst sınırları nedir?|Kanser, verem, akıl hastalığı gibi uzun süreli tedavide 18 ay, diğer hastalıklarda 12 ay. Aynı süreler kadar uzatılabilir.
125|Beş disiplin cezasını hafiften ağıra sayın.|Uyarma, kınama, aylıktan kesme, kademe ilerlemesinin durdurulması, Devlet memurluğundan çıkarma.
125|Aylıktan kesme ve kademe durdurmanın ölçüsü nedir?|Aylıktan kesme: brüt aylığın 1/30 ile 1/8'i arası. Kademe ilerlemesinin durdurulması: 1-3 yıl.
125|Özürsüz devamsızlıkta gün sayısına göre cezalar nedir?|1-2 gün: aylıktan kesme. Kesintisiz 3-9 gün: kademe ilerlemesinin durdurulması. Bir yılda toplam 20 gün: memurluktan çıkarma.
125|Aynı fiil “kayıtsızlık”, “kusur” ve “kasıt” ile işlenirse ceza nasıl değişir?|Emir ve görevlerde kayıtsızlık: uyarma. Kusurlu davranma: kınama. Kasıtlı olarak tam ve zamanında yapmama: aylıktan kesme. Verilen görev ve emirleri kasten yapmama: kademe ilerlemesinin durdurulması.
125|Amire karşı saygısızlık, hakaret ve fiilî tecavüzün cezaları nelerdir?|Hâl ve hareketle saygısızlık: kınama. Sözle saygısızlık: aylıktan kesme. Hakaret veya tehdit: kademe durdurma. Fiilî tecavüz: memurluktan çıkarma.
125|Gerçeğe aykırı rapor ve belge düzenlemenin disiplin cezası nedir?|Kademe ilerlemesinin durdurulması. Fiil ayrıca suç oluşturabilir.
125|Siyasi partiye girmek ile parti yararına fiilen çalışmanın cezaları farklı mıdır?|Evet. Partiye girmek memurluktan çıkarma, parti yararına veya zararına fiilen faaliyet kademe ilerlemesinin durdurulmasıdır.
125|Tekerrür ve iyi hâl cezayı nasıl etkiler?|Özlük dosyasından silinme süresi içinde aynı fiil tekrarlanırsa bir derece ağır ceza uygulanır. Aynı derecede cezayı gerektiren ayrı fiillerin üçüncüsünde de bir derece ağır ceza verilir. Çalışması olumlu olup ödül veya başarı belgesi alana bir derece hafifi uygulanabilir.
126|Disiplin cezalarını kimler verir?|Uyarma, kınama, aylıktan kesme: disiplin amiri. Kademe durdurma: disiplin kurulu kararından sonra atamaya yetkili amir (il disiplin kurulu kararında vali). Çıkarma: yüksek disiplin kurulu.
126|Kurul teklif edilen cezayı değiştirebilir mi?|Hayır, kabul veya reddeder. Ret hâlinde atamaya yetkili amir 15 gün içinde başka ceza verebilir.
127|Soruşturmaya başlama süreleri nedir?|Öğrenmeden itibaren: uyarma, kınama, aylıktan kesme ve kademe durdurmada bir ay; çıkarmada altı ay.
127|Ceza verme yetkisinin üst sınırı ve iptal sonrası süre nedir?|Fiilin işlenmesinden itibaren iki yıl. Yargı cezayı iptal ederse kalan sürede; süre dolmuş veya altı aydan az kalmışsa en geç altı ayda yeniden ceza verilebilir. (7573 sayılı Kanun, 23.01.2026)
128|Karar süreleri nedir?|Disiplin amiri: soruşturma bitince 15 gün. Kademe durdurma dosyası 15 günde kurula gider, kurul 30 günde karar verir. Çıkarma: yüksek disiplin kurulu en çok altı ayda.
130|Savunma için en az ne kadar süre verilir?|7 günden az olamaz. Süresinde savunma yapmayan hakkından vazgeçmiş sayılır.
131|Ceza davası disiplin soruşturmasını bekletir mi?|Hayır. Mahkûm olup olmamak da ayrıca disiplin cezası uygulanmasına engel değildir.
132|Aylıktan kesme ve kademe durdurma cezası alan kaç yıl üst yönetici kadrolarına atanamaz?|Aylıktan kesmede 5 yıl, kademe durdurmada 10 yıl.
133|Cezaların özlük dosyasından silinmesi ne zaman istenir?|Uyarma ve kınamada 5 yıl, diğerlerinde 10 yıl sonra. Memurluktan çıkarma silinmez.
135|Disiplin cezalarına itiraz nereye, ne kadar sürede yapılır, ne zaman sonuçlanır?|Uyarma, kınama ve aylıktan kesmede disiplin kuruluna; kademe durdurmada yüksek disiplin kuruluna. Süre tebliğden itibaren 7 gün, karar 30 gün.
138|Görevden uzaklaştırmaya kimler yetkilidir?|Atamaya yetkili amirler, bakanlık ve genel müdürlük müfettişleri, illerde vali, ilçelerde kaymakam (ilçe idare şube başkanları için valinin muvafakati gerekir).
139|Görevden uzaklaştırmadan sonra soruşturma ne kadar sürede başlar?|10 iş günü içinde.
141|Görevden uzaklaştırılan memura ne ödenir?|Aylığının üçte ikisi. Sosyal hak ve yardımlardan yararlanmaya devam eder.
142|Müfettişin koyduğu uzaklaştırma tedbirini kim kaldırır?|Atamaya yetkili amir.
145|Görevden uzaklaştırma ne kadar sürer?|Disiplin kovuşturmasında en çok 3 ay. Ceza kovuşturmasında yetkili amir durumu iki ayda bir inceler.`,
D4483: `
1|4483 sayılı Kanunun amacı nedir?|Memurların görevleri sebebiyle işledikleri suçlardan yargılanabilmesi için izin vermeye yetkili mercileri belirtmek ve usulü düzenlemek.
2|Hangi hâllerde 4483'teki izin sistemi uygulanmaz?|Ağır cezayı gerektiren suçüstü hâlinde genel hükümler uygulanır. Özel soruşturma usulüne tabi olanlar ve suçun niteliği yönünden kanunlarda gösterilen usuller saklıdır.
3|İlçede, ilde ve bölge düzeyinde görevli memur için izni kim verir?|İlçede kaymakam. İlde ve merkez ilçede vali. Bölge kuruluşlarında görev yapılan ilin valisi.
3|Cumhurbaşkanlığına bağlı kuruluşun merkezindeki memur için izni kim verir?|O kuruluşun en üst idari amiri.
3|Yetkili merci belirlenirken hangi görev esas alınır? Ast ile üst birlikte işlerse?|Suç tarihindeki görev esas alınır. İzin üst memurun bağlı olduğu merciden istenir.
4|Savcı, memur suçunu öğrendiğinde izin öncesinde ne yapabilir?|Yalnızca ivedi ve kaybolma ihtimali olan delilleri tespit eder. Memurun ifadesine başvurmadan evrakı gönderip izin ister.
4|İhbar ve şikâyette aranan şartlar nelerdir?|Soyut ve genel olmamalı, kişi veya olay belirtilmeli, ciddi bulgu ve belgeye dayanmalı; doğru ad, soyad, imza ile iş veya ikametgâh adresi bulunmalı.
4|İsimsiz ihbar hangi hâlde işleme konur?|İddialar, sıhhati şüpheye yer vermeyecek belgelerle ortaya konmuşsa.
5|Ön incelemeyi kimler yapabilir?|İzin mercii bizzat; bir veya birkaç denetim elemanı ya da ilgilinin üstü konumundaki memurlar eliyle. Yargı mensupları ve askerler başka mercilerin ön incelemesinde görevlendirilemez.
6|Ön incelemecinin yetkisi nedir?|Bakanlık müfettişleri ile kendisini görevlendiren merciin bütün yetkileri. Hüküm bulunmayan hususlarda ceza muhakemesi kanununa göre işlem yapar, memurun ifadesini alır, görüşlü rapor düzenler.
7|İzin kararı ne kadar sürede verilir?|Öğrenmeden itibaren ön inceleme dâhil 30 gün. Zorunlu hâlde bir defa en çok 15 gün uzatılır.
8|Soruşturma sırasında yeni bir fiil çıkarsa yeniden izin gerekir mi?|Tamamen ayrı veya farklı bir suç ise gerekir. Suçun hukuki niteliğinin değişmesi yeni izin gerektirmez.
9|İzin kararına kim, ne kadar sürede itiraz eder?|İzin verilmesine memur; verilmemesine savcılık veya şikâyetçi; işleme koymama kararına şikâyetçi. Süre tebliğden itibaren 10 gün.
9|İtiraza hangi merci bakar, ne kadar sürede karar verir?|Kural olarak bölge idare mahkemesi; m.3/e, f, g ve h'dekiler için Danıştay İkinci Dairesi. En geç üç ay, karar kesindir.
12|Kaymakam ve vali için hazırlık soruşturmasını kim yapar?|Kaymakam: il Cumhuriyet başsavcısı veya vekili. Vali: Yargıtay Cumhuriyet Başsavcısı veya vekili.
15|Uydurma isnatta bulunan hakkında ne yapılır?|Mağdur etmek amacıyla uydurma suç isnadı anlaşılırsa savcılık re'sen soruşturmaya geçer. Memurun dava ve tazminat hakları saklıdır.`,
TCK: `
2|Suçta ve cezada kanunilik ilkesinin üç sonucu nedir?|Kanunun açıkça suç saymadığı fiile ceza verilmez. İdarenin düzenleyici işlemiyle suç ve ceza konulamaz. Kıyas yapılamaz.
6|Ceza kanununda kamu görevlisi kimdir?|Kamusal faaliyetin yürütülmesine atama, seçilme veya herhangi bir yolla sürekli, süreli veya geçici olarak katılan kişi.
7|Suçtan sonra kanun değişirse hangisi uygulanır?|Failin lehine olan.
21|Doğrudan kast ile olası kast farkı nedir?|Kast: unsurların bilerek ve istenerek gerçekleştirilmesi. Olası kast: gerçekleşebileceğini öngörmesine rağmen fiili işlemek.
22|Taksir ile bilinçli taksir farkı nedir?|Taksirde netice öngörülmez. Bilinçli taksirde netice öngörülür ama istenmez; ceza üçte birden yarısına kadar artırılır.
24|Konusu suç olan emri yerine getirende sorumluluk kimdedir?|Hem yerine getiren hem emri veren sorumludur.
31|Ceza sorumluluğunda yaş sınırları nedir?|12 yaşını doldurmamış: sorumluluk yok. 12-15: algılama ve yönlendirme yeteneğine bağlı. 15-18: indirimli ceza.
35|Teşebbüs ne zaman söz konusu olur?|Kişi kastettiği suça elverişli hareketlerle doğrudan başlar, elinde olmayan nedenlerle tamamlayamaz.
51|Hapis cezasının ertelenmesinin sınırı nedir?|İki yıl veya daha az hapis. 18 yaşını doldurmamış veya 65 yaşını bitirmiş olanlarda üç yıl. Denetim süresi 1-3 yıldır.
53|Kasten işlenen suçtan hapis cezasının kanuni sonucu nedir?|Kamu görevi üstlenme, velayet ve vesayet, tüzel kişi yöneticiliği, izne tabi meslek icrası gibi haklardan infaz tamamlanıncaya kadar yoksunluk.
204|Resmî belgede sahtecilikte ceza ne kadardır, kamu görevlisinde nasıl değişir?|Genel hâl: 2-5 yıl. Görevi gereği düzenlemeye yetkili olduğu belgede kamu görevlisi: 3-8 yıl.
247|Zimmetin unsurları ve cezası nedir?|Kamu görevlisi, görevi nedeniyle zilyetliği devredilen veya korumakla yükümlü olduğu malı kendisinin veya başkasının zimmetine geçirir: 5-12 yıl. Hileli davranışla işlenirse yarı oranında artar.
248|Zimmette etkin pişmanlık indirimleri nedir?|Soruşturmadan önce: üçte iki. Kovuşturmadan önce gönüllü iade: yarı. Hükümden önce: üçte bir.
250|İrtikâbın üç türü ve cezaları nedir?|İcbar suretiyle: 5-10 yıl. İkna suretiyle: 3-5 yıl. Hatadan yararlanma: 1-3 yıl.
251|Denetimle yükümlü görevli zimmet veya irtikâba göz yumarsa ne olur?|Kasten göz yumarsa müşterek fail olur. Denetim görevini ihmal ederek imkân sağlarsa 3 ay-3 yıl hapis.
252|Rüşvetin cezası ve tamamlanma anı nedir?|Veren ve alan için 4-12 yıl. Anlaşmaya varılmasıyla tamamlanmış gibi ceza verilir. Teklif veya talep kabul edilmezse ceza yarı oranında indirilir.
252|Zimmet, irtikâp ve rüşveti tek cümleyle ayırın.|Zimmette görevli elindeki malı alır. İrtikâpta kişiyi zorlayarak veya kandırarak yarar sağlar, karşı taraf mağdurdur. Rüşvette iki taraf anlaşır, ikisi de faildir.
254|Rüşvette etkin pişmanlık ne zaman cezayı kaldırır?|Durum resmî makamlarca öğrenilmeden önce yetkili makamlara haber verilir, alan kişi rüşvet konusu şeyi aynen teslim ederse.
255|Nüfuz ticareti nedir?|Kamu görevlisi üzerinde nüfuzu olduğunu söyleyip haksız bir işi gördürmek için menfaat sağlamak: 2-5 yıl hapis ve adli para cezası.
257|Görevi kötüye kullanmanın iki biçimi ve cezaları nedir?|Göreve aykırı hareket: 6 ay-2 yıl. İhmal veya gecikme: 3 ay-1 yıl. İkisinde de mağduriyet, kamu zararı veya haksız menfaat aranır; fiil ayrıca suç olarak tanımlanmamış olmalıdır.
258|Göreve ilişkin sırrı açıklamanın cezası nedir?|1-4 yıl. Kamu görevlisi sıfatı sona erdikten sonra da aynı ceza verilir.
260|Toplu görev terkinde ceza için kişi sayısı şartı nedir?|Kamu görevlisi sayısı üçten fazla olmalıdır. Ceza 3 ay-1 yıl.
267|İftira ile suç uydurma arasındaki fark nedir?|İftirada (m.267) belirli bir kişiye işlemediği bilinen fiil isnat edilir: 1-4 yıl. Suç uydurmada (m.271) işlenmemiş suç ihbar edilir veya delil uydurulur, belirli kişi hedef alınmaz: üç yıla kadar.
279|Kamu görevlisinin suçu bildirmemesi nedir?|Re'sen kovuşturulan bir suçu göreviyle bağlantılı öğrenip bildirmemek veya geciktirmek: 6 ay-2 yıl.
281|Suç delillerini yok etmenin cezası nedir?|6 ay-5 yıl. Kamu görevlisi göreviyle bağlantılı işlerse yarı oranında artar. Kişi kendi suçunun delili için cezalandırılmaz.`,
CMK: `
2|Şüpheli ile sanık farkı nedir?|Şüpheli: soruşturma evresinde suç şüphesi altındaki kişi. Sanık: kovuşturmanın başlamasından hükmün kesinleşmesine kadar.
2|İfade alma ile sorgu farkı nedir?|İfadeyi kolluk veya Cumhuriyet savcısı alır. Sorguyu hâkim veya mahkeme yapar.
2|Müdafi ile vekil farkı nedir?|Müdafi şüpheli veya sanığın avukatıdır. Vekil katılanı, suçtan zarar göreni veya malen sorumluyu temsil eder.
45|Akrabalık nedeniyle kimler tanıklıktan çekinebilir?|Nişanlı; evlilik bağı kalmasa bile eş; kan veya kayın üstsoy ve altsoy; üçüncü derece dâhil kan, ikinci derece dâhil kayın hısımları; evlatlık bağı olanlar.
50|Kimler yeminsiz dinlenir?|15 yaşını doldurmamış olanlar, yeminin önemini kavrayamayanlar, suça iştirak veya kayırma gibi nedenlerle şüpheli, sanık veya hükümlü olanlar.
63|Hangi konuda bilirkişiye başvurulamaz?|Genel bilgi veya tecrübeyle ya da hâkimlik mesleğinin gerektirdiği hukuki bilgiyle çözülebilecek konularda.
66|Bilirkişinin rapor süresi nedir?|En çok üç ay. Özel sebeple gerekçeli kararla en çok üç ay daha uzatılır.
91|Gözaltı süresi ne kadardır?|Yakalama anından itibaren 24 saat; en yakın hâkime gönderme için zorunlu süre hariç, o da 12 saati geçemez. Toplu suçlarda her defasında bir günü geçmemek üzere üç gün uzatılabilir.
100|Tutuklamanın şartları nelerdir?|Kuvvetli suç şüphesini gösteren somut deliller ve bir tutuklama nedeni. Tedbir ölçülü olmalıdır.
101|Tutuklamaya kim karar verir?|Soruşturmada savcının istemiyle sulh ceza hâkimi. Kovuşturmada savcının istemiyle veya re'sen mahkeme.
119|Konutta arama için kimin kararı gerekir?|Hâkim kararı; gecikmesinde sakınca varsa Cumhuriyet savcısının yazılı emri. Kolluk amirinin emri konut, işyeri ve kapalı alanda yetmez.
147|İfade ve sorguda hatırlatılacak temel haklar nelerdir?|Yüklenen suç anlatılır. Müdafi seçme, yakınına haber verme, susma ve lehe delil toplanmasını isteme hakları bildirilir. Kimlik sorularına doğru cevap verme yükümlülüğü vardır.
148|Yasak usulle alınan ifade rıza varsa delil olur mu?|Hayır. Müdafi olmadan kollukta alınan ifade de hâkim veya mahkemede doğrulanmadıkça hükme esas alınmaz.
158|Kamu görevine ilişkin suç kuruma ihbar edilirse kurum ne yapar?|Gecikmeksizin ilgili Cumhuriyet başsavcılığına gönderir.
160|Savcı suç izlenimi edinince ne yapar?|Hemen işin gerçeğini araştırır. Şüphelinin hem lehine hem aleyhine olan delilleri toplar.
170|İddianame hangi şüphe derecesinde düzenlenir?|Yeterli şüphe. Tutuklamada ise kuvvetli şüphe aranır, aramada makul şüphe.
171|Kamu davasının açılmasının ertelenmesi hangi suçlarda ve ne kadar süreyle olur?|Üst sınırı üç yıl veya daha az hapis olan suçlarda, beş yıl. Uzlaştırma ve önödeme kapsamındaki suçlar hariçtir.
173|Kovuşturmaya yer olmadığı kararına itiraz süresi ve mercii nedir?|Tebliğden itibaren iki hafta, sulh ceza hâkimliği.
174|İddianamenin iadesi süresi ve sınırı nedir?|15 gün. Süre sonunda iade edilmeyen iddianame kabul edilmiş sayılır. Suçun hukuki nitelendirilmesi sebebiyle iade edilemez.
223|Hüküm sayılan kararlar nelerdir?|Beraat, ceza verilmesine yer olmadığı, mahkûmiyet, güvenlik tedbiri, davanın reddi ve düşmesi.
231|Hükmün açıklanmasının geri bırakılması (HAGB) şartları nelerdir?|İki yıl veya daha az hapis ya da adli para cezası; daha önce kasıtlı suçtan mahkûm olmamak; yeniden suç işlemeyeceği kanaati; zararın giderilmesi.
231|HAGB'de denetim süresi ve kanun yolu nedir?|Denetim süresi beş yıl. Karara karşı istinafa başvurulabilir. (Madde 16.07.2026'da 7589 sayılı Kanunla yeniden düzenlendi.)
231|HAGB hangi suçlarda uygulanmaz?|İşkence ve eziyet ile kamu görevlisinin görevi sebebiyle işlediği ve Anayasa m.17 kapsamında kötü muamele sayılabilecek suçlarda.`,
RTY: `
m.5|Müfettiş kimin adına çalışır, kimlerden talimat alır?|Başkan adına çalışır. Yalnızca Başkan ile Rehberlik ve Teftiş Başkanından talimat alır.
m.14|Müfettişin uyacağı başlıca yasakları sayın.|İcraya karışamaz, belgeye tarih ve imza dışında ekleme veya düzeltme yapamaz, menfaat ilişkisine giremez, sırları açıklayamaz, 3. derece kan ve 2. derece kayın hısmının işine bakamaz.
m.15|Müfettiş hangi hâllerde görevden uzaklaştırabilir?|Görevi başında kalması sakıncalıysa; para, belge ve kayıtları göstermekten veya soruları cevaplamaktan kaçınıyorsa; 3628 m.17'ye giren eylemi varsa; evrakta sahtecilik veya kayıtta tahrifat yapmışsa.
m.16|Uzaklaştırma işlemi kimlere bildirilir?|Uzaklaştırılan personele, ilgili birim amirine ve Rehberlik ve Teftiş Başkanlığına; gerekçesiyle, yazıyla ve hemen.
m.24|Giriş sınavının yazılı konuları nelerdir?|Anayasa, 633 ve Başkanlık mevzuatı, 657, 4483, TCK, CMK, Türkçe kompozisyon, Arapça.
m.24|Giriş sınavının sözlü konuları nelerdir?|Kur'an tilaveti ve anlamı, tefsir, hadis, akaid, fıkıh, siyer, Türk-İslam tarihi, genel kültür ve yazılı sınav konuları.
m.26|Müfettiş yardımcılığının üç dönemi nedir?|3 ay eğitim, 20 ay iki ayrı müfettişin refakati, 13 ay müstakil teftiş. Ayrıca tez hazırlanır. Toplam üç yıl.
m.43|Genel teftiş ne sıklıkla yapılır?|Merkez, taşra, yurt dışı ve KKTC üç yılda bir; hac her yıl; umre her dönem.
m.45|Müfettişin düzenlediği altı rapor hangileridir?|Cevaplı rapor, inceleme, genel teftiş, performans değerlendirme, soruşturma ve ön inceleme raporu.
m.53|Teftiş edilenlerin başlıca yükümlülükleri nelerdir?|Gizli de olsa belgeleri ilk talepte göstermek, istenen suret veya aslı vermek, çalışma yeri sağlamak, soruları geciktirmeden cevaplamak.`,
GCY: `
m.3|“Din görevlileri” kimleri kapsar?|Vaizlik basamakları, murakıp, Kur'an kursu öğreticiliği basamakları ve cami görevlileri.
m.5|Yetki devrinin şartları nelerdir?|Yazılı olması, sınırlarının açıkça belirtilmesi ve ilgililere duyurulması. Devredenin sorumluluğu devam eder.
m.19|Doğrudan Başkana bağlı çalışan birimleri sayın.|Rehberlik ve Teftiş, İç Denetim, Hukuk Müşavirliği, Özel Kalem, Basın ve Halkla İlişkiler Müşavirliği ile Başkanlık müşavirleri.
m.26|Başkanlık müftüsü ile Başkanlık vaizi hangi birime bağlıdır?|Müftü İnsan Kaynakları, vaiz Din Hizmetleri Genel Müdürlüğüne.
m.29|Taşra teşkilatı hangi birimlerden oluşur?|İl ve ilçe müftülükleri, dinî yüksek ihtisas, dinî ihtisas, eğitim ve Kur'an eğitim merkezleri. Merkezler doğrudan Başkanlığa bağlıdır.
m.32|Vaizin haftalık asgari görevi nedir?|Beş vaaz (erkek vaizde biri cuma, en az biri takrir veya sohbet) ve kurumlarda en az beş irşat faaliyeti. Beş gün görev, iki gün izin.
m.47|Cami görevlisi haftalık iznini ne zaman kullanamaz?|Cuma günü, dinî bayramların birinci günü, diğer dinî gün ve gecelerde. Haftada bir gün izinlidir.
m.48|Vaaz etmek için kim bilgi verir, kim izin alır?|Merkezde uzman dengi ve üstü dinî öğrenimli personel müftülüğe bilgi verir. Görev yeri dışındaki vaiz, emekli, öğretim elemanı ve fahri vaiz izin alır.`,
KKY: `
m.6|Kursların açılış usulü nedir?|A, B, C grubu: il müftülüğü teklifi, Başkanlık onayı. D grubu: Başkanlık izni, müftülük teklifi, mülki amir onayı, birer yıl.
m.13|En az öğrenci sayılarını söyleyin.|Hafızlık 8; işitme ve görme engelli 3; az nüfuslu yerde 4-6 yaş 5; cezaevi, huzurevi gibi yerler 5; diğer programlar 12.
m.17|Kur'an Eğitim ve Öğretimi Kurulu nasıl toplanır?|Her yıl ağustos veya eylülde, üye tam sayısının salt çoğunluğuyla. Eşitlikte başkanın oyu belirler.
m.31|EHYS'nin hukuki önemi nedir?|Sisteme girilmeyen işlem hükümsüzdür, sistemdeki duyurular bağlayıcıdır.
m.35|Denetimi kimler yapar?|Başkanlık müfettişleri, ilgili müftü, müftünün görevlendirdiği murakıp veya yönergeyle yetkilendirilen personel.`,
ATY: `
m.12|İmam-hatip hangi gruba ne zaman atanır?|İlk atama D grubu, en az 3 yıl. B için D ve C'de toplam 5 yıl. A için diğer gruplarda 8 yıl ve ihtisas kursu şartı.
m.22|Grup ve sınıf hizmet süreleri nedir?|Asgari 3, azami 5 yıl. Dördüncü sınıf ilçe müftüsünde asgari 2 yıl. Uzatma 1 yıl, vaizde 3 yıl.
m.30|Cami grupları kaç görevliye göre belirlenir?|A en az 4, B en fazla 4, C 2, D 1, E dönemsel açık.
m.37|Cami görevlisinde zorunlu yer değişikliği nasıl olur?|Aynı camide 8 yılını dolduranların yeri, il müftüsü başkanlığındaki 5 kişilik komisyonca haziranda değiştirilir.
m.38|Yer değiştirme mazeretleri nelerdir?|Sağlık, aile birliği ve can güvenliği.
m.42|Atama ve Yer Değiştirme Kurulu kimlerden oluşur?|Başkan yardımcısı başkanlığında Din Hizmetleri, Eğitim Hizmetleri ve İnsan Kaynakları genel müdürleri, Rehberlik ve Teftiş Başkanı, I. Hukuk Müşaviri.`,
DAY: `
EK-1|Müftülerin disiplin amirleri kimlerdir?|İl müftüsünün vali, ilçe müftüsünün kaymakam. Müftülük personelinin kendi müftüsü.
EK-1|Merkezde kimin disiplin amiri doğrudan Başkandır?|Başkan yardımcısı, müşavir, Özel Kalem Müdürü, Basın Müşaviri, DİYK, Akademi, Mushaf Kurulu ile Rehberlik ve Teftiş başkanları, I. Hukuk Müşaviri, iç denetçi.
EK-1|Genel müdürden uzmana kadar disiplin amiri zinciri nasıldır?|Genel müdürün Başkan yardımcısı, daire başkanının genel müdür, uzman ve Başkanlık vaizinin daire başkanı.
EK-1|Yurt dışında disiplin amirleri kimlerdir?|Müşavir ve ataşenin misyon şefi, müşavirlik personelinin müşavir, ataşelik personelinin ataşe.`,
HUY: `
m.13|Harcama yetkilisi ve gerçekleştirme görevlisi kimdir?|Yetkili Başkandır, bir yardımcısına devredebilir. Gerçekleştirme görevlisi Hac ve Umre Hizmetleri Genel Müdürüdür.
m.19|Yolcu sayısına göre görevli oranı nedir?|20-47 yolcuya 1, 48-95'e 2, 96-143'e 3 din görevlisi. Her 165 yolcuya bir kafile başkanı, her kafileye en az bir bayan irşat görevlisi.
m.21|Acentanın süresiz men cezası almasını gerektiren iki fiil nedir?|Ücretini aldığı vatandaşı götürmemek ve hacıların kurbanını hiç kestirmemek.
m.21|İki ve üç yıl men cezası hangi fiillere verilir?|İki yıl: yemeği hiç vermemek, görevlileri haklı sebep olmadan götürmemek. Üç yıl: kurbandan menfaat sağlamak, sözleşmesiz organizasyon düzenlemek.
m.23|Acenta cezasında süreler nelerdir?|Zamanaşımı öğrenmeden itibaren 2 yıl, karar 30 gün, savunma en az 7 gün, itiraz 10 gün, itiraz kararı 90 gün.`,
AR: `
Nahiv|إِنَّ وَأَخَوَاتُهَا ne iş yapar?|İsim cümlesinin başına gelir. Mübtedayı mansup yapar (ismi olur), haberi merfu bırakır.
Nahiv|كَانَ وَأَخَوَاتُهَا ne iş yapar?|İsmini merfu bırakır, haberini mansup yapar.
Nahiv|Muzari fiili nasbeden edatlardan dördünü sayın.|أَنْ ، لَنْ ، كَيْ ، إِذَنْ
Nahiv|لَمْ ile لَنْ arasındaki fark nedir?|Lem muzariyi cezmeder, geçmişte olumsuz yapar. Len nasbeder, gelecekte kesin olumsuz yapar.
Nahiv|Beş ismin irabı nasıldır?|أَبٌ ، أَخٌ ، حَمٌ ، فَمٌ ، ذُو. Yâ-i mütekellim dışında bir isme muzaf olunca vavla merfu, elifle mansup, yâ ile mecrur olur.
Nahiv|Gayr-i munsarif isim cer hâlinde nasıl harekelenir?|Kesre yerine fetha alır, tenvin almaz. Harf-i tarif alır veya muzaf olursa kesre alır.
Sarf|İf'âl, tef'îl ve müfâale bablarının masdarları nasıldır?|إِفْعَال ، تَفْعِيل ، مُفَاعَلَة
Sarf|Sülâsî mücerredin ism-i fâil ve ism-i mef'ûl vezinleri nedir?|فَاعِل ve مَفْعُول
Nahiv|Mef'ûl çeşitlerini sayın.|Mef'ûlün bih, mutlak, fîh, leh ve meah. Hepsi mansuptur.
Nahiv|Hâl ile temyiz arasındaki fark nedir?|Hâl, fâil veya mef'ûlün iş sırasındaki durumunu bildirir ve çoğu zaman türemiş kelimedir. Temyiz kapalılığı giderir ve çoğu zaman camid isimdir.
Nahiv|Sıfat mevsufuna hangi yönlerden uyar?|İrab, sayı, cinsiyet ve belirlilik. Akılsız çoğulun sıfatı tekil müennes gelebilir.
Nahiv|Cemi müzekker salim ile cemi müennes salimin nasb alameti nedir?|Müzekkerde yâ, müenneste kesre.
Nahiv|3-10, 11-99 ve 100 sayılarından sonra sayılan nasıl gelir?|3-10: çoğul mecrur. 11-99: tekil mansup. 100 ve 1000: tekil mecrur.
Nahiv|İzafette muzaftan neler düşer?|Tenvin, tesniye ve cemi nûnu, kural olarak harf-i tarif.
Nahiv|İki fiili cezmeden edatlardan üçünü sayın.|إِنْ ، مَنْ ، مَا ; ayrıca مَهْمَا ، مَتَى ، أَيْنَمَا
Nahiv|İstisnada illâdan sonra gelen isim ne zaman kesin mansuptur?|Cümle olumlu ve müstesna minh söylenmişse.
Sarf|Sülâsî mücerredin altı babını mazi-muzari harekesiyle sayın.|فَعَلَ يَفْعُلُ ، فَعَلَ يَفْعِلُ ، فَعَلَ يَفْعَلُ ، فَعِلَ يَفْعَلُ ، فَعُلَ يَفْعُلُ ، فَعِلَ يَفْعِلُ
Sarf|İllet harfinin yerine göre fiil çeşitleri nelerdir?|İlk harfte misal, ortada ecvef, sonda nâkıs. İkisi birdense lefîf: ayrıksa mefrûk, bitişikse makrûn.
Sarf|İnfi'âl, ifti'âl, istif'âl masdar vezinlerini söyleyin.|اِنْفِعَال ، اِفْتِعَال ، اِسْتِفْعَال
Sarf|Mezid fiilden ism-i fâil ve ism-i mef'ûl nasıl yapılır?|Muzarinin başındaki harf yerine ötreli mîm gelir. Sondan bir önceki harf ism-i fâilde kesre, ism-i mef'ûlde fetha alır.
Sarf|Tefa''ul ile tefâul bablarının masdarları nedir?|تَفَعُّل ve تَفَاعُل
Belâgat|Teşbihin dört öğesi nedir?|Müşebbeh, müşebbehün bih, teşbih edatı, vech-i şebeh.
Belâgat|İstiare ile mecaz-ı mürsel arasındaki fark nedir?|İstiarede ilgi benzerliktir. Mecaz-ı mürselde parça-bütün, yer-halk, sebep-sonuç gibi başka bir ilgi vardır.
Çeviri|“Şikâyet, soruşturma, savunma, ceza” kelimelerinin Arapçasını söyleyin.|شَكْوَى ، تَحْقِيق ، دِفَاع ، عُقُوبَة
Çeviri|“Adalet, emanet, ehliyet, sorumluluk” kelimelerinin Arapçasını söyleyin.|عَدَالَة ، أَمَانَة ، أَهْلِيَّة ، مَسْؤُولِيَّة
Çeviri|إِنَّ اللَّهَ يَأْمُرُ بِالْعَدْلِ وَالْإِحْسَانِ (Nahl 90) ne demektir?|Şüphesiz Allah adaleti ve iyilik yapmayı emreder.`,
DIN: `
Tefsir|Rivayet tefsiri ile dirayet tefsirini ayırın.|Rivayet: ayeti ayet, hadis ve sahabe-tâbiîn sözüyle açıklar (Taberî). Dirayet: dil, akıl ve ilimlere dayanan içtihatla açıklar (Zemahşerî, Râzî).
Hadis|Hadis ravisinde aranan iki ana nitelik nedir?|Adalet ve zabt.
Hadis|Sahih hadisin beş şartı nedir?|Muttasıl sened, ravilerin adil olması, zabıt sahibi olması, şâz olmaması, illetli olmaması.
Akaid|Mâtürîdîlik ile Eş'arîliğin kurucularını söyleyin.|Ebû Mansûr el-Mâtürîdî (ö. 333/944) ve Ebü'l-Hasan el-Eş'arî (ö. 324/935-36).
Fıkıh|Şer'î delillerin dört aslı nedir?|Kitap, Sünnet, icmâ, kıyas.
Fıkıh|Kıyasın rükünleri nelerdir?|Asıl, fer', aslın hükmü ve illet.
Siyer|Bedir, Uhud, Hendek hangi hicrî yıllardadır?|Bedir 2, Uhud 3, Hendek 5.
Siyer|Akabe biatları kaçıncı nübüvvet yıllarındadır?|Birinci Akabe Biatı 12., ikincisi 13. yılda.
Kur'an|Kur'an'ın toplanması ile çoğaltılması arasındaki fark nedir?|Hz. Ebû Bekir döneminde Zeyd b. Sâbit iki kapak arasında topladı. Hz. Osman döneminde bu nüsha çoğaltılıp şehirlere gönderildi.
Tefsir|Mekkî ve Medenî ayırımında esas alınan ölçüt nedir?|Hicret. Önce inenler Mekkî, sonra inenler nerede inerse insin Medenîdir.
Tefsir|Esbâb-ı nüzûlü bilmek ne sağlar?|Ayeti doğru anlamayı, hükmün hikmetini görmeyi ve yanlış genellemeden kaçınmayı.
Tefsir|Tefsir ile tevil arasındaki fark nedir?|Tefsir, lafzın kastedilen anlamını delile dayanarak açıklamaktır. Tevil, ihtimalli lafzı bir delille anlamlarından birine yormaktır.
Hadis|Kütüb-i Sitte hangi eserlerdir?|Buhârî ve Müslim'in Sahih'leri; Ebû Dâvûd, Tirmizî, Nesâî ve İbn Mâce'nin Sünen'leri.
Hadis|Merfû, mevkuf ve maktû hadis kime aittir?|Merfû Hz. Peygamber'e, mevkuf sahabeye, maktû tâbiîne nispet edilir.
Hadis|Senedde kopukluğa göre hadis çeşitleri nelerdir?|Muallak: baştan. Mürsel: sahabe tarafından. Munkatı: arada. Mu'dal: peş peşe iki ravi.
Hadis|Ravinin ta'n sebeplerinden adaletle ilgili olanlardan üçünü sayın.|Yalancılık, yalanla itham, fısk. Ayrıca bid'at ve bilinmezlik.
Usul|Hanefîlere göre mükellefin fiillerinin hükümleri nelerdir?|Farz, vacip, sünnet veya mendup, mübah, tenzîhen mekruh, tahrîmen mekruh, haram.
Usul|İstihsan nedir?|Müctehidin, daha güçlü bir gerekçeyle bir meselede açık kıyastan veya genel kuraldan ayrılmasıdır.
Usul|Zarûriyyât, hâciyyât ve tahsîniyyât ne demektir?|Zarûriyyât vazgeçilmez beş değerin korunması, hâciyyât sıkıntının giderilmesi, tahsîniyyât güzelleştiren ve tamamlayan şeylerdir.
Usul|Mecelle'nin beş temel kaidesini söyleyin.|İşler maksatlarına göredir. Kesin bilgi şüpheyle kalkmaz. Meşakkat kolaylık getirir. Zarar giderilir. Âdet hakem kılınır.
Fıkıh|Hanefî mezhebine göre namazın içindeki farzlar nelerdir?|İftitah tekbiri, kıyam, kıraat, rükû, secde, son oturuşta teşehhüt miktarı oturmak.
Fıkıh|Zekât verilecek sekiz sınıfı sayın (Tevbe 60).|Fakirler, miskinler, zekât memurları, kalpleri ısındırılacaklar, köleler, borçlular, Allah yolunda olanlar, yolda kalmışlar.
Fıkıh|Hac çeşitleri nelerdir?|İfrâd: yalnız hac. Temettu': umre ve hac ayrı ihramlarla. Kırân: ikisi tek ihramla.
Akaid|Allah'ın selbî sıfatlarını sayın.|Kıdem, beka, vahdâniyet, muhâlefetün li'l-havâdis, kıyâm bi-nefsihî. Vücûd ise nefsî sıfattır.
Akaid|Allah'ın sübûtî sıfatlarını sayın.|Hayat, ilim, semi', basar, irade, kudret, kelâm. Mâtürîdîler tekvîni de ekler.
Akaid|Mu'tezile'nin beş esası nedir?|Tevhid, adalet, va'd ve vaîd, el-menzile beyne'l-menzileteyn, emir bi'l-ma'rûf nehiy ani'l-münker.
Akaid|Peygamberlerin sıfatları nelerdir?|Sıdk, emanet, fetânet, ismet, tebliğ.
Siyer|Hicretin 2, 3, 5, 6, 8, 9 ve 10. yıllarının temel olayları nelerdir?|2 Bedir, 3 Uhud, 5 Hendek, 6 Hudeybiye, 8 Mekke'nin fethi, 9 Tebük, 10 Veda Haccı.
Siyer|Medine Sözleşmesi neyi düzenledi?|Muhacir, ensar ve Yahudi kabilelerinin birlikte yaşama, ortak savunma ve anlaşmazlıkların çözümü esaslarını.
Tefsir|Ahkâm, dirayet ve işârî tefsirlerden birer örnek verin.|Ahkâm: Cessâs, Ahkâmü'l-Kur'ân. Dirayet: Râzî, Mefâtîhu'l-gayb. İşârî: Kuşeyrî, Letâifü'l-işârât.
Tefsir|İçkinin yasaklanma aşamalarını ayetleriyle söyleyin.|Nahl 67, Bakara 219, Nisâ 43, Mâide 90-91.
Tefsir|Denetim ve adaletle ilgili dört ayeti sayın.|Nisâ 58 emanet ve adalet, Nisâ 135 yakını aleyhine de olsa adalet, Mâide 8 kin adaletten ayırmasın, Hucurât 6 haberi araştırma.
Tefsir|Tefsirde kaynak sırası nedir?|Kur'an, sünnet, sahabe sözü, tâbiîn sözü; ardından dil ve içtihat.
Hadis|Müdrec, maklûb, muzdarib ve muallel hadisi birer cümleyle tanımlayın.|Müdrec: ravi sözü karışmış. Maklûb: yer değişmiş. Muzdarib: denk rivayetleri çelişen. Muallel: gizli kusurlu.
Hadis|Hadis öğrenme yollarını sayın.|Semâ, kıraat (arz), icâzet, münâvele, kitâbet, i'lâm, vasiyet, vicâde.
Hadis|Câmi', sünen, müsned ve mu'cem nasıl düzenlenir?|Câmi': bütün konular. Sünen: fıkıh konuları. Müsned: sahabi ravi. Mu'cem: hoca, sahabi veya belde adları.
Hadis|Metrûk, münker, şâz ve mevzû arasındaki fark nedir?|Mevzû: uydurma. Metrûk: ravisi yalanla itham edilmiş. Münker: zayıfın güvenilire aykırı rivayeti. Şâz: güvenilirin daha güvenilire aykırı rivayeti.
Fıkıh|Zâhirü'r-rivâye kitaplarını sayın.|el-Asl (el-Mebsût), el-Câmiu's-sağîr, el-Câmiu'l-kebîr, es-Siyerü's-sağîr, es-Siyerü'l-kebîr, ez-Ziyâdât.
Fıkıh|Terikede ödeme sırası nedir?|Cenaze masrafları, borçlar, üçte biri aşmayan vasiyet, mirasçıların payları.
Fıkıh|Kur'an'da belirtilen altı miras payı nedir?|Yarım, dörtte bir, sekizde bir, üçte iki, üçte bir, altıda bir.
Fıkıh|Ric'î ve bâin talak arasındaki fark nedir?|Ric'îde koca iddet içinde yeni nikâh olmadan dönebilir. Bâinde evlilik hemen sona erer, dönmek için yeni nikâh gerekir.`
};

const SORULAR = {
ANY: `
6|Egemenlikle ilgili hangisi Anayasada yer almaz?|Egemenlik Cumhurbaşkanı eliyle tek başına kullanılır|Egemenlik kayıtsız şartsız Milletindir|Egemenliğin kullanılması bir zümreye bırakılamaz|Kaynağını Anayasadan almayan Devlet yetkisi kullanılamaz|Millet egemenliğini yetkili organları eliyle kullanır.
13|Hangisi temel hakların sınırlanmasında aranan ölçütlerden değildir?|Yönetmelikle düzenlenme|Ölçülülük|Öze dokunmama|Demokratik toplum düzeninin gereklerine uygunluk|Sınırlama ancak kanunla yapılır.
24|Küçüklerin zorunlu din kültürü dersi dışındaki din eğitimi neye bağlıdır?|Kanuni temsilcinin talebine|Okul müdürünün onayına|Müftülüğün iznine|Küçüğün kendi isteğine|Yetişkinde kendi isteği, küçükte kanuni temsilcinin talebi aranır.
33|Dernek faaliyetini durduran idari merciin kararı ne kadar sürede hâkim onayına sunulur?|24 saat|48 saat|3 gün|7 gün|Hâkim ise 48 saat içinde kararını açıklar.
78|Savaş sebebiyle seçimler en çok ne kadar geriye bırakılabilir?|Bir yıl, sebep sürerse tekrarlanabilir|Altı ay, tekrarlanamaz|İki yıl|Süresiz|Kararı TBMM verir.
98|Hangisi bugün TBMM'nin denetim yollarından değildir?|Gensoru|Yazılı soru|Genel görüşme|Meclis araştırması|Gensoru 2017 değişikliğiyle kaldırıldı.
105|Cumhurbaşkanının Yüce Divana sevki için hangi çoğunluk gerekir?|Üye tamsayısının üçte ikisi|Üye tamsayısının beşte üçü|Üye tamsayısının salt çoğunluğu|Toplantıya katılanların salt çoğunluğu|Soruşturma açılması için ise beşte üç aranır.
116|TBMM seçimlerin yenilenmesine hangi çoğunlukla karar verir?|Beşte üç|Salt çoğunluk|Üçte iki|Dörtte üç|Bu durumda iki seçim birlikte yapılır.
125|İdari işleme karşı dava süresi ne zaman başlar?|Yazılı bildirim tarihinden|İşlemin imzalandığı tarihten|İşlemin uygulandığı tarihten|Öğrenildiği varsayılan tarihten|Anayasa yazılı bildirimi esas alır.
136|Anayasaya göre Diyanet İşleri Başkanlığı hangi ilke doğrultusunda görev yapar?|Laiklik|Devletçilik|Yerinden yönetim|Özerklik|Bütün siyasi görüş ve düşünüşlerin dışında kalır.
153|Anayasa Mahkemesi iptal hükmünün yürürlüğünü en çok ne kadar erteleyebilir?|Bir yıl|Altı ay|İki yıl|Üç ay|Süre kararın Resmî Gazetede yayımından başlar.
175|Anayasa değişikliğini en az kaç milletvekili teklif edebilir?|200|120|301|360|Üye tamsayısının en az üçte biri: 600'ün üçte biri 200.
15|Savaş hâlinde bile dokunulamayacak olan hangisidir?|Suç ve cezaların geçmişe yürütülememesi|Haberleşme hürriyeti|Yerleşme ve seyahat hürriyeti|Toplantı ve gösteri yürüyüşü hakkı|Yaşama hakkı, vicdan ve düşünceyi açıklamaya zorlanmama ile masumiyet karinesi de bu çekirdektedir.
16|Yabancıların temel hak ve hürriyetleri nasıl sınırlanır?|Milletlerarası hukuka uygun olarak kanunla|Cumhurbaşkanlığı kararnamesiyle|Dışişleri Bakanlığı yönetmeliğiyle|Karşılıklılık şartıyla genelgeyle|İki şart birlikte aranır: kanun ve milletlerarası hukuka uygunluk.
19|Toplu olmayan bir suçta yakalanan kişi en geç ne kadar sürede hâkim önüne çıkarılır?|48 saat|24 saat|72 saat|4 gün|Mahkemeye gönderilme süresi hariçtir. Toplu suçlarda en çok dört gündür.
19|Toplu olarak işlenen suçlarda hâkim önüne çıkarma süresi en çok ne kadardır?|4 gün|48 saat|3 gün|7 gün|Mahkemeye gönderilme için gerekli süre hariçtir.
20|Kişisel veriler hangi hâllerde işlenebilir?|Kanunda öngörülünce veya kişinin açık rızasıyla|Yalnızca hâkim kararıyla|İdarenin gerekli gördüğü her durumda|Yalnızca Kamu Denetçisinin onayıyla|Kişi verilerine erişmeyi, düzeltilmesini ve silinmesini de isteyebilir.
23|Vatandaşın yurt dışına çıkma hürriyeti hangi şartla sınırlanabilir?|Suç soruşturması veya kovuşturması sebebiyle hâkim kararıyla|Vergi borcu sebebiyle idare kararıyla|Millî güvenlik sebebiyle vali kararıyla|Askerlik sebebiyle komutanlık kararıyla|Vatandaş sınır dışı edilemez ve yurda girme hakkından yoksun bırakılamaz.
27|Bilim ve sanat eserlerini yayma hakkı hangi amaçla kullanılamaz?|Anayasanın ilk üç maddesinin değiştirilmesini sağlamak|Hükümetin politikalarını sert biçimde eleştirmek|Yabancı bir dilde yayın yapıp yurt dışına dağıtmak|Eserin satışından kazanç elde etmek|Yasak yalnızca m.1, 2 ve 3 hükümlerinin değiştirilmesi amacına ilişkindir.
28|Gecikmesinde sakınca olan hâlde süreli yayını toplatan merci, kararını hâkime en geç ne zaman bildirir?|24 saat içinde|48 saat içinde|3 gün içinde|Derhâl, süresiz|Hâkim en geç 48 saat içinde onaylamazsa toplatma kararı hükümsüz sayılır.
29|Süreli yayın çıkarmak için ne gerekir?|Bilgi ve belgeleri yetkili mercie vermek yeterlidir|Yayından önce validen izin almak gerekir|Yayından önce mali teminat yatırmak gerekir|Yayından önce mahkemeden izin almak gerekir|Süreli veya süresiz yayın önceden izin alma ve mali teminat yatırma şartına bağlanamaz.
30|Kanuna uygun kurulan basımevi hakkında hangisi doğrudur?|Suç aleti olduğu gerekçesiyle zapt edilemez|Hâkim kararıyla müsadere edilebilir|Olağanüstü hâlde kapatılması zorunludur|Vali kararıyla işletilmekten alıkonabilir|Basımevi, eklentileri ve basın araçları zapt ve müsadere edilemez, işletilmekten alıkonamaz.
32|Düzeltme ve cevap yayımlanmazsa hâkim, başvurudan itibaren en geç kaç gün içinde karar verir?|7|3|10|15|Yayımın gerekip gerekmediğine hâkim karar verir.
34|Toplantı ve gösteri yürüyüşü hakkı için hangisi doğrudur?|Önceden izin alınmadan kullanılabilir|Valinin iznine bağlıdır|Yalnızca derneklere tanınmıştır|Kapalı alanla sınırlıdır|Toplantı silahsız ve saldırısız olmalıdır.
35|Mülkiyet hakkı hangi amaçla sınırlanabilir?|Yalnızca kamu yararı amacıyla|Genel ahlak amacıyla|Millî güvenlik amacıyla|İdarenin mali ihtiyacı için|Sınırlama kanunla yapılır, hakkın kullanılması toplum yararına aykırı olamaz.
38|Kişi hürriyetini kısıtlayan yaptırım hakkında hangisi doğrudur?|İdare böyle bir yaptırım uygulayamaz|Bakan onayıyla uygulanabilir|Disiplin kurulu uygulayabilir|Vali üç güne kadar uygulayabilir|Silahlı Kuvvetlerin iç düzeni bakımından kanunla istisna konabilir.
38|Sözleşmeden doğan borcunu ödeyemeyen kişi için hangisi doğrudur?|Yalnızca bu sebeple hürriyetinden alıkonamaz|Alacaklının istemiyle tutuklanabilir|Bir yıla kadar hapsedilebilir|Yurt dışına çıkışı kendiliğinden yasaklanır|Yasak, yalnızca sözleşmeden doğan yükümlülüğün yerine getirilememesine ilişkindir.
39|Kamu görevlisine görevinden dolayı yapılan isnatlarda sanığın hangi hakkı vardır?|İsnadın doğruluğunu ispat hakkı|Tanık dinletmeme hakkı|Davayı idareye yükleme hakkı|Kimliğini gizleme hakkı|Diğer hâllerde ispat, kamu yararı bulunmasına veya şikâyetçinin razı olmasına bağlıdır.
42|İlköğretim hakkında hangisi doğrudur?|Bütün vatandaşlar için zorunlu, Devlet okullarında parasızdır|Yalnızca erkek vatandaşlar için zorunlu ve parasızdır|Bütün vatandaşlar için isteğe bağlı ve parasızdır|Bütün vatandaşlar için zorunludur, ücreti veliden alınır|Kız ve erkek bütün vatandaşları kapsar.
46|Kamulaştırmada taksitle ödeme süresi en çok kaç yıl olabilir?|5|3|7|10|Küçük çiftçinin doğrudan işlettiği toprağın bedeli her hâlde peşin ödenir.
53|Memur toplu sözleşmesinde uyuşmazlık çıkarsa hangi kurula başvurulur?|Kamu Görevlileri Hakem Kurulu|Yüksek Hakem Kurulu|Devlet Denetleme Kurulu|Danıştay Genel Kurulu|Kurulun kararları kesindir ve toplu sözleşme hükmündedir.
67|Hangisi oy kullanamaz?|Silah altındaki erler|Taksirli suçtan hükümlüler|Tutuklular|18 yaşını yeni doldurmuş vatandaşlar|Er ve erbaşlar, askerî öğrenciler ve taksirli suçlar dışındaki hükümlüler oy kullanamaz.
67|Seçim kanunu değişikliği, yürürlükten itibaren ne kadar süre içindeki seçimlerde uygulanmaz?|1 yıl|6 ay|18 ay|2 yıl|Değişiklikler temsilde adalet ve yönetimde istikrar ilkelerini bağdaştırmalıdır.
69|Siyasi partinin kapatılması davasını kim açar?|Yargıtay Cumhuriyet Başsavcısı|Adalet Bakanı|TBMM Başkanı|Danıştay Başsavcısı|Davayı Anayasa Mahkemesi kesin olarak karara bağlar.
69|Partinin kapatılmasına beyan veya eylemiyle sebep olan üyeye uygulanan yasak kaç yıldır?|5|2|10|3|Kararın Resmî Gazete'de gerekçeli yayımından itibaren başka partinin kurucusu, üyesi, yöneticisi ve denetçisi olamaz.
73|Verginin konulması ve oranının değiştirilmesinde hangisi doğrudur?|Kanunla konur, kanundaki sınırlar içinde oranı Cumhurbaşkanı değiştirebilir|Kararnameyle konur, kanundaki sınırlar içinde oranı ilgili Bakan değiştirir|Kanunla konur, oranını hiçbir hâlde Cumhurbaşkanı değiştiremez|Kararnameyle konur, oranını yalnızca TBMM değiştirebilir|Muaflık, istisna, indirim ve oranlarda bu yetki verilebilir.
74|Kamu Başdenetçisi seçiminde ilk iki oylamada hangi çoğunluk aranır?|Üye tamsayısının üçte ikisi|Üye tamsayısının beşte üçü|Üye tamsayısının salt çoğunluğu|Toplantıya katılanların salt çoğunluğu|Üçüncü oylamada üye tamsayısının salt çoğunluğu aranır.
76|Milletvekili seçilme yaşı ve öğrenim şartı hangisidir?|18 yaş, en az ilkokul mezunu|21 yaş, en az ortaokul mezunu|25 yaş, en az ilkokul mezunu|18 yaş, en az lise mezunu|m.76'ya göre 18 yaşını dolduran her Türk milletvekili seçilebilir.
78|Ara seçim için genel seçimden sonra ne kadar süre geçmelidir?|30 ay|12 ay|18 ay|24 ay|Boşalan üyelik üye tamsayısının yüzde beşini bulursa bu süre beklenmez, üç ay içinde seçim kararı verilir.
79|Yüksek Seçim Kurulu kaç asıl ve kaç yedek üyeden oluşur?|7 asıl, 4 yedek|9 asıl, 4 yedek|11 asıl, 5 yedek|7 asıl, 2 yedek|Altısını Yargıtay, beşini Danıştay seçer.
79|Yüksek Seçim Kurulunun kararlarına karşı nereye başvurulur?|Başka bir mercie başvurulamaz|Anayasa Mahkemesine|Danıştaya|TBMM Genel Kuruluna|Seçimlerin yargı organlarının genel yönetim ve denetiminde yapılması ilkesinin sonucudur.
83|Milletvekili hangi hâlde Meclis kararı olmadan tutuklanabilir?|Ağır cezayı gerektiren suçüstü hâlinde|Her türlü suçüstü hâlinde|Hakaret suçunda|Tatil sırasında işlenen suçlarda|Seçimden önce soruşturmasına başlanmış m.14 kapsamındaki durumlar da istisnadır.
84|Bir ay içinde özürsüz toplam kaç birleşim günü katılmayan milletvekilinin üyeliği düşürülebilir?|5|3|7|10|Karar üye tamsayısının salt çoğunluğuyla alınır.
85|Üyeliğin düşürülmesine karşı Anayasa Mahkemesine başvuru süresi kaç gündür?|7|10|15|30|Mahkeme iptal istemini on beş gün içinde kesin karara bağlar.
88|Kanun teklif etmeye kim yetkilidir?|Milletvekilleri|Cumhurbaşkanı ve milletvekilleri|Bakanlar ve milletvekilleri|TBMM Başkanlık Divanı|2017 değişikliğinden sonra kanun tasarısı kalmadı. Bütçe kanunu teklifi ayrı düzenlenmiştir.
90|Temel haklara ilişkin andlaşma ile kanun aynı konuda farklı hüküm içerirse hangisi uygulanır?|Milletlerarası andlaşma|Kanun|Sonraki tarihli olan|Anayasa Mahkemesinin seçtiği|Usulüne göre yürürlüğe konmuş andlaşmalar hakkında Anayasaya aykırılık iddiası da ileri sürülemez.
92|Savaş hâli ilanına izin verme yetkisi kimindir?|TBMM'nin|Cumhurbaşkanının|Millî Güvenlik Kurulunun|Genelkurmay Başkanının|TBMM tatildeyken ani saldırı olursa silahlı kuvvet kullanılmasına Cumhurbaşkanı karar verebilir.
93|TBMM her yıl kendiliğinden ne zaman toplanır?|Ekim ayının ilk günü|Eylül ayının ilk günü|Ekim ayının ilk Pazartesi günü|Ocak ayının ilk günü|Bir yasama yılında en çok üç ay tatil yapabilir.
95|Siyasi parti grubu en az kaç üyeden oluşur?|20|10|15|25|İçtüzük hükümleri, grupların Meclis çalışmalarına üye sayısı oranında katılmasını sağlar.
96|TBMM toplantı yeter sayısı üye tamsayısının ne kadarıdır?|En az üçte biri|En az yarısı|En az dörtte biri|Salt çoğunluğu|Karar yeter sayısı üye tamsayısının dörtte birinin bir fazlasından az olamaz.
98|Yazılı soru en geç kaç gün içinde cevaplanır?|15|7|30|45|Cumhurbaşkanı yardımcıları ve bakanlara yöneltilir.
101|Cumhurbaşkanı adayı olmak için en az kaç yaşını doldurmuş olmak gerekir?|40|30|35|45|Yükseköğrenim yapmış olmak ve milletvekili seçilme yeterliliği de aranır.
101|En az kaç seçmen Cumhurbaşkanı adayı gösterebilir?|100 bin|50 bin|250 bin|500 bin|Son genel seçimde tek başına veya birlikte en az yüzde beş oy alan partiler de aday gösterebilir.
104|Hangi konu olağan dönemde Cumhurbaşkanlığı kararnamesiyle düzenlenebilir?|Yürütme yetkisine ilişkin olup kanunda açıkça düzenlenmemiş konular|Kişi hakları ve ödevleri|Siyasi haklar ve ödevler|Münhasıran kanunla düzenlenmesi öngörülen konular|Kanun ile kararname farklı hüküm içerirse kanun uygulanır.
106|Cumhurbaşkanlığı makamı herhangi bir sebeple boşalırsa seçim kaç gün içinde yapılır?|45|30|60|90|Seçim yapılana kadar Cumhurbaşkanı yardımcısı vekâlet eder.
108|Devlet Denetleme Kurulunun görev alanı dışında kalan hangisidir?|Yargı organları|Kamu kurum ve kuruluşları|Kamu yararına çalışan dernekler|Kamu kurumu niteliğindeki meslek kuruluşları|Kurul; idari soruşturma, inceleme, araştırma ve denetleme yapar.
119|Olağanüstü hâl ilk ilanda en çok ne kadar süreyle ilan edilebilir?|6 ay|3 ay|4 ay|1 yıl|Meclis, Cumhurbaşkanının talebiyle her defasında dört ayı geçmemek üzere uzatabilir.
119|Olağanüstü hâl kararnameleri TBMM'de ne kadar sürede karara bağlanmazsa kendiliğinden yürürlükten kalkar?|3 ay|1 ay|2 ay|6 ay|Savaş ve mücbir sebeple Meclisin toplanamaması hâli hariçtir.
123|Kamu tüzel kişiliği neyle kurulur?|Kanunla veya Cumhurbaşkanlığı kararnamesiyle|Yalnızca kanunla|Yalnızca Cumhurbaşkanlığı kararnamesiyle|Kanunla veya bakanlık yönetmeliğiyle|İdare, kuruluş ve görevleriyle bir bütündür.
126|İllerin idaresi hangi esasa dayanır?|Yetki genişliği|Yerinden yönetim|Hizmet yerinden yönetim|İdari vesayet|Yerinden yönetim mahallî idarelerin esasıdır.
127|Görevle ilgili suçtan soruşturulan belediye başkanını geçici olarak görevden kim uzaklaştırabilir?|İçişleri Bakanı|Vali|Danıştay|Cumhurbaşkanı|Tedbir kesin hükme kadardır. Organlık sıfatının kaybı ise yargı yoluyla olur.
129|Memurlara disiplin cezası verilmesinde Anayasanın aradığı şart hangisidir?|Savunma hakkı tanınması|Sendika görüşü alınması|Müfettiş raporu bulunması|Mahkeme kararı bulunması|Disiplin kararları yargı denetimi dışında bırakılamaz.
133|Radyo ve Televizyon Üst Kurulu kaç üyeden oluşur?|9|7|11|13|Üyeleri TBMM seçer.
138|Görülmekte olan bir dava hakkında Mecliste hangisi yapılabilir?|Hiçbir soru, görüşme veya beyan yapılamaz|Yalnızca yazılı soru sorulabilir|Yalnızca genel görüşme açılabilir|Komisyon hâkime tavsiyede bulunabilir|Yasak, yargı yetkisinin kullanılmasıyla ilgilidir. İdare mahkeme kararlarını geciktiremez.
146|Anayasa Mahkemesi kaç üyeden oluşur?|15|11|13|17|Üç üyeyi TBMM, on iki üyeyi Cumhurbaşkanı seçer.
147|Anayasa Mahkemesi üyelerinin görev süresi kaç yıldır?|12|9|10|6|Bir kimse iki defa seçilemez. Altmış beş yaşta emekli olunur.
148|Bireysel başvuru için hangi şart aranır?|Olağan kanun yollarının tüketilmiş olması|Davanın en az beş yıl sürmüş olması|Baro onayı alınması|Kamu Denetçisine başvurulmuş olması|Kanun yolunda gözetilecek hususlar bireysel başvuruda incelenemez.
150|Kanunlara karşı iptal davasını hangi oranda milletvekili açabilir?|Üye tamsayısının en az beşte biri|Üye tamsayısının en az onda biri|Üye tamsayısının en az üçte biri|Üye tamsayısının salt çoğunluğu|Cumhurbaşkanı ve en fazla üyeye sahip iki siyasi parti grubu da dava açabilir.
151|İptal davası açma hakkı Resmî Gazete'de yayımdan kaç gün sonra düşer?|60|30|45|90|Kanun ve Cumhurbaşkanlığı kararnamesi için aynıdır. Şekil bozukluğunda süre on gündür.
152|Anayasa Mahkemesi mahkemeden gelen itirazı kaç ay içinde karara bağlar?|5|3|6|12|Süre dolarsa mahkeme davayı yürürlükteki kanuna göre sonuçlandırır.
152|İşin esasından ret kararından sonra aynı hükme karşı itiraz yolu kaç yıl kapalıdır?|10|5|3|15|Süre, ret kararının Resmî Gazete'de yayımından başlar.
155|Danıştay üyelerinin dörtte birini kim seçer?|Cumhurbaşkanı|TBMM|Hâkimler ve Savcılar Kurulu|Danıştay Genel Kurulu|Dörtte üçünü Hâkimler ve Savcılar Kurulu seçer.
159|Hâkimler ve Savcılar Kurulu nasıl oluşur?|13 üye, 2 daire|22 üye, 3 daire|11 üye, 2 daire|15 üye, 3 daire|Kurulun Başkanı Adalet Bakanıdır.
160|Sayıştayın kesin hükümlerine karşı karar düzeltme süresi kaç gündür?|15|7|30|60|Bir defaya mahsustur. Bu kararlar için idari yargıya başvurulamaz.
161|Bütçe kanun teklifi mali yılbaşından en az kaç gün önce TBMM'ye sunulur?|75|55|60|90|Bütçe Komisyonu elli beş gün içinde görüşür.
3|Anayasanın 3. maddesinde hangisi yer almaz?|Devletin para birimi|Devletin dili|Milli marş|Başkent|Madde bütünlüğü, dili, bayrağı, milli marşı ve başkenti düzenler. Para birimi sayılmaz.
3|Anayasa bayrağın şeklinin nerede belirtileceğini söyler?|Kanununda|Cumhurbaşkanlığı kararnamesinde|Yönetmelikte|Meclis kararında|Bayrak, şekli kanununda belirtilen beyaz ay yıldızlı al bayraktır.
10|Vazife şehitlerinin dul ve yetimleri için özel tedbir alınması Anayasanın 10. maddesine göre nasıl değerlendirilir?|Eşitlik ilkesine aykırı sayılmaz|Zümreye imtiyaz sayılır|Yalnız olağanüstü hâlde mümkündür|Mahkeme kararı gerektirir|Çocuklar, yaşlılar, özürlüler, şehitlerin dul ve yetimleri ile malul ve gaziler için alınacak tedbirler eşitliğe aykırı sayılmaz.
10|Kadın erkek eşitliğini hayata geçirme yükümlülüğü Anayasada kime verilmiştir?|Devlete|İşverenlere|Belediyelere|Sendikalara|Devlet, bu eşitliğin yaşama geçmesini sağlamakla yükümlüdür.
50|Çalışma şartları bakımından Anayasanın özel olarak koruduğu kişiler arasında hangisi yoktur?|Kamu görevlileri|Küçükler|Kadınlar|Bedeni veya ruhi yetersizliği olanlar|Özel koruma küçükler, kadınlar ile bedeni ve ruhi yetersizliği olanlar içindir.
51|Sendika kurmak isteyen çalışanlar için Anayasa ne söyler?|Önceden izin gerekmez|Valilik izni gerekir|Mahkeme izni gerekir|Bakanlık onayı gerekir|Çalışanlar ve işverenler önceden izin almaksızın sendika ve üst kuruluş kurabilir.
51|Bir memur sendikaya girmek istemiyor. Anayasaya göre durum nedir?|Üye olmaya zorlanamaz|Üye olmak zorundadır|Yalnız çekilmesi yasaktır|Amirinin görüşüne bağlıdır|Hiç kimse sendikaya üye olmaya veya üyelikten ayrılmaya zorlanamaz.
54|Toplu iş sözleşmesindeki uyuşmazlıkta grev hakkı kime tanınmıştır?|İşçilere|Memurlara|Bütün çalışanlara|İşverenlere|Anayasa grev hakkını işçilere tanır. Memurlar için toplu sözleşme ve hakem kurulu yolu vardır.
54|Grevin yasaklandığı veya ertelemenin bittiği durumda uyuşmazlığı kim çözer?|Yüksek Hakem Kurulu|Kamu Görevlileri Hakem Kurulu|Danıştay|İş mahkemesi|İşçi uyuşmazlığında Yüksek Hakem Kurulu, memur toplu sözleşmesinde Kamu Görevlileri Hakem Kurulu görevlidir.
55|Asgari ücret belirlenirken Anayasaya göre hangileri gözetilir?|Çalışanların geçim şartları ve ülkenin ekonomik durumu|İşverenin kârı ve işin zorluğu|Yalnız enflasyon oranı|Memur aylıkları ve bütçe açığı|Madde iki ölçü sayar: çalışanların geçim şartları ve ülkenin ekonomik durumu.
56|Çevreyi geliştirmek ve kirlenmesini önlemek kimin ödevidir?|Devletin ve vatandaşların|Yalnız Devletin|Yalnız belediyelerin|Yalnız çevre kuruluşlarının|Anayasa bu ödevi Devlete ve vatandaşlara birlikte verir.
59|Spor federasyonlarının disiplin kararlarına karşı hangi yola gidilir?|Zorunlu tahkim|İdare mahkemesi|Danıştay|Bölge idare mahkemesi|Federasyonların yönetim ve disiplin kararlarına karşı yalnız zorunlu tahkime gidilir. Tahkim kararı kesindir, yargıya başvurulamaz.
61|Sosyal güvenlik bakımından özel olarak korunacaklar arasında hangisi sayılmaz?|Öğretmenler|Yaşlılar|Malul ve gaziler|Korunmaya muhtaç çocuklar|Madde şehitlerin dul ve yetimlerini, malul ve gazileri, sakatları, yaşlıları ve korunmaya muhtaç çocukları sayar.
65|Devlet sosyal ve ekonomik görevlerini hangi sınır içinde yerine getirir?|Mali kaynaklarının yeterliliği ölçüsünde|Uluslararası yardımlar ölçüsünde|Hiçbir sınır olmadan|Yalnız olağan dönemlerde|Devlet, öncelikleri gözeterek mali kaynaklarının yeterliliği ölçüsünde bu görevleri yapar.`,
D633: `
4|En fazla kaç Başkan yardımcısı atanabilir?|Beş|Üç|Dört|Altı|Sayı m.4'te üst sınır olarak yazılıdır.
5|Din İşleri Yüksek Kurulunun kaç üyesi ilahiyat fakültesi öğretim üyelerindendir?|Dört|İki|Altı|On iki|Diğer 12 üye 24 aday arasından belirlenir.
5|Din İşleri Yüksek Kurulu üyelerinin görev süresi nedir?|Beş yıl|Üç yıl|Dört yıl|Yedi yıl|Süresi biten üye, yenisi atanıncaya kadar görevde kalır.
5|Hangisi Din İşleri Yüksek Kurulunun görevidir?|Namaz vakitleri ile dinî gün ve geceleri tespit ve ilan etmek|Mushafları mühürlemek|Vekâletle kurban organizasyonlarını denetlemek|Müfettiş raporlarını değerlendirmek|Mushaf mührü Kıraat Kurulunun, kurban denetimi Din Hizmetleri Genel Müdürlüğünün, raporlar Rehberlik ve Teftiş Başkanlığınındır.
6|Hangisi Mushafları İnceleme ve Kıraat Kurulu üyeliğinin şartı değildir?|Müftülük yapmış olmak|Hafız olmak|Dinî yükseköğrenim mezunu olmak|Başkanlıkta en az üç yıl görev yapmak|Ayrıca kıraatte yetkinlik veya tefsirde doktora aranır.
7|Müfettişler teftişi kimin adına yapar?|Başkan adına|Cumhurbaşkanı adına|Rehberlik ve Teftiş Başkanı adına|Genel müdürlük adına|m.7/g: Başkanlığın bütün işleri Başkan adına teftiş edilir.
7|Her türlü ihbar ve şikâyeti değerlendirip birimlere göndermek hangi birimin görevidir?|Basın ve Halkla İlişkiler Müşavirliği|Hukuk Müşavirliği|Özel Kalem Müdürlüğü|Strateji Geliştirme Başkanlığı|m.7/i-3.
7|Manevi danışmanlık hizmetini ceza infaz kurumlarında sunmak hangi birimin görevidir?|Din Hizmetleri Genel Müdürlüğü|Eğitim Hizmetleri Genel Müdürlüğü|İnsan Kaynakları Genel Müdürlüğü|Diyanet Akademisi|m.7/a-3, 7549 sayılı Kanunla değişti.
8|İlçe müftüsü nereye bağlıdır?|İl müftülüğüne|Doğrudan Başkanlığa|Kaymakamlığa|Din Hizmetleri Genel Müdürlüğüne|5442 sayılı İl İdaresi Kanunu hükümleri saklıdır.
9|Hangisi için dinî yükseköğrenim aranmaz, dört yıllık yükseköğrenim yeter?|Yönetim Hizmetleri Genel Müdürü|Rehberlik ve Teftiş Başkanı|İlçe müftüsü|Vaiz|m.9'daki tek istisna budur.
13|Seyahat acentası umreci başına aldığı ücretin ne kadarını teminat verir?|Yarısını|Tamamını|Dörtte birini|Üçte birini|Hacda ücretin tamamı teminat olarak verilir.
1|“Diyanet” kelimesini isim, unvan veya marka olarak kim kullanabilir?|Başkanlık ve onun izin verdiği kuruluşlar|Bütün vakıf ve dernekler|Valilikten izin alan herkes|Ticari şirketler dışındaki herkes|Kanunun 1. maddesindeki korumadır.
5|Din İşleri Yüksek Kurulunda boşalan üyelik kaç gün içinde doldurulur?|30|15|45|60|Yeni üye, yerine geldiği üyenin kalan süresini tamamlar.
5|Din İşleri Yüksek Kurulu Başkanı nasıl belirlenir?|Kurul üyelerince gizli oyla seçilir|Diyanet İşleri Başkanı atar|En yaşlı üye başkan olur|Cumhurbaşkanı doğrudan atar|Seçim salt çoğunlukla yapılır.
6|Mushafları İnceleme ve Kıraat Kurulu üyelerinin görev süresi kaç yıldır?|5|2|3|4|Süresi sona eren yeniden atanabilir. Üyelik için Başkanlıkta en az üç yıl görev yapmış ve hafız olmak da aranır.
6|Onaysız mushafın toplatılması kararına kaç gün veya hafta içinde itiraz edilebilir?|İki hafta|Yedi gün|On gün|Otuz gün|Süre tefhim veya tebliğden başlar, itiraz üzerine verilen karar kesindir.
7|Vekâletle kurban kesimiyle ilgili denetim hangi birimin görevidir?|Din Hizmetleri Genel Müdürlüğü|Hac ve Umre Hizmetleri Genel Müdürlüğü|Rehberlik ve Teftiş Başkanlığı|Yönetim Hizmetleri Genel Müdürlüğü|Hac ve umre organizasyonu ise ayrı genel müdürlüğün işidir.
7|Kur'an kursu öğrencileri için yurt ve pansiyon açmak hangi birimin görevidir?|Eğitim Hizmetleri Genel Müdürlüğü|Din Hizmetleri Genel Müdürlüğü|Yönetim Hizmetleri Genel Müdürlüğü|İnsan Kaynakları Genel Müdürlüğü|Kurs açmak ve yönetmek de aynı birimdedir.
7/A|Diyanet Akademisinin görevi hangisidir?|Personelin mesleki ve hizmet içi eğitimini yürütmek|Başkanlığın dinî yayınlarını hazırlayıp basmak|Dinî soruları cevaplandırıp karara bağlamak|Kur'an kurslarını denetleyip raporlamak|Aday din görevlilerinin mesleki eğitimi de buradadır.
7/A|Eğitim görevlisi kadrolarının en çok yüzde kaçı dinî yüksek öğrenim dışındaki alanlardan olabilir?|10|5|20|25|Sınır madde metninde açıkça belirtilmiştir.
8|İl ve ilçede Diyanet İşleri Başkanlığını kim temsil eder?|Müftü|Mülki amir|Vaiz|Din Hizmetleri Şube Müdürü|Müftü; din hizmetlerini yönetir ve denetler.
10|KPSS puanıyla ilk defa açıktan atamada sözlü sınava boş kadronun en çok kaç katı aday çağrılır?|3|2|4|5|Atama, Başkanlıkça yapılan sözlü sınavdaki başarı sırasına göredir.
11|Hukuk, siyasal, iktisat, işletme mezunlarına ayrılabilecek müfettiş yardımcısı kadrosu oranı nedir?|Yüzde 10'dan az olmamak üzere yüzde 20'ye kadar|Yüzde 5'ten az olmamak üzere yüzde 10'a kadar|Yüzde 20'den az olmamak üzere yüzde 30'a kadar|Alt sınır olmadan yüzde 50'ye kadar|Kalan kadrolar için dinî yükseköğrenim aranır.
11|Müfettiş yardımcılığı giriş sınavında kaç defa başarısız olan bir daha giremez?|İki|Bir|Üç|Sınır yoktur|Rehberlik ve Teftiş Yönetmeliği m.20 aynı kuralı tekrarlar.
11|Diyanet işleri uzman yardımcısı uzmanlığa atanmak için en az kaç yıl çalışmalıdır?|3|2|4|5|Yabancı dil belgesi ve başarılı tez de aranır.
12|Vaizlik kariyer basamaklarının doğru sırası hangisidir?|Vaiz, uzman vaiz, başvaiz|Vaiz, başvaiz, uzman vaiz|Uzman vaiz, vaiz, başvaiz|Aday vaiz, vaiz, cezaevi vaizi|İmam-hatiplikte de üç, müezzin-kayyımlıkta iki basamak vardır.
14|Dinî Yayınlar Döner Sermaye İşletmesinin sermayesi kaç liradır?|20 milyon|5 milyon|10 milyon|50 milyon|Cumhurbaşkanı bu tutarı on katına kadar artırabilir.
15|Başkanın yetki devri nasıl yapılır?|Yazılı olarak ve sınırları belirlenerek|Sözlü olarak ve süresiz|Yalnızca Başkan yardımcılarına|Cumhurbaşkanı onayıyla|Sınırları açıkça belirlenmeyen devir geçerli olmaz.
19|Din Şûrası kararlarının niteliği nedir?|İstişari niteliktedir|Bağlayıcıdır|Danıştay onayıyla bağlayıcı olur|Kanun hükmündedir|Şûra bir danışma organıdır.
21|Din hizmeti yürüten Başkanlık personelinin görev sebebiyle işlediği suçlarda hangi kanun uygulanır?|4483 sayılı Kanun|3628 sayılı Kanun|2547 sayılı Kanun|5018 sayılı Kanun|Bu personel ceza kanunu uygulamasında kamu görevlisi sayılır.
25|Din görevlisinin görevi sırasında bir siyasi partiyi övmesinin sonucu nedir?|Görevine son verilir|Kınama cezası verilir|Görev yeri değiştirilir|Aylıktan kesme cezası verilir|Yermek de aynı yasağın içindedir.
7/A|Diyanet Akademisi hangi merkezlerden oluşur?|Dinî yüksek ihtisas, dinî ihtisas ve eğitim merkezleri|Kur'an kursları ve yurtlar|İl ve ilçe müftülükleri|Yurt dışı din hizmetleri müşavirlikleri|Akademi doğrudan Başkana bağlıdır.
10/A|Diyanet Akademisinde aday din görevlisinin eğitim süresi hangi aralıkta belirlenir?|Altı ay ile üç yıl|Üç ay ile bir yıl|Bir yıl ile dört yıl|Altı ay ile iki yıl|Süre; eğitim durumu, atanılacak pozisyon ve giriş sınavı başarısına göre belirlenir.
11|Müfettiş yardımcısı mesleki yeterlik sınavına girmek için en az kaç yıl fiilen çalışmalıdır?|3|1|2|5|Yeterlikte iki defa başarısız olan unvanını kaybeder, durumuna uygun kadroya atanır.
13|Hac kontenjanının seyahat acentalarına ayrılacak oranını kim belirler?|Cumhurbaşkanı|Diyanet İşleri Başkanı|Bakanlıklararası Hac ve Umre Kurulu|Türkiye Diyanet Vakfı|Hizmet bedelini belirlemek ve teminatı indirmek ise Kurulun yetkisidir.
13|Seyahat acentası, götürdüğü her hacı için Başkanlığa ne kadar teminat verir?|Aldığı ücretin tamamı|Aldığı ücretin yarısı|Aldığı ücretin dörtte biri|Sabit bir tutar|Umrede teminat, alınan ücretin yarısı kadardır.
13|Hac ve Umre Komisyonuna kim başkanlık eder?|Diyanet İşleri Başkanı veya görevlendireceği yardımcısı|Hac ve Umre Hizmetleri Genel Müdürü|I. Hukuk Müşaviri|Türkiye Diyanet Vakfı Genel Müdürü|Komisyonda Hac ve Umre Hizmetleri Genel Müdürü, üç genel müdür ve bir hukuk müşaviri de bulunur.
35|Cami ve mescitler kimin izniyle ibadete açılır?|Diyanet İşleri Başkanlığının|Valiliğin|Belediyenin|Vakıflar Genel Müdürlüğünün|İbadete açılan cami ve mescitleri Başkanlık yönetir.`,
D657: `
125|Görev yerinde alkollü içki içen memura hangi ceza verilir?|Kademe ilerlemesinin durdurulması|Kınama|Aylıktan kesme|Memurluktan çıkarma|m.125/D-a.
125|Resmî aracı özel işinde kullanan memura hangi ceza verilir?|Kınama|Uyarma|Aylıktan kesme|Kademe ilerlemesinin durdurulması|Özel menfaat sağlamak için kullanırsa aylıktan kesme (C-c).
125|Özürsüz ve kesintisiz beş gün göreve gelmeyen memurun cezası nedir?|Kademe ilerlemesinin durdurulması|Aylıktan kesme|Kınama|Memurluktan çıkarma|3-9 gün aralığı m.125/D-b'dedir.
125|İş sahibine hakaret eden memurun cezası nedir?|Kademe ilerlemesinin durdurulması|Uyarma|Aylıktan kesme|Memurluktan çıkarma|Sataşma kınama, hakaret ve tehdit kademe durdurma, fiilî tecavüz çıkarmadır.
125|Belirlenen durum ve sürelerde mal bildiriminde bulunmayan memurun cezası nedir?|Kademe ilerlemesinin durdurulması|Uyarma|Kınama|Aylıktan kesme|m.125/D-j.
125|Yetkisi olmadan basına demeç veren memurun cezası nedir?|Kınama|Uyarma|Aylıktan kesme|Memurluktan çıkarma|m.125/B-m, 2004'te eklendi.
125|Amirine görev sırasında sözle saygısızlık eden memurun cezası nedir?|Aylıktan kesme|Kınama|Uyarma|Kademe ilerlemesinin durdurulması|Hâl ve hareketle saygısızlık ise kınamadır.
126|Yüksek disiplin kurulu çıkarma teklifini reddederse ne olur?|Atamaya yetkili amir 15 gün içinde başka ceza verebilir|Kurul kendisi daha hafif ceza verir|Dosya disiplin amirine 30 gün için döner|Memur hiçbir ceza alamaz|Kurulun ayrı bir ceza tayin yetkisi yoktur.
127|Memurluktan çıkarmayı gerektiren fiil öğrenildikten sonra kovuşturmaya ne kadar sürede başlanmalıdır?|Altı ay|Bir ay|Üç ay|İki yıl|Diğer dört cezada süre bir aydır.
128|Disiplin kurulu, kademe durdurma dosyasını kaç günde karara bağlar?|30|15|45|60|Dosya kurula 15 gün içinde gönderilir.
132|Kademe ilerlemesinin durdurulması cezası alan memur kaç yıl daire başkanı kadrosuna atanamaz?|10|3|5|7|Aylıktan kesmede bu süre 5 yıldır.
135|Kademe ilerlemesinin durdurulması cezasına itiraz nereye yapılır?|Yüksek disiplin kuruluna|Disiplin kuruluna|Valiliğe|Bir üst disiplin amirine|Diğer üç hafif cezada disiplin kuruludur.
138|Hangisi görevden uzaklaştırmaya yetkili değildir?|İlçe müftüsü, sırf birim amiri olduğu için|Bakanlık müfettişi|Vali|Atamaya yetkili amir|m.138 yetkilileri sınırlı sayar; ilçede yetkili kaymakamdır.
145|Disiplin soruşturması nedeniyle görevden uzaklaştırma en çok ne kadar sürer?|3 ay|2 ay|6 ay|1 yıl|Süre sonunda karar yoksa memur göreve başlatılır.
104|Eşi doğum yapan memura isteği üzerine kaç gün babalık izni verilir?|10|5|7|15|Evlilik ve ölümde izin 7 gündür.
3|657 sayılı Kanunun temel ilkeleri hangileridir?|Sınıflandırma, kariyer, liyakat|Eşitlik, tarafsızlık, güvence|Kıdem, sadakat, liyakat|Şeffaflık, kariyer, verimlilik|Kanunun 3. maddesindeki üç ilkedir.
6|Asli memurluğa atanan, yemin belgesini en geç ne zaman imzalar?|Bir ay içinde|On beş gün içinde|Üç ay içinde|Bir yıl içinde|Belge memurun özlük dosyasına konur.
11|Memur, amirinden aldığı emrin konusu suç teşkil ediyorsa ne yapar?|Hiçbir suretle yerine getirmez|Yazılı yenilenirse yerine getirir|Vali onaylarsa yerine getirir|Yerine getirir, amir sorumlu olur|Suç konusu emri yerine getiren kimse sorumluluktan kurtulamaz.
21|Memurun şikâyeti hakkında hangisi doğrudur?|Söz veya yazıyla, silsile izlenerek yapılır|Yalnızca yazılı ve doğrudan Bakana yapılır|Birden fazla memur birlikte yapar|Sendika aracılığıyla yapılır|Şikâyet edilen amir atlanır.
25|Memur hakkında ihbar ve şikâyet garaz nedeniyle uydurma çıkarsa merkezde kamu davasını kim ister?|Memurun bağlı olduğu kurumun en büyük amiri|Memurun bağlı olduğu disiplin kurulunun başkanı|Memurun görev yaptığı ilin valisi|Soruşturmayı yürüten müfettiş|İllerde bu istemi vali yapar. İsteme konu olan Cumhuriyet savcılığıdır.
26|Memurların birlikte ve kasıtlı olarak görevlerine gelmemeleri hangi maddede yasaklanmıştır?|Toplu eylem ve hareketlerde bulunma yasağı|Grev yasağı|Gizli bilgileri açıklama yasağı|Ayrılacağı kuruma karşı görev alma yasağı|Kanunun 26. maddesidir. 27. madde grev kararı almayı ve uygulamayı yasaklar.
29|Hediye alma yasağının kapsamını belirlemeye hangi kurul yetkilidir?|Kamu Görevlileri Etik Kurulu|Yüksek Disiplin Kurulu|Devlet Denetleme Kurulu|Sayıştay Genel Kurulu|Kurul, en az genel müdür seviyesindekilerin aldığı hediyelerin listesini de isteyebilir.
30|Memurun denetimi altındaki bir teşebbüsten menfaat sağlaması hangi yasağa girer?|Denetimindeki teşebbüsten menfaat sağlama yasağı|Hediye alma yasağı|Ticaret yasağı|İkinci görev yasağı|Doğrudan veya aracı eliyle her ne ad altında olursa olsun yasaktır.
31|Memur, görevden ayrıldıktan sonra gizli bilgileri hangi şartla açıklayabilir?|Yetkili bakanın yazılı izniyle|Beş yıl geçince serbestçe|Mahkeme ilamıyla|Son amirinin sözlü izniyle|Yasak görevden ayrıldıktan sonra da sürer.
40|Bir meslek veya sanat okulunu bitirenler kazai rüştle en az kaç yaşında memur olabilir?|15|16|17|18|Genel kural 18 yaşın tamamlanmasıdır.
48|Kasten işlenen bir suçtan hangi mahkûmiyet memurluğa engeldir?|Bir yıl veya daha fazla süreli hapis|Altı ay ve üzeri hapis|Her türlü adli para cezası|İki yıldan fazla hapis|Zimmet, irtikâp, rüşvet gibi sayılan suçlarda süreye bakılmaz.
53|Kurumlar, dolu kadrolarının yüzde kaçı oranında engelli çalıştırmak zorundadır?|3|2|4|5|Oran, yurt dışı teşkilatı hariç toplam dolu kadro sayısına göre hesaplanır.
54|Aday memurluk süresi hangi aralıktadır?|En az bir, en çok iki yıl|En az altı ay, en çok bir yıl|En az iki, en çok üç yıl|Her durumda bir yıl|Adaylık süresi içinde başka kuruma nakil yapılamaz.
56|Adaylık süresinde hangisi tek başına ilişiğin kesilmesini gerektirir?|Aylıktan kesme cezası almak|Bir uyarma cezası almak|Bir kınama cezası almak|Üç gün hastalık izni kullanmak|Uyarma ve kınamada birden fazla ceza aranır.
56|Başarısızlık sebebiyle ilişiği kesilen aday kaç yıl memurluğa alınmaz?|3|1|2|5|Sağlık nedeniyle ilişiği kesilenler bunun dışındadır.
59|Hangisi 59. maddeye göre istisnai memurluktur?|Din İşleri Yüksek Kurulu üyeliği|İl müftülüğü|Başkanlık vaizliği|Müfettiş yardımcılığı|İstisnai memurluğa atamada sınav ve kademe hükümleri uygulanmaz.
62|Aynı yerdeki göreve atanan memur işe ne zaman başlar?|Tebliğ gününü izleyen iş günü|Tebliğden sonra 3 gün içinde|Tebliğden sonra 15 gün içinde|Aybaşında|Başka yere atananlar için tebliğden itibaren 15 gün içinde hareket esastır.
63|Belge ile ispatlı zorlayıcı sebep olmadan süresinde işe başlamayanın sonucu nedir?|Atanması iptal edilir, bir yıl memur olamaz|Atanması iptal edilir, üç yıl memur olamaz|Kınama cezası alır|Başka yere atanır|Zorlayıcı sebep iki ayı aşarsa atama işlemi de iptal edilir.
64|Memurun kademe ilerlemesi için bulunduğu kademede en az ne kadar çalışması gerekir?|Bir yıl|Altı ay|İki yıl|Üç yıl|İlerleyebileceği bir kademe de bulunmalıdır.
64|Son kaç yılda disiplin cezası almayan memura bir kademe ilerlemesi uygulanır?|8|5|6|10|Bir kademe, derece yükselmesinde dikkate alınmak üzere verilir.
68|Ek göstergesi 5300 ve üstü kadrolara 68/B ile atanmada en az kaç yıl hizmet aranır?|12|8|10|15|5300'den az 1 ve 2. derecede 10, 3 ve 4. derecede 8 yıldır.
76|Kurumlar memuru kazanılmış derecesinden en çok kaç derece aşağıdaki kadroya atayabilir?|3|1|2|4|Aynı sınır 74. maddede kurumlar arası nakilde de vardır, orada memurun isteği aranır.
92|İsteğiyle memurluktan çekilenler en çok kaç defa yeniden memurluğa dönebilir?|İki|Bir|Üç|Sınır yoktur|Dönüş, ayrıldıkları sınıfta kazanılmış derecelerine uygun boş kadroya olur.
94|Çekilmek isteyen memur, yerine kimse gelmezse en çok ne kadar bekler?|Bir ay|On beş gün|İki ay|Üç ay|Üstüne haber vererek görevini bırakabilir. Olağanüstü mazeretle çekilenler beklemez.
94|İzinsiz ve mazeretsiz kesintisiz kaç gün göreve gelmeyen memur çekilmiş sayılır?|10|5|7|20|Yazılı müracaat aranmaz.
97|Usulüne uyarak çekilen memur, en erken ne zaman yeniden memurluğa alınabilir?|Altı ay sonra|Üç ay sonra|Bir yıl sonra|Üç yıl sonra|Usulsüz çekilen ve çekilmiş sayılanlar için bir, devir teslim yükümünü yerine getirmeyenler için üç yıldır.
99|Memurların haftalık çalışma süresi genel olarak kaç saattir?|40|37,5|42|45|Cumartesi ve pazar tatil olmak üzere düzenlenir.
102|Hizmeti on yıldan fazla olan memurun yıllık izni kaç gündür?|30|20|25|40|Hizmeti bir yıldan on yıla kadar olanlar için 20 gündür.
103|Birbirini izleyen kaç yılın izni birlikte verilebilir?|İki|Üç|Dört|Verilemez|Cari yıl ile bir önceki yıl hariç, önceki yıllara ait izinler düşer.
104|Memurun kendisinin evlenmesi hâlinde izni kaç gündür?|7|3|5|10|Ana, baba, eş, çocuk ve kardeşin ölümünde de yedi gündür.
104|Mazeret izninin ikinci on günlük kısmı için hangisi doğrudur?|Yıllık izinden düşülür|Aylıksız verilir|Hastalık izninden sayılır|Öğretmenlere de verilir|İlk on günlük mazeret izni yıllık izinden düşülmez.
104|Süt izni, ilk altı ayda günde kaç saattir?|3|1|1,5|2|İkinci altı ayda günde bir buçuk saattir. Saatlerin seçiminde annenin tercihi esastır.
105|Kanser, verem ve akıl hastalığı gibi uzun süreli hastalıkta izin en çok kaç aydır?|18|6|12|24|Diğer hastalıklarda 12 aydır. Her birinde süre bir katına kadar uzatılabilir.
122|Başarı belgesini kaç defa alan memura üstün başarı belgesi verilir?|3|2|4|5|Üstün başarı belgesi alanlara ödül de verilebilir.
125|Özürsüz bir veya iki gün göreve gelmemenin cezası nedir?|Aylıktan kesme|Uyarma|Kınama|Kademe ilerlemesinin durdurulması|3-9 gün kesintisiz gelmemek kademe ilerlemesinin durdurulmasını gerektirir.
125|Özürsüz olarak göreve geç gelmek hangi cezayı gerektirir?|Uyarma|Kınama|Aylıktan kesme|Kademe ilerlemesinin durdurulması|Erken ayrılmak ve görev mahallini terk etmek de uyarmadır.
125|Borçlarını kasten ödemeyip yasal yola başvurulmasına yol açmak hangi cezayı gerektirir?|Kınama|Uyarma|Aylıktan kesme|Memurluktan çıkarma|Verilen emirlere itiraz etmek de kınama sebebidir.
125|Gerçeğe aykırı rapor ve belge düzenlemenin cezası nedir?|Kademe ilerlemesinin durdurulması|Kınama|Aylıktan kesme|Memurluktan çıkarma|Görevle ilgili çıkar sağlamak da aynı cezayı gerektirir.
125|Siyasi partiye giren memurun cezası nedir?|Memurluktan çıkarma|Kınama|Aylıktan kesme|Kademe ilerlemesinin durdurulması|Parti yararına veya zararına fiilen faaliyet ise kademe ilerlemesinin durdurulmasıdır.
125|Özürsüz olarak bir yılda toplam kaç gün göreve gelmemek memurluktan çıkarmayı gerektirir?|20|10|15|30|Günlerin kesintisiz olması gerekmez.
125|Amire, maiyetindekine veya iş sahibine fiilî tecavüzün cezası nedir?|Memurluktan çıkarma|Kınama|Aylıktan kesme|Kademe ilerlemesinin durdurulması|Hakaret veya tehdit ise kademe ilerlemesinin durdurulmasını gerektirir.
125|Aylıktan kesme cezasında kesinti oranı nedir?|Brüt aylığın 1/30'u ile 1/8'i arası|Net aylığın 1/30'u ile 1/8'i arası|Brüt aylığın 1/10'u ile 1/4'ü arası|Net aylığın 1/4'ü ile 1/2'si arası|Son kademedeki memurun kademe cezası yerine uygulanan kesinti 1/4-1/2'dir.
125|Kademe ilerlemesinin durdurulması cezası ne kadar süreyle verilir?|1-3 yıl|6 ay-1 yıl|1-2 yıl|2-5 yıl|Süre fiilin ağırlık derecesine göre belirlenir.
125|Aynı derecede ceza gerektiren ayrı fiillerde kaçıncı uygulamada bir derece ağır ceza verilir?|Üçüncü|İkinci|Dördüncü|Beşinci|Aynı fiilin silinme süresi içinde tekrarında ise ikinci seferde bir derece ağırı verilir.
125|Memurluktan çıkarma ne demektir?|Bir daha memurluğa atanmamak üzere çıkarmaktır|Beş yıl memurluktan uzaklaştırmaktır|Yalnızca bulunduğu kurumdan çıkarmaktır|Emekliliğe sevk etmektir|En ağır disiplin cezasıdır.
126|Kademe ilerlemesinin durdurulması cezası nasıl verilir?|Disiplin kurulu kararından sonra atamaya yetkili amirce|Teftiş raporundan sonra müfettişçe doğrudan|Savunmadan sonra disiplin amirince tek başına|Disiplin kurulunun önerisiyle yüksek disiplin kurulunca|Vali, il disiplin kurulu kararına dayanan hâllerde bu cezayı verir.
126|Memurluktan çıkarma cezasını hangi merci verir?|Yüksek disiplin kurulu|Atamaya yetkili amir|Disiplin kurulu|Disiplin amiri|Amirin bu yoldaki isteği üzerine verir. Kurulun ayrı bir ceza tayinine yetkisi yoktur.
127|Disiplin cezası verme yetkisi, fiilin işlenmesinden kaç yıl sonra zamanaşımına uğrar?|2|1|3|5|Öğrenmeden sonra soruşturmaya başlama süresi ayrıdır: bir ay, çıkarmada altı ay.
129|Çıkarılması istenen memurun yüksek disiplin kurulunda hangi hakkı vardır?|Evrakı incelemek, tanık dinletmek, vekille savunma yapmak|Yalnızca yazılı dilekçe vermek, tanık gösterememek|Kurul üyelerini belirlemek, toplantıyı ertelemek|Evrakı incelemek, ancak vekille temsil edilememek|Kurul, özlük dosyasını inceleyebilir ve bilirkişi de dinleyebilir.
131|Aynı olaydan ceza davası açılması disiplin soruşturmasını nasıl etkiler?|Geciktirmez|Kendiliğinden durdurur|Düşürür|Mahkeme kararına kadar bekletir|Ceza mahkemesinde beraat de disiplin cezasına engel olmaz.
132|Aylıktan kesme cezası ne zaman uygulanır?|Verildiği tarihi izleyen aybaşında|Kesinleşince geriye dönük|Yıl sonunda|Tebliğden 30 gün sonra|Diğer cezalar verildiği tarihten itibaren derhâl uygulanır.
132|Aylıktan kesme cezası alan memur kaç yıl daire başkanlığı gibi kadrolara atanamaz?|5|3|2|10|Kademe ilerlemesinin durdurulmasında bu süre on yıldır.
133|Uyarma ve kınama cezasının özlük dosyasından silinmesi kaç yıl sonra istenebilir?|5|2|3|10|Diğer cezalarda on yıldır. Memurluktan çıkarma silinmez.
137|Görevden uzaklaştırmanın niteliği nedir?|İhtiyati tedbir|Disiplin cezası|Ceza yaptırımı|Yer değiştirme işlemi|Görevi başında kalması sakıncalı görülen memur hakkında alınır.
139|Uzaklaştırılan memur hakkında soruşturmaya en geç kaç iş günü içinde başlanır?|10|3|5|15|Başlatmayan amir hukuki, mali ve cezai sorumluluğa tabidir.
141|Görevden uzaklaştırılan memura aylığının ne kadarı ödenir?|Üçte ikisi|Yarısı|Dörtte üçü|Tamamı|Sosyal hak ve yardımlardan yararlanmaya devam eder.
142|Müfettişin görevden uzaklaştırdığı memurda tedbiri kim kaldırır?|Atamaya yetkili amir|Müfettişin kendisi|Teftiş birimi başkanı|Disiplin kurulu|Soruşturma sonucunda çıkarma veya cezai işlem gerekmiyorsa tedbir derhâl kaldırılır.
145|Ceza kovuşturması sebebiyle uzaklaştırılan memurun durumu ne sıklıkla incelenir?|İki ayda bir|Ayda bir|Üç ayda bir|Altı ayda bir|Disiplin kovuşturması sebebiyle uzaklaştırma ise en çok üç ay sürebilir.
4|657 sayılı Kanunda sayılan istihdam şekilleri arasında hangisi yoktur?|Stajyerler|Sözleşmeli personel|Geçici personel|İşçiler|4. madde dört şekil sayar: memurlar, sözleşmeli personel, geçici personel ve işçiler.
5|657'ye tabi bir kurum beşinci bir istihdam şekliyle personel çalıştırabilir mi?|Hayır, çalıştıramaz|Evet, vali onayıyla|Evet, bir yılı aşmamak üzere|Evet, bütçesi yeterliyse|5. maddeye göre kurumlar dört istihdam şekli dışında personel çalıştıramaz.
7|Bir memurun siyasi partiye üyeliği hakkında hangisi doğrudur?|Hiçbir şekilde üye olamaz|Yönetici olmamak şartıyla üye olabilir|Amirine bildirerek üye olabilir|Yalnız aday memurken üye olamaz|Tarafsızlık ilkesi gereği memurlar siyasi partiye üye olamaz.
10|Amir, yanında çalışan memurdan borç para istiyor. 657'nin 10. maddesine göre durum nedir?|Amir maiyetindeki memurdan borç alamaz|Küçük tutarlarda alabilir|Senet düzenlenirse alabilir|Üst amir izin verirse alabilir|Amir maiyetindeki memurdan özel menfaat isteyemez, hediyesini kabul edemez ve borç alamaz.
12|Memurun kusuruyla idareye verdiği zarar hangi bedel üzerinden ödenir?|Rayiç bedel|Alış bedeli|Defter değeri|Hurda değeri|Zararın rayiç bedel üzerinden ilgili memurca ödenmesi esastır.
12|Küçük bir zarar, memur kabul ederse disiplin amiri kararıyla ödetilebilir. Bunun üst sınırı nedir?|En alt derecenin birinci kademesindeki memurun brüt aylığının yarısı|Memurun kendi net aylığı|En yüksek devlet memuru aylığı|Memurun kendi brüt aylığının dörtte biri|Ölçü zararı veren memurun aylığı değil, en alt derecenin birinci kademesindeki memurun brüt aylığının yarısıdır.
14|Memur mal bildirimini kimler için verir?|Kendisi, eşi ve velayetindeki çocukları|Yalnız kendisi|Kendisi, anne babası ve kardeşleri|Kendisi ve bütün çocukları|Bildirim memurun kendisini, eşini ve velayeti altındaki çocuklarını kapsar. Ergin çocuklar kapsamda değildir.
15|Bir ilçedeki memur, görevi hakkında yerel gazeteye demeç vermek istiyor. İllerde bu bilgiyi kim verebilir?|Vali veya yetkili kılacağı görevli|Her birim amiri|Sendika temsilcisi|Memurun kendisi|Memurlar kamu görevi hakkında basına bilgi veremez. İllerde vali veya onun yetkili kıldığı görevli verir.
16|Göreviyle ilgili araç kendisine teslim edilmiş memur vefat etti. İade yükümlülüğü ne olur?|Mirasçılarına geçer|Ölümle sona erer|Amirine geçer|Sayman tarafından silinir|Resmî belge, araç ve gereci iade zorunluluğu memurun mirasçılarını da kapsar.
68|Derece yükselmesi için memurun derecesinde en az kaç yıl bulunması gerekir?|3|2|4|5|Derecesinde en az 3 yıl, 3. kademesinde de 1 yıl bulunmuş olması ve üst derecede boş kadro gerekir.
68|3 ve 4 üncü dereceli kadrolara 68/B ile atanmak için en az kaç yıl hizmet aranır?|8|6|10|12|Sırayla: ek göstergesi 5300 ve üstü olan 1. derece için 12, altındaki 1 ve 2. derece için 10, 3 ve 4. derece için 8 yıl.
77|Kurumunun muvafakatiyle uluslararası kuruluşta görev alan memura en çok kaç yıl aylıksız izin verilebilir?|21|5|10|15|Uluslararası kuruluşta 21, yabancı memleketin resmî kurumunda 10 yıla kadar izin verilebilir. Bakan onayı üç yılda bir yenilenir.
78|Yetiştirilmek için yurt dışına gönderilen memura ilk olarak en çok ne kadar süre verilir?|2 yıl|6 ay|1 yıl|4 yıl|İki yıla kadar izin verilir, gerekirse en çok bir kat uzatılır.
79|Yurt dışında yetiştirilmek için gönderilen memur, izin bitince yol süresi hariç kaç gün içinde görevine döner?|15|7|10|30|Bu memur kadrosunda kalır ve izin bitiminde yol süresi hariç 15 gün içinde görevine döner.
83|Memurken muvazzaf askerliğe giden kişi terhisten sonra kaç gün içinde kurumuna başvurmalıdır?|30|10|15|60|Memur terhisten itibaren 30 gün içinde başvurur, kurum da en geç 30 gün içinde onu göreve başlatır.
86|Bir görevin memur eliyle vekâleten yürütülmesinde asıl olan nedir?|Aylıksız vekâlet|Aylıklı vekâlet|Açıktan vekil atama|Asilin aylığını paylaşma|Memurlar eliyle yürütülen vekâlette aylıksız vekâlet asıldır.
86|Hangi boş kadroya 86. maddeye göre açıktan vekil atanabilir?|İmam-hatiplik|Şube müdürlüğü|Müfettişlik|Daire başkanlığı|Vaizlik, Kur'an kursu öğreticiliği, imam-hatiplik ve müezzin-kayyımlık, açıktan vekil atanabilecek kadrolar arasında sayılır.
90|Bir memura hem vekâlet görevi hem ders görevi birlikte verilebilir mi?|Hayır, bu görevlerden ancak biri verilebilir|Evet, amiri uygun görürse|Evet, toplam ücret sınırını aşmazsa|Evet, farklı kurumlardaysa|Vekâlet, ikinci görev ve ders görevinden ancak biri verilir. Öğretmenlerin idari görevi istisnadır.
91|Kadrosu kaldırılan memur en geç ne kadar sürede kurumunda uygun bir kadroya atanır?|6 ay|1 ay|3 ay|1 yıl|En geç altı ay içinde niteliğine uygun kadroya atanır. Bu sırada eski kadrosunun mali haklarını almaya devam eder.
122|İlçede görevli memura başarı belgesini kim verebilir?|Kaymakam|İlçe müftüsü|Belediye başkanı|Disiplin kurulu|Merkezde bakan, illerde vali, ilçelerde kaymakam verebilir.
122|Üstün başarı belgesi alan memura verilebilecek ödülün üst sınırı nedir?|En yüksek devlet memuru aylığının yüzde 200'ü|Kendi aylığının yüzde 50'si|Asgari ücretin üç katı|En yüksek devlet memuru aylığının yüzde 100'ü|Ödül, ek gösterge dâhil en yüksek devlet memuru aylığının yüzde 200'üne kadar olabilir.
122|Bir mali yılda ödül verileceklerin sayısı genel kural olarak dolu kadronun ne kadarını geçemez?|Binde onunu|Yüzde onunu|Binde birini|Yüzde beşini|Genel sınır binde ondur. Kanunda sayılan bazı büyük kurumlarda binde yirmidir.`,
D4483: `
3|Bir memur suçu işledikten sonra başka ile atandı. İzni hangi merci verir?|Suç tarihindeki göreve göre belirlenen merci|Yeni görev yerinin valisi|Cumhuriyet başsavcılığı|Memurun seçtiği merci|Yetkide suç tarihindeki görev esas alınır.
3|İlçe memuru ile il müftü yardımcısı aynı suça birlikte katıldı. İzin kimden istenir?|Üst memurun bağlı olduğu merciden|Her biri için ayrı ayrı kendi merciinden|Kaymakamdan|Danıştaydan|İştirakte üst memurun mercii esas alınır.
4|İzin istenirken savcı hangi işlemi yapamaz?|Memurun ifadesini almak|Kaybolabilecek delili tespit etmek|Evrak örneğini göndermek|İzin istemek|m.4: ifadeye başvurulmaz.
4|Adsız ama sağlam belgelerle desteklenmiş ihbar için ne yapılır?|İşleme konur|Mutlaka reddedilir|Önce ihbarcı bulunur|Valiye bildirilir, işlem yapılmaz|Belgeler sıhhati şüphesizse kimlik ve adres şartı aranmaz.
5|Hangisi başka bir merciin ön incelemesinde görevlendirilemez?|Hâkim|Müfettiş|Üst konumdaki memur|Başka kurumun denetim elemanı|Yargı mensupları, yargıda çalışanlar ve askerler görevlendirilemez.
7|Ön inceleme dâhil, uzatmayla birlikte izin kararı en çok kaç günde verilir?|45|30|60|90|30 gün, bir defa en çok 15 gün uzatma.
8|Soruşturmada fiilin hukuki niteliği zimmetten güveni kötüye kullanmaya döndü. Ne gerekir?|Yeni izin gerekmez|Yeniden izin alınır|Dosya ön incelemeye döner|Danıştaya sorulur|Tamamen ayrı bir fiil çıksaydı yeni izin gerekirdi.
9|İzin verilmemesi kararına kim itiraz edebilir?|Cumhuriyet başsavcılığı veya şikâyetçi|Yalnızca memur|Yalnızca valilik|Ön incelemeyi yapan müfettiş|İzin verilmesine ise memur itiraz eder.
9|İtiraz en geç ne kadar sürede karara bağlanır?|Üç ay|Bir ay|Altı ay|45 gün|Karar kesindir.
2|4483 sayılı Kanun hangi suçları kapsar?|Görev sebebiyle işlenen suçları|Memurun işlediği bütün suçları|Yalnızca zimmet ve rüşveti|Görev sırasında işlenen her suçu|Suçun görev sırasında değil, görev sebebiyle işlenmiş olması aranır.
2|Hangisinde 4483'e göre izin aranmaz?|Ağır cezayı gerektiren suçüstü hâli|Görevi kötüye kullanma|Görevin gereklerine aykırı işlem|Denetim görevinin ihmali|Bu hâlde genel hükümlere göre soruşturma yapılır.
3|Kaymakam hakkında soruşturma iznini kim verir?|Vali|İçişleri Bakanı|Bölge idare mahkemesi|Cumhuriyet başsavcısı|İlçede görevli diğer memurlar için izin mercii kaymakamdır.
3|Bölge düzeyinde görevli memurun iznini kim verir?|Görev yaptığı ilin valisi|İçişleri Bakanı|Bağlı olduğu bakanlığın bakanı|Bölge müdürü|Yer, görevin yapıldığı ildir.
3|İlçe belediye başkanı hakkında izin mercii kimdir?|İçişleri Bakanı|Vali|Kaymakam|Danıştay|Büyükşehir ve il belediye başkanları için de aynıdır.
4|İhbarcının kimliği hakkında hangisi doğrudur?|Gizli tutulur|Memura hemen bildirilir|İlan edilir|Yalnızca basına kapalıdır|Kurallara uymayan ihbar işleme konulmaz ve durum bildirilir.
5|Sonuçlanmış ön inceleme varken aynı konuda yeni inceleme hangi şartla açılır?|Sonucu etkileyecek yeni belge sunulursa|Aradan iki yıl geçerse|İhbarı başka bir kişi yaparsa|Memur başka bir ile atanırsa|Belge olmadan yapılan yeni ihbar ve şikâyet işleme konmaz.
5|Ön incelemeye birden fazla kişi verilirse ne yapılır?|İçlerinden biri başkan olarak belirlenir|Raporu en kıdemsizi yazar|Her biri ayrı izin kararı verir|Başkanı savcı seçer|Başkanı izin mercii belirler.
6|İnceleme heyetinde farklı görüş varsa ne yapılır?|Raporda gerekçesiyle ayrı ayrı belirtilir|Rapor geçersiz sayılır|Yeni heyet kurulur|Yalnızca çoğunluk görüşü yazılır|Yetkili merci izin verme veya vermeme kararını da gerekçeli verir.
7|İzin kararı için tanınan uzatma en çok kaç gündür?|15|10|20|30|Asıl süre, suçun öğrenilmesinden itibaren ön inceleme dâhil otuz gündür.
8|Soruşturmada izin verilenden ayrı yeni bir fiil ortaya çıkarsa ne yapılır?|Yeni fiil için yeniden izin alınır|Aynı izinle devam edilir|Soruşturma düşer|Yalnızca savcı kararı yeterlidir|Aynı olayın yalnızca hukuki niteliği değişirse yeni izin gerekmez.
9|İzin kararına itiraz süresi, tebliğden itibaren kaç gündür?|10|7|15|30|İtiraza bakan mercilerin verdiği karar kesindir.
10|Ast memur ile üst memur aynı fiile iştirak ederse hangi mahkemede yargılanırlar?|Üst memurun tabi olduğu mahkemede|Ast memurun tabi olduğu mahkemede|Ayrı ayrı mahkemelerde|Yargıtay ceza dairesinde|İşin birlikte görülmesini sağlayan kuraldır.
14|Vekâleten görev yapan memur hangi usule tabidir?|Asıl memurun usulüne|Kendi kadrosunun usulüne|Genel hükümlere|Sözleşmeli personel usulüne|Ölçü, yürütülen görevdir.
15|İhbarın garaz veya uydurma isnat amacı taşıdığı anlaşılırsa ne olur?|Cumhuriyet savcılığınca resen soruşturulur|İhbarcıya disiplin cezası verilir|Dosya kaldırılır, işlem yapılmaz|Yalnızca tazminat istenebilir|Memurun genel hükümlere göre tazminat davası hakkı da saklıdır.`,
TCK: `
24|Amirinin konusu suç olan emrini bilerek yerine getiren memur için ne söylenir?|Emri verenle birlikte sorumlu olur|Hiç sorumlu olmaz|Yalnızca disiplin cezası alır|Emir yazılıysa sorumlu olmaz|TCK m.24/3, Anayasa m.137 ve 657 m.11 aynı yöndedir.
247|Zimmet, açığa çıkmasını önleyecek hileyle işlenirse ne olur?|Ceza yarı oranında artar|Ceza üçte bir artar|Suç dolandırıcılığa döner|Ceza değişmez|m.247/2, nitelikli zimmet.
248|Zimmete geçirilen mal soruşturma başlamadan aynen iade edilirse indirim ne kadardır?|Üçte iki|Yarı|Üçte bir|Ceza verilmez|Kovuşturmadan önce yarı, hükümden önce üçte bir.
250|Görevli, zorunlu olmayan bir “harç” olduğunu söyleyip vatandaşı kandırarak para aldı. Suç hangisidir?|İkna suretiyle irtikâp|Rüşvet|Zimmet|Görevi kötüye kullanma|Hileyle ikna m.250/2'dedir. Rüşvette iki taraf anlaşır.
251|Denetim elemanı zimmeti fark edip kasten göz yumdu. Sorumluluğu nedir?|Zimmetin müşterek faili|Yalnızca disiplin sorumluluğu|Yardım eden|Görevi ihmal|İhmal ederek imkân sağlasaydı 3 ay-3 yıl hapis (m.251/2).
252|Rüşvet teklifini görevli kabul etmezse teklif edenin cezası nasıl belirlenir?|Yarı oranında indirilir|Ceza verilmez|Aynen uygulanır|Üçte bir indirilir|m.252/4.
257|Hangisi görevi kötüye kullanmanın oluşması için aranır?|Mağduriyet, kamu zararı veya haksız menfaat|Mutlaka para alınması|Cebir kullanılması|Fiilin başka bir suçu da oluşturması|m.257 tali niteliktedir; fiil ayrıca suçsa o hüküm uygulanır.
258|Emekli olduktan sonra gizli belgeyi açıklayan eski memur için ne söylenir?|Aynı ceza verilir|Suç oluşmaz|Ceza yarıya iner|Yalnızca tazminat öder|m.258/2.
267|Şikâyet dilekçesinde bir imama işlemediğini bildiği hırsızlığı isnat eden kişi hangi suçu işler?|İftira|Suç uydurma|Hakaret|Yalan tanıklık|Belirli bir kişi hedef alındığı için m.267.
272|Yemin ettirmeye yetkili kurul önünde yalan tanıklığın cezası nedir?|1-3 yıl|4 ay-1 yıl|2-4 yıl|6 ay-2 yıl|Yetkili ama yeminsiz dinleyen kişi önünde 4 ay-1 yıl.
281|Müfettiş, incelediği suçun delilini yok etti. Ceza nasıl etkilenir?|Yarı oranında artırılır|Üçte bir indirilir|Değişmez|İki katına çıkar|m.281/2: kamu görevlisi göreviyle bağlantılı işlerse.
6|TCK uygulamasında “gece vakti” nasıl tanımlanır?|Güneş battıktan bir saat sonra başlar, doğmadan bir saat önce biter|Güneş batınca başlar, doğunca biter|Saat 20.00'de başlar, 06.00'da biter|Güneş battıktan iki saat sonra başlar, doğunca biter|Tanım 6. maddededir.
6|“Yargı görevi yapan” deyimine hangisi de girer?|Avukatlar|Noterler|Arabulucular|Bilirkişiler|Yüksek mahkeme ve adli, idari mahkeme üyeleri, hâkimler ve savcılar da tanım içindedir.
7|Suçtan sonra yürürlüğe giren kanun failin lehineyse hangisi uygulanır?|Lehe olan kanun|Suç tarihindeki kanun|Hüküm tarihindeki kanun|Hâkimin seçtiği kanun|Süreli kanunlar, yürürlükte oldukları sürede işlenen suçlarda uygulanmaya devam eder.
9|Türkiye'de suç işleyen kişi hakkında yabancı ülkede hüküm verilmişse ne olur?|Türkiye'de yeniden yargılanır|Bir daha yargılanamaz|Yalnızca para cezası verilir|Yabancı hüküm aynen infaz edilir|Yabancı ülkede çekilen ceza mahsup edilir.
10|Yabancı ülkede Türkiye adına görev üstlenip bu görevden dolayı suç işleyen kişi yabancı ülkede mahkûm olursa ne olur?|Türkiye'de yeniden yargılanır|Türkiye'de yargılanamaz|Yalnızca disiplin cezası alır|Adalet Bakanının istemi aranır|Yurt dışındaki din görevlileri için de önemli bir kuraldır.
20|Tüzel kişiler hakkında hangisi doğrudur?|Ceza verilemez, kanundaki güvenlik tedbiri uygulanabilir|Hapis cezası verilemez, adli para cezası verilebilir|Ceza da güvenlik tedbiri de uygulanamaz|Ceza verilir, yöneticisi infaz eder|Ceza sorumluluğu şahsidir, kimse başkasının fiilinden sorumlu tutulamaz.
21|Neticenin gerçekleşebileceğini öngörüp fiili işlemek nasıl adlandırılır?|Olası kast|Doğrudan kast|Bilinçli taksir|Basit taksir|Müebbet dışındaki cezalarda ceza üçte birden yarısına kadar indirilir.
22|Neticeyi öngörüp istememesine karşın netice meydana gelirse hangisi vardır?|Bilinçli taksir|Olası kast|Basit taksir|Kaza|Taksirli suçun cezası üçte birden yarısına kadar artırılır.
25|Meşru savunmada bulunan kişi hakkında ne karar verilir?|Ceza verilmez|Ceza yarı oranında indirilir|Ceza ertelenir|Yalnızca para cezası verilir|Saldırı haksız, gerçekleşen, gerçekleşmesi veya tekrarı muhakkak olmalı; savunma orantılı olmalıdır.
27|Meşru savunmada sınır, mazur görülebilecek heyecan, korku veya telaşla aşılırsa ne olur?|Ceza verilmez|Ceza üçte bir indirilir|Taksirden ceza verilir|Haksız tahrik uygulanır|Hukuka uygunluk sebebinde sınır taksirle aşılırsa, taksirli hâli suçsa indirimli ceza vardır.
29|Haksız tahrikte müebbet dışındaki cezalarda indirim oranı nedir?|Dörtte birden dörtte üçe kadar|Üçte birden yarıya kadar|Altıda bire kadar|Yarıdan üçte ikiye kadar|Haksız fiilin meydana getirdiği hiddet veya şiddetli elem aranır.
31|Fiili işlediği sırada kaç yaşını doldurmamış çocukların ceza sorumluluğu yoktur?|12|10|14|15|Bu çocuklara özgü güvenlik tedbirleri uygulanabilir.
34|İradesiyle aldığı alkolün etkisinde suç işleyen kişinin durumu nedir?|Ceza sorumluluğu tamdır|Cezası yarıya indirilir|Ceza verilmez|Yalnızca tedavi uygulanır|İrade dışı alınan alkolde koşulları varsa ceza verilmez.
35|Teşebbüste müebbet dışındaki cezalarda indirim oranı nedir?|Dörtte birden dörtte üçe kadar|Altıda birden üçte bire kadar|Üçte birden yarıya kadar|Sabit olarak yarısı|Zarar veya tehlikenin ağırlığı dikkate alınır.
36|Fail icra hareketlerinden gönüllü vazgeçerse ne olur?|Teşebbüsten cezalandırılmaz|Cezası yarıya indirilir|Teşebbüsten cezalandırılır|Dava ertelenir|Tamamlanan kısım başlı başına suç oluşturuyorsa yalnızca o suçtan ceza verilir.
38|Suç işlemeye azmettiren kişi nasıl cezalandırılır?|İşlenen suçun cezasıyla|İşlenen suçun cezasının yarısıyla|Yardım eden gibi|Yalnızca para cezasıyla|Üstsoy ve altsoy ilişkisinden doğan nüfuzla azmettirmede ceza artırılır.
40|Kamu görevlisi olmayan kişi, özgü bir suça katılırsa nasıl sorumlu olur?|Azmettiren veya yardım eden olarak|Müşterek fail olarak|Hiç sorumlu olmaz|Dolaylı fail olarak|Özgü suçta fail ancak özel faillik niteliğini taşıyan kişi olabilir.
43|Zincirleme suçta ceza ne kadar artırılır?|Dörtte birden dörtte üçe kadar|Altıda birden üçte bire kadar|Üçte birden yarıya kadar|Bir katına kadar|Aynı suç işleme kararıyla, değişik zamanlarda, aynı kişiye karşı aynı suç birden çok işlenmelidir.
44|Tek fiille birden fazla farklı suç oluşturan kişi nasıl cezalandırılır?|En ağır cezayı gerektiren suçtan|Bütün suçlardan ayrı ayrı|En hafif cezayı gerektiren suçtan|Cezaların ortalamasıyla|Kurum “fikrî içtima” olarak adlandırılır.
49|Kısa süreli hapis cezası en çok ne kadardır?|1 yıl|6 ay|2 yıl|3 ay|Süreli hapis, kanunda aksi yazılmadıkça bir aydan az, yirmi yıldan fazla olamaz.
51|Yetişkin bir failin hapis cezası en çok kaç yılsa ertelenebilir?|2|1|3|5|18 yaşını doldurmamış ve 65 yaşını bitirmiş olanlarda sınır üç yıldır.
51|Cezası ertelenen hükümlünün denetim süresi hangi aralıktadır?|1-3 yıl|6 ay-1 yıl|2-5 yıl|3-5 yıl|Alt sınır, mahkûm olunan ceza süresinden az olamaz.
52|Adli para cezasında gün sayısı, aksi yazılı değilse, hangi aralıktadır?|5-730|1-365|10-500|30-1000|Bir gün karşılığı 100-500 lira arasında takdir edilir.
53|Kasten suçtan hapse mahkûm olan kişi, hak yoksunluğuna ne zamana kadar tabidir?|İnfaz tamamlanıncaya kadar|Hüküm kesinleşinceye kadar|Ömür boyu|İnfazdan sonra beş yıl daha|Kısa süreli hapsi ertelenenlere ve 18 yaşını doldurmamış olanlara uygulanmaz.
58|Beş yıldan fazla hapis cezasında tekerrür için infazdan sonra kaç yıl geçmemiş olmalıdır?|5|3|2|10|Beş yıl veya daha az hapis ile adli para cezasında süre üç yıldır.
62|Takdiri indirimde müebbet dışındaki cezalar en çok ne kadar indirilir?|Altıda bir|Üçte bir|Dörtte bir|Yarı|Failin geçmişi, fiilden sonraki ve yargılamadaki pişmanlığı gözetilir.
64|Sanığın ölümü hâlinde ne karar verilir?|Kamu davası düşer|Beraat kararı verilir|Mirasçılara karşı sürer|Dava durur|Müsadereye tabi eşya için davaya devam edilebilir.
65|Özel affın genel aftan farkı nedir?|Hak yoksunlukları etkisini sürdürür|Cezayı bütün sonuçlarıyla kaldırır|Kamu davasını düşürür|Mahkûmiyeti silinmiş sayar|Genel afta dava düşer, cezalar bütün neticeleriyle ortadan kalkar.
66|Beş yıldan fazla olmayan hapis cezasını gerektiren suçta dava zamanaşımı kaç yıldır?|8|5|10|15|Beş yıldan fazla, yirmi yıldan az hapiste süre on beş yıldır.
67|Soruşturma izne bağlıysa izin alınana kadar dava zamanaşımı ne olur?|Durur|Kesilir|İşlemeye devam eder|Yarıya iner|4483 izni bu durumun tipik örneğidir. İddianame düzenlenmesi ise süreyi keser.
67|Dava zamanaşımı kesilirse süre en çok ne kadar uzar?|Yarısına kadar|Bir katına kadar|Üçte birine kadar|Sınırsız|Birden fazla kesen sebep varsa süre son kesmeden başlar.
73|Şikâyete bağlı suçta şikâyet süresi kaç aydır?|6|3|9|12|Fiilin ve failin öğrenilmesinden başlar.
247|Zimmetin basit hâlinin cezası nedir?|5-12 yıl hapis|2-5 yıl hapis|3-8 yıl hapis|4-10 yıl hapis|Hileli davranışla açığa çıkmaması sağlanırsa ceza yarı oranında artırılır.
247|Zimmet, malın geçici kullanılıp iade edilmesi için işlenmişse ceza ne kadar indirilebilir?|Yarı oranına kadar|Üçte iki oranında|Dörtte bir oranında|İndirim yapılamaz|Kullanma zimmeti, iradeyle geri verme kastını gerektirir.
248|Etkin pişmanlık, soruşturma başladıktan sonra kovuşturmadan önce gösterilirse zimmette indirim nedir?|Yarı|Üçte iki|Üçte bir|Dörtte üç|Soruşturmadan önce üçte iki, hükümden önce üçte bir indirilir.
250|İcbar suretiyle irtikâpta hangisi vardır?|Nüfuzun kötüye kullanılmasıyla zorlama|Hileyle inandırma|Mağdurun hatasından yararlanma|Karşılıklı özgür anlaşma|Cezası 5-10 yıldır. Özgür iradeyle anlaşma olursa rüşvet söz konusudur.
250|İrtikâp, kişinin hatasından yararlanılarak işlenirse cezası nedir?|1-3 yıl hapis|3-5 yıl hapis|5-10 yıl hapis|6 ay-2 yıl hapis|İkna yoluyla irtikâpta 3-5 yıl, icbarda 5-10 yıldır.
251|Zimmete denetim görevini ihmal ederek imkân sağlayan görevlinin cezası nedir?|3 ay-3 yıl hapis|1-5 yıl hapis|Zimmetin cezasının yarısı|Yalnızca disiplin cezası|Kasten göz yummada ise görevli müşterek fail olur.
252|Rüşvet konusunda anlaşmaya varılmış ama menfaat henüz verilmemişse ne olur?|Suç tamamlanmış gibi ceza verilir|Teşebbüsten ceza verilir|Ceza yarıya indirilir|Suç oluşmaz|Teklif veya talebin karşı tarafça kabul edilmemesinde ceza yarı indirilir.
252|Rüşvet suçunda aracılık eden kişinin sorumluluğu nedir?|Müşterek fail olarak cezalandırılır|Yardım eden olarak cezalandırılır|Kamu görevlisi değilse cezalandırılmaz|Yalnızca tanık sayılır|Kamu görevlisi olup olmadığına bakılmaz.
254|Rüşvet alan, durum resmî makamlarca öğrenilmeden aldığını soruşturmaya yetkili makamlara aynen teslim ederse ne olur?|Rüşvetten ceza verilmez|Ceza üçte iki indirilir|Ceza yarı indirilir|Ceza ertelenir|Rüşvet veren veya anlaşan kişi için de öğrenilmeden önce haber verme cezasızlık sağlar.
255|Kamu görevlisi üzerinde nüfuzu olduğunu söyleyip iş gördürme vaadiyle menfaat sağlamak hangi suçtur?|Nüfuz ticareti|Rüşvet|İrtikâp|Görevi kötüye kullanma|Failin kamu görevlisi olması zorunlu değildir, olması cezayı artırır.
259|Yürüttüğü görevin sağladığı nüfuzdan yararlanarak mal veya hizmet satmaya çalışan görevlinin suçu nedir?|Kamu görevlisinin ticareti|Nüfuz ticareti|İkna suretiyle irtikâp|Görevin yapılmaması|Cezası altı aya kadar hapis veya adli para cezasıdır.
260|Kamu görevinin toplu terkinde ceza verilmemesi için görevli sayısı en çok kaç olmalıdır?|3|2|5|10|Görevi mesleki veya sosyal haklar için, hizmeti aksatmayacak ölçüde bırakmada ceza indirilebilir veya verilmeyebilir.
266|Görevi gereği elinde bulunan aracı suçta kullanan kamu görevlisinin cezası ne kadar artar?|Üçte bir|Yarı|Dörtte bir|İki kat|Suçun kanuni tanımında kamu görevlisi sıfatı aranmamış olmalıdır.
268|Kendi suçunun soruşturulmasını engellemek için başkasının kimliğini kullanan hangi hükme göre cezalandırılır?|İftira|Resmî belgede sahtecilik|Dolandırıcılık|Suç üstlenme|Maddede iftira suçuna ilişkin hükümlere gönderme vardır.
269|İftira eden, mağdur hakkında soruşturma başlamadan dönerse ceza ne kadar indirilir?|Beşte dört|Dörtte üç|Üçte iki|Yarı|Dönme geciktikçe indirim azalır.
270|Gerçeğe aykırı olarak suç üstlenmenin cezası en çok ne kadardır?|2 yıl hapis|1 yıl hapis|3 yıl hapis|5 yıl hapis|Üstsoy, altsoy, eş veya kardeşi kurtarmak için işlenmişse ceza dörtte üç indirilebilir veya kaldırılabilir.
271|İşlenmediğini bildiği suçu yetkili makama işlenmiş gibi bildirmek hangi suçtur?|Suç uydurma|İftira|Suç üstlenme|Yalan tanıklık|İftirada belirli bir kişiye isnat vardır, burada yoktur.
276|Gerçeğe aykırı mütalaada bulunan bilirkişinin cezası nedir?|3-7 yıl hapis|1-3 yıl hapis|2-4 yıl hapis|6 ay-2 yıl hapis|Yetkili kişi veya kurulun görevlendirdiği bilirkişi de kapsamdadır.
279|Göreviyle bağlantılı öğrendiği kamusal suçu bildirmeyen kamu görevlisinin cezası nedir?|6 ay-2 yıl hapis|3 ay-1 yıl hapis|1-3 yıl hapis|Yalnızca adli para cezası|Adli kolluk görevlisi için ceza yarı oranında artırılır.
283|Suçluyu kayırma, kimin tarafından işlenirse ceza verilmez?|Üstsoy, altsoy, eş, kardeş veya diğer suç ortağı|Yalnızca eşi, başka hiçbir yakını değil|Suçu görevi nedeniyle öğrenen kamu görevlisi|İşvereni, iş arkadaşı veya komşusu|Suç kamu görevlisince göreviyle bağlantılı işlenirse ceza yarı artar.
285|Soruşturmanın gizliliğini alenen ihlalin cezası nedir?|1-3 yıl hapis veya adli para cezası|6 aya kadar hapis|3-5 yıl hapis|Yalnızca adli para cezası|Suç kamu görevlisince görevinin kolaylığından yararlanılarak işlenirse ceza artırılır.
258|Göreve ilişkin sırrı açıklayan kamu görevlisine verilecek hapis cezası ne kadardır?|1 yıldan 4 yıla kadar|3 aydan 1 yıla kadar|6 aydan 2 yıla kadar|2 yıldan 5 yıla kadar|Gizli kalması gereken belge, karar ve emirleri açıklayan kamu görevlisinin cezası bir yıldan dört yıla kadar hapistir.
260|Yüz görevli, hakları için hizmeti aksatmadan kısa süre iş yavaşlattı. TCK m.260'a göre ne olabilir?|Ceza indirilebilir veya hiç verilmeyebilir|Ceza yarı oranında artırılır|Fiil görevi kötüye kullanmaya dönüşür|Ceza zorunlu olarak ertelenir|Meslekî ve sosyal haklar için, hizmeti aksatmayan geçici ve kısa süreli iş bırakmada hâkime bu takdir tanınmıştır.
261|Bir görevli, kanuna aykırı olduğunu bilerek birinin tarlasına zorla el koydu ama bedelini ödedi. Hangisi doğrudur?|Bedel ödenmesi suçu ortadan kaldırmaz|Bedel ödendiği için suç oluşmaz|Yalnız disiplin cezası verilir|Yalnız taşınır mallarda suç oluşur|Kişinin malı üzerinde zorla usulsüz tasarruf, karşılığı ödense bile suçtur.
262|Görevden ayrılması kendisine bildirildiği hâlde görevi sürdüren kişi hangi suçu işler?|Kamu görevinin usulsüz olarak üstlenilmesi|Görevi kötüye kullanma|Kamu görevlisinin ticareti|Kamu görevinin terki|Kanuna aykırı olarak kamu görevi yapmaya kalkışan ve terk emrine rağmen göreve devam eden bu suçu işler.
264|Yetkisi olmadan resmî elbise giyip bu kolaylıkla başka bir suç işleyen kişinin 264'teki cezası ne olur?|Üçte bir artırılır|Yarı oranında artırılır|İki katına çıkar|Değişmez|Elbisenin sağladığı kolaylıktan yararlanarak suç işlenirse bu fiilin cezası üçte bir artırılır.
265|Denetim yapan müfettişi engellemek için ona tehditte bulunan kişinin suçu nedir?|Görevi yaptırmamak için direnme|Görevi kötüye kullanma|Suçu bildirmeme|Kamu görevinin usulsüz üstlenilmesi|Kamu görevlisine görevini yaptırmamak amacıyla cebir veya tehdit kullanmak direnme suçudur, temel ceza altı aydan üç yıla kadar hapistir.
265|Görevi yaptırmamak için direnme suçu silahla işlenirse ceza ne kadar artar?|Yarı oranında|Üçte bir|Bir kat|Altıda bir|Kişinin kendini tanınmaz hâle koyması veya birden fazla kişiyle işlenmesi üçte bir, silah kullanılması yarı oranında artırır.
266|266. maddedeki artırım hangi durumda uygulanmaz?|Suçun tanımında kamu görevlisi olmak zaten gözetilmişse|Araç kuruma aitse|Suç mesai içinde işlenmişse|Görevli kıdemli ise|Kamu görevlisi sıfatı suçun tanımında zaten hesaba katılmışsa ayrıca artırım yapılmaz.`,
CMK: `
2|Kolluğun şüpheliyi suçla ilgili dinlemesine ne denir?|İfade alma|Sorgu|Tanıklık|Keşif|Sorguyu hâkim veya mahkeme yapar.
45|Hangisi akrabalık nedeniyle tanıklıktan çekinemez?|Sanığın amcasının oğlu|Sanığın boşandığı eşi|Sanığın nişanlısı|Sanığın amcası|Amca üçüncü, amcaoğlu dördüncü derece kan hısmıdır; sınır üçüncü derecedir.
50|Kaç yaşını doldurmamış tanık yeminsiz dinlenir?|15|12|16|18|m.50/1-a.
63|Hangi konu için bilirkişi atanamaz?|Fiilin hangi suçu oluşturduğu|İmzanın kime ait olduğu|Binanın değerinin ne olduğu|Muhasebe kayıtlarının tutarlılığı|Hukuki nitelendirme hâkimin işidir (m.63, m.67/3).
119|Gecikmesinde sakınca varken konutta aramaya kim yazılı emir verebilir?|Cumhuriyet savcısı|Kolluk amiri|Kaymakam|Vali|Kolluk amirinin emri konut, işyeri ve kapalı alanda yetmez.
148|Şüphelinin aynı olayla ilgili ikinci kez ifadesini kim alabilir?|Yalnızca Cumhuriyet savcısı|Kolluk amiri|Herhangi bir kolluk görevlisi|Müfettiş|m.148/5.
149|Soruşturmada ifade alınırken en çok kaç avukat bulunabilir?|Üç|Bir|İki|Sınır yoktur|m.149/2.
170|Aşağıdaki eşleştirmelerden hangisi doğrudur?|İddianame için yeterli şüphe|Tutuklama için makul şüphe|Arama için kuvvetli şüphe|İddianame için basit şüphe|Arama makul, tutuklama kuvvetli şüphe ister.
174|Mahkeme iddianameyi en geç kaç günde iade edebilir?|15|7|10|30|Süre geçerse iddianame kabul edilmiş sayılır.
231|Güncel metne göre HAGB kararına karşı hangi kanun yolu açıktır?|İstinaf|Yalnızca itiraz|Yalnızca temyiz|Kanun yolu kapalıdır|m.231/12. Eski kaynaklarda “itiraz” yazar.
231|HAGB'de yetişkin sanık kaç yıl denetim süresine tabi tutulur?|Beş|Üç|İki|Yedi|m.231/8. Bu sürede dava zamanaşımı durur.
2|CMK'ya göre “şüpheli” kimdir?|Soruşturma evresinde suç şüphesi altındaki kişi|Kovuşturma evresinde suç şüphesi altındaki kişi|Hakkında mahkûmiyet hükmü verilen kişi|Hakkında ihbar bulunan herkes|Kovuşturmanın başından hükmün kesinleşmesine kadar kişi “sanık” adını alır.
2|Müdafi ile vekil arasındaki fark nedir?|Müdafi şüpheli veya sanığı, vekil katılanı veya suçtan zarar göreni temsil eder|Müdafi katılanı, vekil şüpheli veya sanığı temsil eder|Müdafi soruşturma evresinde, vekil yalnızca kovuşturma evresinde görev yapar|Müdafi avukat olmak zorundadır, vekil avukat olmayan bir yakını da olabilir|İkisi de avukattır.
2|“Sorgu” kim tarafından yapılır?|Hâkim veya mahkeme|Cumhuriyet savcısı|Kolluk|Müfettiş|Kolluk veya savcının dinlemesine “ifade alma” denir.
44|Usulüne uygun çağrıya rağmen gelmeyen tanık hakkında ne yapılır?|Zorla getirilir, gelmemesinin gideri alınır|Tutuklanır, duruşmaya kadar serbest kalmaz|Dinlenmesinden vazgeçilir, dosyası kapanır|Beyanı önceki ifadesine göre kabul edilir|Haklı sebebini sonradan bildirirse aleyhine hükmedilen giderler kaldırılır.
48|Tanık, cevabı kendisini suçlayacak soruda ne yapabilir?|Cevap vermekten çekinebilir|Cevap vermek zorundadır|Yalnızca yazılı cevap verir|Yemin ederek yalanlayabilir|45. maddenin 1. fıkrasındaki yakınları için de aynıdır. Hak tanığa önceden bildirilir.
52|Tanıklar nasıl dinlenir?|Her biri ayrı ayrı ve sonrakiler yokken|Hepsi bir arada ve birbirini duyarak|Yalnızca önceden verdikleri yazılı beyanla|Şüpheliyle yüz yüze ve aynı anda|Mağdur çocukların dinlenmesinde görüntü veya ses kaydı zorunludur.
60|Yemin veya tanıklıktan sebepsiz çekinen kişiye verilecek disiplin hapsi en çok kaç aydır?|3|1|6|12|Kişi yükümlülüğe uyarsa derhâl serbest bırakılır.
66|Bilirkişinin raporunu vermesi için tanınan ilk süre en çok kaç aydır?|3|1|2|6|Gerekçeli kararla en çok üç ay daha uzatılabilir.
67|Bilirkişi raporunda hangisini yapamaz?|Hukuki nitelendirme ve değerlendirme|Teknik inceleme sonucunu açıklama|İncelediği verileri yazma|Uzmanlığına ilişkin görüş bildirme|Hukuki değerlendirme hâkimin işidir.
90|Suçüstünde ve kaçma ihtimali varsa kişiyi geçici olarak kim yakalayabilir?|Herkes|Yalnızca kolluk|Yalnızca savcı|Yalnızca mağdur|Yakalanan kişi derhâl kolluğa teslim edilir.
91|Olağan gözaltı süresi, yol süresi hariç, yakalamadan itibaren en çok kaç saattir?|24|12|36|48|En yakın hâkime gönderme için zorunlu süre on iki saatten fazla olamaz.
91|Toplu suçta savcı gözaltını her defasında bir günü geçmemek üzere en çok kaç gün uzatabilir?|3|2|4|7|Emir yazılı olur ve gözaltındaki kişiye derhâl tebliğ edilir.
98|Soruşturmada yakalama emrini kim düzenler?|Savcının istemiyle sulh ceza hâkimi|Doğrudan görevli kolluk amiri|İddianameyi inceleyen ağır ceza mahkemesi|Savcının istemiyle ilin valisi|Çağrıya gelmeyen veya kendisine çağrı yapılamayan şüpheli hakkında verilir.
100|Tutuklama için hangi şartlar birlikte aranır?|Kuvvetli suç şüphesini gösteren somut delil ve tutuklama nedeni|Makul suç şüphesi ve suçtan zarar görenin şikâyeti|Yeterli suç şüphesi ve mahkemece kabul edilmiş iddianame|Basit suç şüphesi ve kolluk amirinin yazılı istemi|Tutuklama, beklenen ceza veya tedbirle ölçülü olmalıdır.
102|Ağır cezalık olmayan işlerde tutukluluk en çok ne kadardır?|1 yıl, zorunlu hâlde 6 ay daha|6 ay, zorunlu hâlde 3 ay daha|2 yıl, zorunlu hâlde 1 yıl daha|1 yıl, zorunlu hâlde 1 yıl daha|Ağır cezalık işlerde iki yıldır, uzatma ayrıca sınırlanmıştır.
102|Fiil sırasında 15 yaşını doldurmamış çocukta tutukluluk süreleri nasıl uygulanır?|Yarı oranında|Dörtte üç oranında|Üçte bir oranında|Aynen|18 yaşını doldurmamış olanlarda dörtte üç oranında uygulanır.
108|Soruşturmada tutukluluk en geç hangi aralıkla incelenir?|30 gün|15 gün|45 gün|60 gün|İncelemeyi savcının istemiyle sulh ceza hâkimi yapar.
116|Şüphelinin üstünde veya konutunda arama için hangi şüphe derecesi yeterlidir?|Makul şüphe|Kuvvetli şüphe|Yeterli şüphe|Basit şüphe|Yakalanabileceğine veya delil elde edilebileceğine ilişkin olmalıdır.
118|Konutta ve iş yerinde gece vakti arama hakkında hangisi doğrudur?|Kural olarak yapılamaz, suçüstü istisnadır|Her zaman yapılabilir|Hiçbir durumda yapılamaz|Yalnızca avukat bürosunda yapılabilir|Gecikmesinde sakınca olan hâl ile firarinin yakalanması da istisnadır.
119|Savcı bulunmadan konutta aramada kimler hazır bulundurulur?|O yer ihtiyar heyetinden veya komşulardan iki kişi|Kapıcı veya site yöneticisi|Bir avukat ve bir muhtar|Şüphelinin iki akrabası|Kapalı yerlerde kolluğun yaptığı arama için güvencedir.
127|Hâkim kararı olmadan yapılan elkoyma kaç saat içinde hâkim onayına sunulur?|24|12|48|72|Hâkim, elkoymadan itibaren kırk sekiz saat içinde kararını açıklar, yoksa elkoyma kalkar.
129|Postada elkonulan mektupları kolluk ne yapabilir?|Zarfı açmadan mühürleyip mercie teslim eder|Açıp okuduktan sonra teslim eder|Göndericiye iade eder|Bir örneğini çıkarır|Uyuşturucu ve silah kaçakçılığı gibi sayılan suçlarda savcı talimatıyla kolluk da açabilir.
130|Avukat bürosu hangi kararla ve kimin denetiminde aranır?|Mahkeme kararıyla, savcı denetiminde|Savcı kararıyla, kolluk denetiminde|Kolluk amiri emriyle, baro denetiminde|Vali kararıyla, savcı denetiminde|Baro başkanı veya temsilcisi avukat da aramada hazır bulundurulur.
134|Bilgisayara elkoyma sırasında ne yapılması zorunludur?|Sistemdeki bütün verilerin yedeklenmesi|Cihazın formatlanması|Şifrenin değiştirilmesi|Verilerin baroya gönderilmesi|Yedekten bir kopya şüpheliye veya vekiline verilir, tutanağa geçirilir.
135|İletişimin dinlenmesi kararı ilk olarak en çok ne kadar süreyle verilebilir?|2 ay|1 ay|3 ay|6 ay|Bir ay daha uzatılabilir. Örgüt faaliyetinde toplam üç aya kadar ek uzatma vardır.
135|Şüphelinin hangi iletişimi kayda alınamaz?|Tanıklıktan çekinebilecek kişilerle olan|Aynı iş yerinde çalıştığı kişilerle olan|Yabancı ülke numaralarıyla olan|Gece vakti yaptığı bütün görüşmeler|Sonradan anlaşılırsa kayıtlar derhâl yok edilir.
145|İfadesi alınacak kişi nasıl çağrılır?|Davetiyeyle ve çağrılma nedeni açıkça belirtilerek|Telefonla ve neden belirtilmeden|Gazetede ilan verilerek ve süre tanınarak|İdari amiri aracılığıyla ve sözlü olarak|Gelmezse zorla getirileceği davetiyeye yazılır.
147|İfadesi alınan şüpheli hangi konuda doğru cevap vermek zorundadır?|Kimliğine ilişkin sorularda|Yüklenen suça ilişkin sorularda|Tanıkların kimliğinde|Hiçbir konuda|Yüklenen suç hakkında açıklamada bulunmamak kanuni hakkıdır.
148|Kanuna aykırı bir yarar vaadiyle alınan ifade hakkında hangisi doğrudur?|Rızayla verilmiş olsa da delil sayılmaz|Şüphelinin rızası varsa delil sayılır|Cumhuriyet savcısı onaylarsa delil sayılır|Yalnızca sanığın aleyhine kullanılabilir|Kötü davranma, yorma, aldatma ve tehdit de yasak usuldür.
148|Müdafi olmadan kollukça alınan ifade ne zaman hükme esas olur?|Hâkim veya mahkeme önünde doğrulanırsa|Şüpheli tutanağın her sayfasını imzalarsa|Cumhuriyet savcısı tutanağı onaylarsa|İfade sırasında iki tanık bulunmuşsa|Doğrulanmayan ifade hükme esas alınamaz.
150|Hangisinde istem aranmaksızın müdafi görevlendirilir?|Şüpheli çocuksa|Şüpheli kamu görevlisiyse|Şüpheli yabancıysa|Şüpheli 65 yaşını geçmişse|Kendini savunamayacak derecede malul, sağır ve dilsiz olanlar ile alt sınırı beş yıldan fazla hapis gerektiren suçlarda da zorunludur.
153|Müdafiin dosyayı inceleme yetkisini soruşturmada kim kısıtlar?|Savcının istemi üzerine hâkim|Doğrudan savcı|Kolluk amiri|Baro başkanı|Yalnızca sayılan suçlarda olur. Şüphelinin ifade tutanağı ve bilirkişi raporu kısıtlanamaz.
154|Şüpheli ile müdafi görüşmesi için hangisi doğrudur?|Vekâletname aranmaz|Kolluk hazır bulunur|Savcı izni gerekir|Yazışmalar her zaman denetlenir|Görüşme, konuşulanların duyulmayacağı ortamda yapılır.
158|İhbar veya şikâyet nereye yapılabilir?|Savcılığa veya kolluğa|Yalnızca mahkemeye|Yalnızca muhtarlığa|Yalnızca Adalet Bakanlığına|Valilik, kaymakamlık veya mahkemeye yapılanlar savcılığa gönderilir.
158|Kamu görevlisinin görevle bağlantılı suçu için kurum idaresine yapılan ihbar ne olur?|Gecikmeksizin Cumhuriyet başsavcılığına gönderilir|Disiplin soruşturması bitene kadar bekletilir|Kurum arşivine kaldırılır|İhbarcıya iade edilir|Kurumun ihbarı bekletme yetkisi yoktur.
160|Suç izlenimi öğrenen savcı hangi delilleri toplar?|Şüphelinin hem lehine hem aleyhine olanları|Yalnızca aleyhine olanları|Yalnızca lehine olanları|Yalnızca şikâyetçinin sunduklarını|Savcı ayrıca şüphelinin haklarını korumakla yükümlüdür.
161|Savcının sözlü emri hangi hâlde verilir?|Acele hâllerde|Her durumda|Hiçbir durumda|Yalnızca tatil günlerinde|Adli kolluğa emir yazılıdır, sözlü emir en kısa sürede yazılı bildirilir.
171|Kamu davasının açılmasının ertelenmesi kaç yıl süreyle yapılır?|5|2|3|8|Üst sınırı üç yıl veya daha az hapis gerektiren suçlarda mümkündür.
171|Kamu davasının açılmasının ertelenmesi hangi suçta uygulanmaz?|Kamu görevlisinin görevi sebebiyle işlediği suçta|Zararı tamamen giderilmiş ilk suçta|Üst sınırı bir yıl hapis olan basit suçta|Şüphelinin suçunu kabul ettiği suçta|Örgüt suçları ve cinsel dokunulmazlığa karşı suçlar da dışarıdadır.
172|Kovuşturmaya yer olmadığı kararından sonra aynı fiilden dava açılması neye bağlıdır?|Yeni delil ve sulh ceza hâkimliği kararına|Şikâyetçinin yeni dilekçesine|Bir yılın geçmesine|Adalet Bakanının iznine|Yeni delil yeterli şüphe oluşturmalıdır.
174|Hangisi iddianamenin iadesi sebebi olamaz?|Suçun hukuki nitelendirilmesi|Suçun sübutuna doğrudan etki eden delilin toplanmaması|İddianamenin 170. maddeye aykırı olması|Önödeme usulünün uygulanmaması|İade edilmeyen iddianame süre sonunda kabul edilmiş sayılır.
223|Aynı fiil için aynı sanık hakkında önceden verilmiş hüküm varsa ne karar verilir?|Davanın reddi|Beraat|Düşme|Durma|Beraat, ret, düşme, mahkûmiyet ve güvenlik tedbiri birer hükümdür.
223|Soruşturma veya kovuşturma şartı gerçekleşmemiş ama gerçekleşebilecekse ne karar verilir?|Durma|Düşme|Ret|Beraat|İzin alınmamış olması tipik örnektir. Gerçekleşmeyeceği anlaşılırsa düşme kararı verilir.
231|Hükmün açıklanmasının geri bırakılması için ceza en çok ne kadar olabilir?|2 yıl hapis veya adli para cezası|1 yıl hapis veya adli para cezası|3 yıl hapis veya adli para cezası|5 yıl hapis veya adli para cezası|Zararın tamamen giderilmesi de aranır. Açıklanması geri bırakılan hükümdeki hapis ertelenemez.`,
RTY: `
m.5|Müfettişler görevlerini kimin adına yapar?|Diyanet İşleri Başkanı|Rehberlik ve Teftiş Başkanı|Cumhurbaşkanı|İl müftüsü|Rehberlik ve Teftiş Başkanlığı doğrudan Başkana bağlıdır.
m.5|Müfettiş kimlerden talimat alabilir?|Yalnızca Başkan ile Rehberlik ve Teftiş Başkanından|Görev yaptığı ilin valisinden|Teftiş ettiği birimin amirinden|Bütün genel müdürlerden|Maddede bu iki makam dışında hiç kimseden talimat almayacakları yazılıdır.
m.10|Rehberlik ve Teftiş Başkanına yardımcı olmak üzere görevlendirilen müfettişe ne denir?|Refakat müfettişi|Grup başkanı|Başmüfettiş|Büro müfettişi|Sayısını Rehberlik ve Teftiş Başkanı ihtiyaca göre belirler.
m.12|Müfettiş, görev emri dışında kalan bir yolsuzluk öğrenirse ne yapar?|Hemen Rehberlik ve Teftiş Başkanlığına bildirir|Kendiliğinden soruşturmayı tamamlar|İl müftüsüne sözlü olarak iletir|Bir sonraki teftişi bekler|Delil kaybı tehlikesi varsa delilleri de toplar.
m.12|Müfettiş hangi belgelerin aslını alabilir?|Yolsuzluğun kanıtını oluşturanların|İncelediği bütün belgelerin|Yalnızca muhasebe belgelerinin|Hiçbir belgenin|Diğer belgelerin onaylı örneği alınır.
m.13|Müfettiş hangi işlem üzerine görev yapar?|Başkanın onayı üzerine verilen talimat|Birim amirinin yazılı isteği|Valinin görevlendirmesi|Savcılığın sözlü emri|Talimatı Rehberlik ve Teftiş Başkanı verir.
m.14|Müfettiş, incelediği deftere ne yazabilir?|Denetim tarihini yazıp imzalar|Yanlışları düzeltir|Eksik kayıtları tamamlar|Kanaatini şerh düşer|Bunun dışında ilave açıklama ve düzeltme yapamaz. İcraya da müdahale edemez.
m.14|Müfettiş, kaçıncı dereceye kadar kan hısmının işine bakamaz?|Üçüncü|Birinci|İkinci|Dördüncü|Kayın hısımlığında sınır ikinci derecedir. Durum yazılı olarak bildirilir.
m.15|Hangi hâlde görevden uzaklaştırma için ayrıca tutanak tutulması gerekir?|Belge göstermekten ve soruları cevaplamaktan kaçınma|Evrakta sahtecilik|Rüşvet eylemi|Görevi başında kalmasının sakıncalı olması|Tedbir, teftiş ve tahkikatın her safhasında alınabilir.
m.15|Görevden uzaklaştırma yetkisi kimde yoktur?|Müstakil yetkisi olmayan müfettiş yardımcısında|Başmüfettişte|Müfettişte|Müstakil yetkili müfettiş yardımcısında|Yetki, görevlendirildikleri hususla ilgili personel hakkında kullanılır.
m.16|Müfettiş, uzaklaştırma işlemini kimlere yazıyla hemen bildirir?|Personele, birim amirine, Rehberlik ve Teftiş Başkanlığına|Personele, il valisine ve Cumhuriyet savcılığına|Birim amirine, disiplin kuruluna ve sendikaya|Yalnızca personele ve İnsan Kaynakları Genel Müdürlüğüne|Bildirimde gerekçe de yer alır.
m.17|Grup hâlinde çalışmada grup başkanı kimdir?|En kıdemli müfettiş|En yaşlı müfettiş|Kurayla belirlenen müfettiş|İl müftüsü|İş bölümünü yapar ve Başkanlıkla haberleşmeyi sağlar.
m.18|Müfettişin elindeki iş nasıl devredilir?|Başkanın onayı ve Rehberlik ve Teftiş Başkanının yazılı emriyle|İl müftüsünün talebi ve valinin onayıyla|Müfettişlerin kendi aralarında yazılı anlaşmasıyla|Grup başkanının kararı ve sözlü emriyle|Devir tutanağı en az iki nüsha hazırlanır. Asıl olan işin devredilmemesidir.
m.20|Müfettiş yardımcılığı için yaş sınırı hangi tarihe göre hesaplanır?|Sınav yılının ocak ayının ilk günü|Sınavın yapıldığı gün|Son başvuru günü|Atama tarihi|Bu tarihte otuz beş yaşını doldurmamış olmak gerekir.
m.20|Dinî yükseköğrenimli aday, ilan tarihinde hangi kadroda görev yapıyor olmalıdır?|Vaizlik, dengi veya üstü|İmam-hatiplik, dengi veya üstü|Herhangi bir memur kadrosu|İlçe müftülüğü veya üstü|Bu şart yalnızca dinî öğrenimli adaylar içindir.
m.22|Giriş sınavı, başvuru bitiminden en az kaç gün önce duyurulur?|30|15|45|60|Resmî Gazete'de ve en yüksek tirajlı ilk beş gazetenin en az birinde de ilan edilir.
m.23|Giriş sınavı kurulunda hangisi bulunmaz?|Bir il müftüsü|İki müfettiş|Bir Din İşleri Yüksek Kurulu üyesi|Bir hukuk müşaviri|Kurula Rehberlik ve Teftiş Başkanı başkanlık eder, dört yedek üye belirlenir.
m.24|Hangisi giriş sınavının yazılı konularından değildir?|Siyer-i Nebi|Türkçe kompozisyon|Arapça|Ceza Muhakemesi Kanunu|Siyer sözlü sınavın konusudur. Sözlüde yazılı sınav konuları da sorulabilir.
m.24|Giriş sınavında kopya girişiminde bulunan aday için sonuç nedir?|Bir daha giriş sınavına alınmaz|O yılki sınavı geçersiz olur|İki yıl sınava giremez|Puanından düşülür|Durum tutanakla tespit edilir ve aday sınavdan çıkarılır.
m.25|Giriş sınavında başarı notu kaçtır?|70|60|75|80|Yazılı ve sözlünün aritmetik ortalaması sıralamayı belirler.
m.25|Sınav sonucuna itiraz süresi, internet ilanından itibaren kaç gündür?|10|5|7|15|İtirazlar da on gün içinde incelenir.
m.25|Puanlar eşit olursa ilk ölçüt hangisidir?|Yazılı sınav puanı|Sözlü sınav puanı|KPSS puanı|Hizmet süresi|Yazılı da eşitse KPSS puanı yüksek olan öne geçer.
m.26|Müfettiş yardımcısı ikinci dönemde kaç ay, kaç müfettişin refakatinde çalışır?|20 ay, iki müfettiş|12 ay, bir müfettiş|13 ay, iki müfettiş|18 ay, üç müfettiş|Birinci dönem üç ay eğitimdir, üçüncü dönem on üç ay müstakil teftiştir.
m.28|Yeterlik sınav kurulu, başkan dışında kimlerden oluşur?|Dört müfettiş|İki müfettiş ve iki genel müdür|Üç başmüfettiş|İki müfettiş ve bir hukuk müşaviri|Kurula Rehberlik ve Teftiş Başkanı başkanlık eder.
m.30|Yeterlik sınavında başarısız olan yardımcıya ne kadar sürede bir hak daha verilir?|Bir yıl içinde|Altı ay içinde|İki yıl içinde|Hak verilmez|İkinci hakta da başaramayan, durumuna uygun başka kadroya atanır.
m.32|Başmüfettişlik için Başkanlıkta en az kaç yıl müfettiş olarak çalışmak gerekir?|5|3|8|10|Kıdem ve başarı esastır, boş kadro bulunmalıdır.
m.35|Müfettişlik yeterliliğini kaybederek ayrılan kişi müfettişliğe dönebilir mi?|Dönemez|Bir yıl sonra dönebilir|Yeniden sınavla dönebilir|Başkanın onayıyla dönebilir|Naklen ayrılan ise nitelikleri sürüyorsa ve boş kadro varsa dönebilir.
m.39|Müfettiş hangisiyle Rehberlik ve Teftiş Başkanlığı aracılığıyla yazışır?|Bakanlıklar|İl müftülükleri|Gerçek kişiler|Yerel şirketler|Cumhurbaşkanlığı, TBMM, yüksek mahkemeler ve kurumların merkez teşkilatı da böyledir.
m.41|Resmî mühür kimlere verilir?|Müfettiş ve müstakil yetkili yardımcıya|Bütün müfettiş yardımcılarına|Yalnızca başmüfettişlere|Büro personeline|Kimlik belgesi ise yetkili ve yetkisiz bütün yardımcılara da verilir.
m.43|İl ve ilçe müftülüklerinin genel teftişi ne sıklıkla yapılır?|Üç yılda bir|Her yıl|İki yılda bir|Beş yılda bir|Hac organizasyonu her yıl, umre hizmetleri her dönem teftiş edilir.
m.43|Başkanın ihtiyaç duyduğu konuda program dışı yapılan teftişe ne denir?|Özel teftiş|Genel teftiş|Ön inceleme|Performans denetimi|Genel ve özel teftişin usulü yönergeyle düzenlenir.
m.44|Teftiş defterinin tutulması ve korunmasından kim sorumludur?|Birim amiri|Müfettiş|Mülki amir|Yazı işleri personeli|Yerine atanan amir teftiş dosyasını teslim alır, alamazsa Başkanlığa bildirir.
m.45|Müfettiş kaç çeşit rapor düzenler?|6|4|5|7|Cevaplı, inceleme, genel teftiş, performans değerlendirme, soruşturma ve ön inceleme raporları.
m.46|Genel teftişte bulunan ve birimin düzeltmesi gereken önemli hatalar hangi raporla bildirilir?|Cevaplı rapor|İnceleme raporu|Soruşturma raporu|Ön inceleme raporu|Suç sayılan eylemler için soruşturma raporu düzenlenir.
m.53|Müfettişin istediği belge gizliyse yönetici ne yapar?|İlk talepte gösterir|Başkanlıktan izin ister|Yalnızca özetini verir|Göstermeyi reddeder|Aslı alınan belgenin müfettişçe onaylı sureti birimde kalır.
m.53|Teftiş edilen birimin görevlisinin izni müfettişin isteğiyle ne zamana kadar durdurulabilir?|Teftiş veya tahkik sonuna kadar|En çok on gün|En çok bir ay|Durdurulamaz|Hastalık ve benzeri mücbir sebepler hariçtir.`,
GCY: `
m.5|Yetkisini devreden yöneticinin sorumluluğu ne olur?|Devam eder|Tamamen sona erer|Devralana geçer|Bir yıl sonra sona erer|Devir yazılı ve sınırları belli olmalıdır.
m.12|Hutbe ile ilgili çalışmaları hangi birim yürütür?|Din Hizmetleri Genel Müdürlüğü|Dinî Yayınlar Genel Müdürlüğü|Eğitim Hizmetleri Genel Müdürlüğü|Din İşleri Yüksek Kurulu Sekreterliği|İhtida ile ilgili işler de bu genel müdürlüktedir.
m.13|Hafızlık tespit sınavlarını hangi genel müdürlük yürütür?|Eğitim Hizmetleri|Din Hizmetleri|İnsan Kaynakları|Dinî Yayınlar|Kur'an kurslarının açılış ve kapanış işleri de buradadır.
m.14|Hac kontenjanının Başkanlık ve acentelere iller bazında taksimini kim yapar?|Hac ve Umre Hizmetleri Genel Müdürlüğü|Strateji Geliştirme Başkanlığı|Dış İlişkiler Genel Müdürlüğü|İl müftülükleri|Yıllık hac raporunu da bu genel müdürlük hazırlar.
m.15|Yayımlanması istenen eserlerde ayrıntılı dinî inceleme gerekirse eser nereye gönderilir?|Din İşleri Yüksek Kuruluna|Mushafları İnceleme ve Kıraat Kuruluna|Hukuk Müşavirliğine|Diyanet Akademisine|Eser önce Dinî Yayınlar Genel Müdürlüğünde komisyonca incelenir.
m.17|Camilerin kaydı ve gruplandırılması hangi genel müdürlüğün görevidir?|İnsan Kaynakları|Din Hizmetleri|Yönetim Hizmetleri|Eğitim Hizmetleri|Grup, personel dağılımını etkilediği için bu birimdedir.
m.18|Genel evrak ve arşiv işlerini hangi birim yürütür?|Yönetim Hizmetleri Genel Müdürlüğü|Özel Kalem Müdürlüğü|İnsan Kaynakları Genel Müdürlüğü|Strateji Geliştirme Başkanlığı|Sivil savunma, seferberlik ve güvenlik hizmetleri de buradadır.
m.19|Rehberlik ve Teftiş Başkanlığı kime bağlı çalışır?|Doğrudan Başkana|Başkan yardımcısına|İnsan Kaynakları Genel Müdürüne|Hukuk Müşavirliğine|Hukuk Müşavirliği, Özel Kalem ve Basın Müşavirliği de doğrudan Başkana bağlıdır.
m.21|İdare faaliyet raporunu hangi birim hazırlar?|Strateji Geliştirme Başkanlığı|İç Denetim Birimi|Yönetim Hizmetleri Genel Müdürlüğü|Rehberlik ve Teftiş Başkanlığı|Stratejik planın hazırlık ve koordinasyonu da bu birimdedir.
m.22|Başkanlık mevzuatını hazırlamak hangi birimin görevidir?|Hukuk Müşavirliği|Strateji Geliştirme Başkanlığı|Din İşleri Yüksek Kurulu|Özel Kalem Müdürlüğü|Dava ve icra takiplerini de Hukuk Müşavirliği yürütür.
m.24|Bilgi edinme başvurularıyla ilgili tedbirleri hangi birim alır?|Basın ve Halkla İlişkiler Müşavirliği|Hukuk Müşavirliği|Özel Kalem Müdürlüğü|Yönetim Hizmetleri Genel Müdürlüğü|Dayanak 4982 sayılı Kanundur.
m.26|Başkanlık müftüsü hangi genel müdürlüğe bağlı çalışır?|İnsan Kaynakları|Din Hizmetleri|Eğitim Hizmetleri|Dış İlişkiler|Başkanlık vaizi ise Din Hizmetleri Genel Müdürlüğüne bağlıdır.
m.30|Müftü en az ne sıklıkla vaaz eder?|Haftada bir|Ayda bir|İki haftada bir|Üç ayda bir|Kıble tespiti yapmak ve ibadete açılış beratını vermek de müftülüğün görevidir.
m.32|Ramazan ve dinî günler dışında vaiz haftada kaç defa vaaz eder?|5|2|3|7|Bunların en az biri takrir yöntemiyle veya sohbet şeklinde yapılır.
m.32|Aile ve dinî rehberlik bürosunda görevlendirilen vaiz için hangisi doğrudur?|Oradaki her görev günü için bir vaazdan muaftır|Görev süresince bütün vaazlardan muaftır|Vaaz sayısı değişmeden büroda da görev yapar|Yalnızca cuma ve bayram vaazlarını verir|Fetva hattı ve irşat kurulunda görevlendirilenler için de böyledir.
m.35|Cezaevi vaizi, ceza infaz kurumundaki görevi dışında her hafta ne yapar?|Cuma vaktinde camide vaaz eder|Müftülükte nöbet tutar|Kur'an kursunda ders verir|Hutbe metni yazar|Vaazı müftülüğün hazırladığı programa göre verir.
m.36|Hangisi murakıbın görevlerindendir?|Ön inceleme, inceleme veya soruşturma yapmak|Müftülük personelini atamak ve nakletmek|Müftülüğün yıllık bütçesini hazırlamak|Dinî konularda fetva vermek|Murakıp asıl olarak cami ve Kur'an kurslarını ve buradaki personelin çalışmasını denetler.
m.37|Kursta tek başına görev yapan öğreticinin durumu nedir?|Aynı zamanda kursun yöneticisidir|Yöneticilik yetkisi yoktur|En yakın caminin imamına bağlıdır|İlçe müftüsü adına vekâlet eder|Birden fazla öğretici varsa öğreticiler yöneticiye karşı sorumludur.
m.40|Cami her gün ne zaman açılıp kapatılır?|Öğleden bir saat önce açılır, yatsıdan sonra kapatılır|Yalnızca namaz vakitlerinde açılır|Sabah namazında açılır, akşamdan sonra kapatılır|Öğle ezanıyla açılır, ikindiden sonra kapatılır|Cami bu saatler arasında gün boyu açık tutulur.
m.45|Yurt dışı teşkilatı hangi birimlerden oluşur?|Müşavirlik, ataşelik ve koordinatörlük|Müşavirlik, temsilcilik ve konsolosluk|Ataşelik, müftülük ve ihtisas merkezi|Koordinatörlük, büyükelçilik ve vakıf|Bu üçünün ortak görevleri 46. maddede sayılır.
m.47|Cami görevlisi haftalık iznini hangi gün kullanamaz?|Cuma|Pazar|Pazartesi|Cumartesi|Haftalık izin bir gündür.
m.3|Hangisi yönetmelikteki “cami görevlileri” tanımına girmez?|Vaiz|İmam-hatip|Müezzin-kayyım|Başmüezzin|Vaiz, murakıp ve Kur'an kursu öğreticisi “din görevlileri” tanımındadır.
m.32|Vaizler haftalık izinlerini hangi gün kullanamaz?|Cuma|Pazartesi|Çarşamba|Pazar|Dinî bayramların birinci günü ile dinî gün ve gecelerde de kullanamazlar. Haftada iki gün izinlidirler.
m.43|Sabah ezanı, güneşin doğmasına ne kadar kala okunur?|Bir saat|Yarım saat|Bir buçuk saat|İki saat|Başmüezzin ve müezzin-kayyımların görevleri arasında yazılıdır.
m.48|Merkezdeki Diyanet işleri uzmanı vaaz etmek için ne yapar?|İlgili müftülüğe bilgi verir|İlgili müftülükten izin alır|Validen izin alır|Hiçbir işlem gerekmez|Taşradaki vaizin görev yeri dışında vaaz etmesi ise müftülüğün iznine bağlıdır.`,
KKY: `
m.6|Kur'an kursları kaç gruba ayrılır?|4|2|3|5|Gruplar A, B, C ve D'dir.
m.6|A, B ve C grubu kurs nasıl açılır?|İl müftülüğü teklifi ve Başkanlık onayıyla|İlçe müftüsünün kararıyla|Kaymakam onayıyla|Millî Eğitim Müdürlüğü izniyle|D grubunda usul farklıdır, mülki amir onayı alınır.
m.6|D grubu kursun izni ne kadar süreyle verilir?|Birer yıl|Üçer yıl|Altışar ay|Süresiz|Başkanlığın izni üzerine müftülük teklif eder, mülki amir onaylar.
m.7|Kurs yöneticisi görevlendirmesini kim onaylar?|Mülki amir|Diyanet İşleri Başkanı|İl millî eğitim müdürü|Eğitim Hizmetleri Genel Müdürü|Teklifi müftülük yapar.
m.8|Kurslarda eğitimin yürütülmesinde esas olan hangisidir?|Yüz yüze eğitim|Uzaktan eğitim|Karma eğitim|Açık öğretim|İhtiyaç hâlinde uzaktan eğitim yöntemi de kullanılabilir.
m.13|Hafızlık programı en az kaç öğrenciyle açılır?|8|5|10|12|Diğer programlar için sayı kural olarak on ikidir.
m.13|Az nüfuslu yerleşim yerinde 4-6 yaş grubu için en az öğrenci sayısı kaçtır?|5|3|8|10|İşitme veya görme engelliler için sayı üçtür.
m.17|Kur'an Eğitim ve Öğretimi Kurulu her yıl hangi aylardan birinde toplanır?|Ağustos veya eylül|Haziran veya temmuz|Ocak veya şubat|Nisan veya mayıs|Kurul salt çoğunlukla toplanır. Oylar eşitse başkanın oyu yönünde karar alınmış sayılır.
m.20|Öğretici ihtiyacının karşılanmasında esas olan hangisidir?|Kadrolu veya sözleşmeli öğretici|Yalnızca vekil öğretici|Gönüllü öğretici|Emekli personel|Karşılanamazsa vekil veya geçici öğretici görevlendirilebilir.
m.21|Hafızlık eğitiminde görevli personel haftada en çok kaç gün çalıştırılabilir?|6|4|5|7|İhtiyaca ve programın özelliklerine göre uygulanır.
m.27|Kurs öğrencileri için yurt ve pansiyon nasıl açılır?|Müftünün teklifi ve Başkanlığın onayıyla|Valinin tek başına kararıyla|Vakıf yönetiminin kararıyla|Belediyenin ruhsatıyla|Kabulde şehit yakını, öksüz, yetim ve fakir öğrencilere öncelik verilir.
m.31|EHYS üzerinden yapılması gereken işlem sisteme girilmezse ne olur?|Hükümsüzdür|Müftü onayıyla geçerli olur|Yıl sonunda tamamlanır|Fiziki belgeyle geçerli olur|EHYS, Eğitim Hizmetleri Yönetim Sisteminin kısaltmasıdır.
m.35|Kurs, yurt ve pansiyonları kim denetler?|Başkanlık müfettişi, müftü veya görevlendirdiği murakıp|Yalnızca mülki amirin görevlendirdiği personel|İl millî eğitim müdürlüğünün maarif müfettişleri|Türkiye Diyanet Vakfının il temsilcisi ve şubesi|Yönergeyle yetkilendirilen diğer personel de denetim yapabilir.
m.13|Denetimde öğrencisi kaçın altına düşen hafızlık programı ancak dönem sonuna kadar sürdürülür?|5|3|8|12|Sürdürme müftünün teklifi ve mülki amirin onayıyla olur, öğreticiye ek ders ücreti ödenmez.
m.18|İl Eğitim ve Öğretim Kurulu en az kaç üyeden oluşur?|8|5|7|11|Kurula il müftüsü veya görevlendireceği müftü yardımcısı başkanlık eder.
m.8|Hazırlanan eğitim ve öğretim programını uygulamaya girmeden önce kim onaylar?|İlgili Başkan yardımcısı|İl müftüsü|Mülki amir|Talim ve Terbiye Kurulu|Programı hazırlayacak komisyon ise Eğitim Hizmetleri Genel Müdürünün onayıyla kurulur.`,
ATY: `
m.6|Vaizlikten Başkan yardımcılığına atanmak için en az kaç yıl vaizlik aranır?|15|5|10|20|Başkanlık için bu süre yirmi yıldır, ayrıca kırk yaşın tamamlanması aranır.
m.6|Hizmet yılıyla il müftüsü olmak için hangi süre aranır?|Toplam 8 yıl, bunun 5'i ilçe müftülüğü veya dengi|Toplam 5 yıl, bunun 2'si ilçe müftülüğü veya dengi|Toplam 10 yıl, bunun 3'ü ilçe müftülüğü veya dengi|Toplam 12 yıl, tamamı ilçe müftülüğü|İlahiyatta beş yıl öğretim üyeliği yapmış olmak da ayrı bir yoldur.
m.6|Murakıp olabilmek için Başkanlıkta en az kaç yıl görev yapmış olmak gerekir?|5|2|3|8|Dört yıllık dinî yükseköğrenim ve sınavda başarı da aranır.
m.12|İlk defa atanan imam-hatip hangi grup camide göreve başlar?|D|A|B|C|D grubunda en az üç yıl çalışılır.
m.12|B grubu camiye atanmak için D ve C grubu camilerde toplam en az kaç yıl çalışılır?|5|3|4|8|A grubu için diğer gruplarda sekiz yıl ve ihtisas niteliğindeki kurslardan biri aranır.
m.21|Yer değiştirme bakımından iller kaç gruba ayrılır?|4|3|5|6|İlçeler de dört sınıfa ayrılır.
m.22|Grup ve sınıf hizmetinde azami hizmet süresi kaç yıldır?|5|3|4|8|Asgari süre üç yıldır. Dördüncü sınıf ilçedeki müftüler için asgari süre iki yıldır.
m.25|İlk defa ilçe müftüsü olan kişi hangi sınıf ilçeye atanır?|4. sınıf|1. sınıf|2. sınıf|3. sınıf|Üst sınıflara geçiş hizmet süresine bağlıdır.
m.30|A grubu cami nasıl tanımlanır?|En az dört görevliye ihtiyaç duyulan selatin, ulu veya merkez cami|Bölgesinde tanınan, en fazla dört görevliye ihtiyaç duyulan cami|İl ve ilçe merkezinde olup iki görevliye ihtiyaç duyulan cami|Yılın yalnızca belli dönemlerinde ibadete açılan cami|B grubunda en fazla dört, C grubunda iki, D grubunda bir görevli vardır. E grubu dönemseldir.
m.37|Aynı camide kaç yılını tamamlayan görevlinin yeri değiştirilir?|8|5|10|15|İl müftüsü başkanlığındaki beş kişilik komisyon her yıl haziranda toplanır.
m.38|Sağlık mazereti hangi belgeyle kanıtlanır?|Eğitim ve araştırma veya üniversite hastanesi kurul raporuyla|Görev yerindeki aile hekiminin vereceği raporla|Özel hastaneden alınacak tek hekim raporuyla|Birim amirinin durumu doğrulayan yazısıyla|Aile birliği ve can güvenliği de mazerettir. Mazeret her yıl ocakta yeniden belgelendirilir.
m.41|Grup ve sınıf hizmetine tabi personel, isteğe bağlı yer değiştirme talebini hangi ayda iletir?|Mart|Ocak|Haziran|Eylül|Yer değiştirmeler 1 Haziran-31 Ağustos arasında yapılır.
m.42|Atama ve Yer Değiştirme Kurulunun kararları nasıl yürürlüğe girer?|Başkanın onayıyla|Kurul kararıyla kendiliğinden|Vali onayıyla|Danıştayın uygun görüşüyle|Kurula bir Başkan yardımcısı başkanlık eder, eşitlikte onun tarafı çoğunluk sayılır.
m.44|Vaizin eşdeğer kadrolar arasındaki yeri hangisidir?|İkinci kademe|Birinci kademe|Üçüncü kademe|Dördüncü kademe|Şube müdürü ve murakıp da ikinci kademededir. Uzman vaiz ve başvaiz birinci kademededir.
m.6|İlçe müftüsü olabilmek için kamuda en az kaç yıl çalışmış olmak gerekir?|5|2|3|8|İhtisas kursu belgesi veya ilahiyat alanında doktora ile sınavda başarı da aranır.
m.11|Boş vaiz kadrosuna açıktan vekil atamayı kim onaylar?|İnsan Kaynakları Genel Müdürü|Vali|İl müftüsü|Din Hizmetleri Genel Müdürü|İmam-hatip, müezzin-kayyım ve Kur'an kursu öğreticisinde vali onaylar.
m.20|Atandığı yerde en az ne kadar çalışan personel il dışı yer değiştirme isteyebilir?|2 yıl|6 ay|1 yıl|3 yıl|İl içi istek için altı ay yeterlidir.
m.25|İkinci veya birinci sınıf ilçeye müftü olmak için alt sınıflarda toplam kaç yıl görev esastır?|6|3|4|8|İlçe müftülüğüyle beraber yürütülen il müftü yardımcılığı da sayılır.`,
DAY: `
EK-1|Diyanet İşleri Başkan Yardımcısının disiplin amiri kimdir?|Diyanet İşleri Başkanı|Cumhurbaşkanı|Rehberlik ve Teftiş Başkanı|İnsan Kaynakları Genel Müdürü|Müşavir, Özel Kalem Müdürü ve I. Hukuk Müşaviri için de Başkandır.
EK-1|Müfettiş yardımcısının disiplin amiri kimdir?|Rehberlik ve Teftiş Başkanı|Diyanet İşleri Başkanı|Refakat ettiği müfettiş|İnsan Kaynakları Genel Müdürü|Başmüfettiş ve müfettiş için de aynıdır.
EK-1|Genel müdürün disiplin amiri kimdir?|Başkan Yardımcısı|Rehberlik ve Teftiş Başkanı|Cumhurbaşkanı|I. Hukuk Müşaviri|Strateji Geliştirme Başkanı için de Başkan Yardımcısıdır.
EK-1|İl müftüsünün disiplin amiri kimdir?|Vali|Diyanet İşleri Başkanı|İnsan Kaynakları Genel Müdürü|İçişleri Bakanı|İl müftülüğü personelinin disiplin amiri ise il müftüsüdür.
EK-1|İlçe müftüsünün disiplin amiri kimdir?|Kaymakam|İl müftüsü|Vali|Diyanet İşleri Başkanı|İlçe müftülüğü personelinin disiplin amiri ilçe müftüsüdür.
EK-1|Din hizmetleri ataşesinin disiplin amiri kimdir?|Misyon şefi|Dış İlişkiler Genel Müdürü|Din hizmetleri müşaviri|Diyanet İşleri Başkanı|Ataşelik personelinin disiplin amiri ataşedir.
EK-1|Başkanlık vaizinin disiplin amiri kimdir?|Daire başkanı|Genel müdür|Başkan Yardımcısı|İl müftüsü|Başkanlık müftüsünün disiplin amiri ise genel müdürdür.
EK-1|Dinî yüksek ihtisas merkezi müdürünün disiplin amiri kimdir?|Vali|İl müftüsü|Diyanet Akademisi Başkanı|Eğitim Hizmetleri Genel Müdürü|Merkez personelinin disiplin amiri müdürdür.
Dayanak|Yönetmelik 657'nin hangi maddesine dayanır?|124|125|126|135|m.124 disiplin amirlerinin belirlenmesine ilişkindir.
EK-1|Din İşleri Yüksek Kurulu üyesinin disiplin amiri kimdir?|Din İşleri Yüksek Kurulu Başkanı|Diyanet İşleri Başkanı|Başkan Yardımcısı|Kurul Sekreteri|Kurul Başkanının disiplin amiri ise Diyanet İşleri Başkanıdır.
EK-1|İl müftülüğündeki bir vaizin disiplin amiri kimdir?|İl müftüsü|Vali|Diyanet İşleri Başkanı|Din Hizmetleri Genel Müdürü|İlçede çalışan personelin disiplin amiri ilçe müftüsüdür.
EK-1|Din hizmetleri müşavir yardımcısının disiplin amiri kimdir?|Din hizmetleri müşaviri|Misyon şefi|Dış İlişkiler Genel Müdürü|Diyanet İşleri Başkanı|Müşavirin kendisinin disiplin amiri misyon şefidir.`,
HUY: `
m.5|Hac için ön kayıt nereye yapılır?|Müftülüklere|Seyahat acentalarına|Valiliklere|Türkiye Diyanet Vakfı şubelerine|Başvuru zamanı ve şartları Başkanlıkça ilan edilir.
m.9|Başvuru veya pasaport işlemi sırasında hacı adayından bağış istenmesi için hangisi doğrudur?|Hiçbir kişi veya kuruluş adına istenemez|Müftü onayıyla istenebilir|Yalnızca Türkiye Diyanet Vakfı adına istenebilir|Makbuz karşılığında istenebilir|Yasak; aşı ve diğer belge işlemlerini de kapsar.
m.10|Hac ve umre ücretini kim belirler?|Hac ve Umre Komisyonu|Türkiye Diyanet Vakfı|Seyahat acentaları|Hazine ve Maliye Bakanlığı|Ücret Türk lirası veya döviz olarak belirlenebilir.
m.12|Yurt dışındaki hac alımlarını hangi kurul yapar?|En az üç kişilik Yurt Dışı Harcama Komisyonu|Kamu İhale Kurumu|Bakanlıklararası Hac ve Umre Kurulu|Din hizmetleri ataşeliği|Bu alımlar 4734 sayılı Kamu İhale Kanununa tabi değildir.
m.13|Hac ve umre harcamalarında harcama yetkilisi kimdir?|Diyanet İşleri Başkanı|Hac ve Umre Hizmetleri Genel Müdürü|İl müftüsü|Türkiye Diyanet Vakfı Genel Müdürü|Gerçekleştirme görevlisi Hac ve Umre Hizmetleri Genel Müdürüdür. Başkan yetkisini bir yardımcısına devredebilir.
m.19|Acenta, 48-95 yolcu için kaç din görevlisi bulundurur?|2|1|3|4|20-47 yolcuda bir, 96-143 yolcuda üç görevli gerekir.
m.19|Kaç yolcuya bir kafile başkanı görevlendirilir?|165|100|143|200|Din görevlisi sayısından ayrı bir yükümlülüktür.
m.21|Ücretini aldığı hâlde yolcuyu götürmeyen acentaya hangi ceza verilir?|Süresiz men|Bir yıl men|Kınama|Uyarma|Bedelini alıp kurban kestirmemek de süresiz men sebebidir.
m.21|Aynı hac ve umre döneminde üç uyarma alan acentaya ne uygulanır?|Kınama|Bir yıl men|Süresiz men|Teminat artırımı|Üç kınamada ise bir yıl sefer düzenleme izni verilmez.
m.22|Acentalara verilecek cezaya hangi merci karar verir?|Bakanlıklararası Hac ve Umre Kurulu|Hac ve Umre Komisyonu|Rehberlik ve Teftiş Başkanlığı|TÜRSAB|633 sayılı Kanunun 13. maddesi de aynı mercii gösterir.
m.23|Acentaya ceza verme yetkisi, fiilin öğrenilmesinden kaç yıl sonra zamanaşımına uğrar?|2|1|3|5|Süre fiilin işlendiği değil, öğrenildiği tarihten başlar.
m.25|Acentaya savunma için en az kaç gün süre verilir?|7|3|10|15|Savunma alınmadan ceza verilemez.
m.27|Kurulun verdiği cezaya itiraz süresi, tebliğden itibaren kaç gündür?|10|7|15|30|Kurul itirazı doksan gün içinde karara bağlar. İdari yargı yolu da açıktır.
m.21|Hacıların kurbanından menfaat sağlayan acenta ne kadar süreyle men edilir?|3 yıl|1 yıl|2 yıl|Süresiz|Kurbanları hiç kestirmemek süresiz men, belirlenen organizasyon dışında kestirmek bir yıl men sebebidir.
m.21|Başkanlıkla sözleşme yapmadan hac veya umre düzenleyen acentaya hangi ceza verilir?|3 yıl men|Kınama|1 yıl men|2 yıl men|Yolcuya yemeği hiç vermemek ise iki yıl men sebebidir.
m.21|Umrecinin yasal süresi içinde dönüşünü kasıtlı olarak sağlamayan acentanın cezası nedir?|1 yıl men|Uyarma|Kınama|2 yıl men|İlan edilen ücretin dışında ilave ücret almak da bir yıl men sebebidir.
m.26|Bir dönemde aynı fiil için birden fazla ceza gerekiyorsa ne yapılır?|Ağır olan uygulanır|Cezalar toplanır|Hafif olan uygulanır|Kurul kura çeker|Ceza verildiği tarihten itibaren hüküm ifade eder ve derhâl uygulanır.`,
AR: `
Nahiv|لَنْ ..... الْمُؤْمِنُ boşluğuna hangisi gelir?|يَكْذِبَ|يَكْذِبُ|يَكْذِبْ|كَذَبَ|Len muzariyi nasbeder.
Nahiv|كَانَ الْجَوُّ ..... boşluğuna hangisi gelir?|بَارِدًا|بَارِدٌ|بَارِدٍ|الْبَارِدُ|Kâne'nin haberi mansuptur.
Nahiv|سَلَّمْتُ عَلَى ..... “babana” anlamı için hangisi gelir?|أَبِيكَ|أَبُوكَ|أَبَاكَ|أَبُكَ|Beş isim harf-i cerden sonra yâ ile mecrur olur.
Nahiv|جَاءَ الطُّلَّابُ إِلَّا ..... boşluğuna hangisi gelir?|خَالِدًا|خَالِدٌ|خَالِدٍ|خَالِدْ|Olumlu ve tam cümlede müstesna mansuptur.
Nahiv|صَلَّيْتُ فِي مَسَاجِدَ كَثِيرَةٍ cümlesinde مَسَاجِدَ neden fethalıdır?|Gayr-i munsarif olduğu için|Mef'ûlün bih olduğu için|Hâl olduğu için|Zarf olduğu için|Müntehe'l-cümû vezni; cer hâlinde fetha alır.
Sarf|اِجْتَمَعَ fiilinin ism-i fâili hangisidir?|مُجْتَمِع|جَامِع|مَجْمُوع|مُجَمِّع|İfti'âl babı.
Sarf|قَالَ fiilinin emr-i hâzırı (müfred müzekker) hangisidir?|قُلْ|قَلْ|اُقْوُلْ|قِلْ|Ecvef vâvî fiilde illet harfi düşer.
Çeviri|لَا يَجُوزُ لِلْمُوَظَّفِ أَنْ يَقْبَلَ الْهَدَايَا cümlesinin çevirisi hangisidir?|Memurun hediye kabul etmesi caiz değildir|Memur hediyeleri geri vermiştir|Memurun hediye vermesi uygun değildir|Memura hediye getirmek gerekmez|Kabile-yakbelü: kabul etmek.
Nahiv|إِنَّ الْمُعَلِّمِينَ ..... boşluğuna hangisi gelir?|حَاضِرُونَ|حَاضِرِينَ|حَاضِرَيْنِ|حَاضِرًا|İnne'nin haberi merfudur; cemi müzekker salim vavla merfu olur.
Nahiv|أَصْبَحَ الْعُمَّالُ ..... boşluğuna hangisi gelir?|نَشِيطِينَ|نَشِيطُونَ|نَشِيطَانِ|نَشِيطٌ|Asbaha, kâne'nin kardeşlerindendir. Haberi mansuptur; cemi müzekker salim yâ ile mansup olur.
Nahiv|Hangisi kâne'nin kardeşlerinden değildir?|لَعَلَّ|ظَلَّ|بَاتَ|مَا زَالَ|Lealle, inne'nin kardeşidir; ismini nasbeder, haberini ref eder.
Nahiv|لَا رَجُلَ فِي الدَّارِ cümlesindeki لَا hangi türdendir?|Cinsini nefyeden lâ|Nehiy lâ'sı|Atıf harfi olan lâ|Zâid lâ|İnne gibi amel eder. Müfred nekre ismi fetha üzere mebnidir.
Nahiv|جَاءَ زَيْدٌ رَاكِبًا cümlesinde رَاكِبًا kelimesinin görevi nedir?|Hâl|Temyiz|Sıfat|Mef'ûlün leh|Fâilin iş sırasındaki durumunu bildirir.
Nahiv|اِشْتَرَيْتُ رِطْلًا زَيْتًا cümlesinde زَيْتًا kelimesinin görevi nedir?|Temyiz|Hâl|Sıfat|Mef'ûlün fîh|Ölçü bildiren kelimedeki kapalılığı giderir.
Nahiv|وَقَفَ الطُّلَّابُ احْتِرَامًا لِلْأُسْتَاذِ cümlesinde احْتِرَامًا kelimesinin görevi nedir?|Mef'ûlün leh|Mef'ûlün bih|Mef'ûlün meah|Mef'ûlün fîh|İşin yapılış sebebini bildirir: saygı göstermek için.
Nahiv|سِرْتُ وَالنَّهْرَ cümlesinde النَّهْرَ kelimesinin görevi nedir?|Mef'ûlün meah|Mef'ûlün bih|Mef'ûlün mutlak|Müstesna|Birliktelik bildiren vavdan sonra gelen mansup isimdir: nehir boyunca yürüdüm.
Nahiv|سَافَرْتُ يَوْمَ الْجُمُعَةِ cümlesinde يَوْمَ kelimesinin görevi nedir?|Mef'ûlün fîh|Mef'ûlün leh|Hâl|Temyiz|İşin zamanını bildirir, zarf da denir.
Nahiv|يَا ..... اللَّهِ boşluğuna hangisi gelir?|عَبْدَ|عَبْدُ|عَبْدِ|عَبْدٌ|Muzaf olan münada mansuptur.
Nahiv|يَا مُحَمَّدُ örneğindeki gibi müfred alem münada nasıl irab edilir?|Damme üzere mebni olur|Fetha ile mansup olur|Kesre ile mecrur olur|Sükûn üzere mebni olur|Mahallen mansup sayılır.
Nahiv|هَذِهِ غُرْفَةُ ..... boşluğuna hangisi gelir?|الْمُعَلِّمِينَ|الْمُعَلِّمُونَ|الْمُعَلِّمُو|مُعَلِّمُونَ|Muzafun ileyh mecrurdur; cemi müzekker salimin cer alameti yâdır.
Nahiv|مُعَلِّمُونَ kelimesi الْمَدْرَسَة kelimesine muzaf olunca hangi biçimi alır?|مُعَلِّمُو الْمَدْرَسَةِ|مُعَلِّمُونَ الْمَدْرَسَةِ|الْمُعَلِّمُونَ الْمَدْرَسَةِ|مُعَلِّمُونَ الْمَدْرَسَةُ|Muzaftan tenvin, tesniye ve cemi nûnu ile harf-i tarif düşer.
Nahiv|عِنْدِي خَمْسَةَ عَشَرَ ..... boşluğuna hangisi gelir?|كِتَابًا|كِتَابٍ|كُتُبٍ|كُتُبًا|11-99 arasında sayılan tekil ve mansup gelir.
Nahiv|فِي الْمَكْتَبَةِ مِائَةُ ..... boşluğuna hangisi gelir?|كِتَابٍ|كِتَابًا|كُتُبٍ|كُتُبًا|Yüz ve binden sonra sayılan tekil ve mecrur gelir.
Nahiv|..... الْمُوَظَّفُونَ إِلَى الْعَمَلِ boşluğuna hangisi gelir?|حَضَرَ|حَضَرُوا|حَضَرَا|حَضَرْنَ|Fâil açık isim olunca fiil ondan önce tekil gelir.
Nahiv|الْمُوَظَّفُونَ لَمْ ..... boşluğuna hangisi gelir?|يَتَأَخَّرُوا|يَتَأَخَّرُونَ|يَتَأَخَّرْ|يَتَأَخَّرُ|Ef'âl-i hamse, nûnun düşmesiyle cezmedilir.
Nahiv|Ef'âl-i hamse merfu iken alameti nedir?|Nûnun bulunması|Açık damme|Gizli damme|Vavın düşmesi|Nasb ve cezimde bu nûn düşer: يَكْتُبُونَ ، لَنْ يَكْتُبُوا
Nahiv|إِنْ تَجْتَهِدْ ..... boşluğuna hangisi gelir?|تَنْجَحْ|تَنْجَحُ|تَنْجَحَ|تَنْجَحِينَ|İn, hem şart fiilini hem cevap fiilini cezmeder.
Nahiv|Hangisi muzari fiili cezmeder?|لَمَّا|كَيْ|أَنْ|لَنْ|Diğerleri nasbeder. Lemmâ “henüz ...madı” anlamı verir.
Nahiv|أَكْرَمَ زَيْدٌ عَمْرًا cümlesinin meçhulü hangisidir?|أُكْرِمَ عَمْرٌو|أُكْرِمَ زَيْدٌ|أُكْرِمَ عَمْرًا|أَكْرَمَ عَمْرٌو|Fâil düşer, mef'ûlün bih nâib-i fâil olarak merfu olur.
Nahiv|نِعْمَ الرَّجُلُ زَيْدٌ cümlesinde زَيْدٌ kelimesine ne denir?|Mahsus bi'l-medh|Mef'ûlün mutlak|Nâib-i fâil|Temyiz|Övülen kişidir. Ni'me'nin fâili الرَّجُلُ kelimesidir.
Nahiv|مَا أَجْمَلَ السَّمَاءَ cümlesi neyi ifade eder?|Şaşma ve hayranlık|Olumsuzluk|Yasaklama|Karşılaştırma|Teaccüb kalıbıdır: Gökyüzü ne kadar güzel!
Nahiv|قَرَأْتُ كِتَابَيْنِ ..... boşluğuna hangisi gelir?|مُفِيدَيْنِ|مُفِيدَانِ|مُفِيدِينَ|مُفِيدًا|Sıfat mevsufuna irab, sayı, cinsiyet ve belirlilikte uyar.
Nahiv|هَذِهِ كُتُبٌ ..... boşluğuna hangisi gelir?|مُفِيدَةٌ|مُفِيدُونَ|مُفِيدٌ|مُفِيدَةً|Akılsız varlıkların çoğulu tekil müennes kabul edilir.
Nahiv|ذَهَبَ أَخُوكَ cümlesinde أَخُوكَ kelimesinin ref alameti nedir?|Vav|Damme|Elif|Nûnun bulunması|Beş isimdendir; yâ-i mütekellim dışında bir kelimeye muzaf olunca vavla merfu olur.
Nahiv|حَضَرَ الطُّلَّابُ كُلُّهُمْ cümlesinde كُلُّهُمْ kelimesinin görevi nedir?|Tekid|Sıfat|Hâl|Haber|Manevî tekiddir, tekid ettiği kelimenin irabına uyar.
Nahiv|Hangisi murebdir?|كِتَابٌ|هَؤُلَاءِ|الَّذِينَ|أَيْنَ|İşaret isimleri, ism-i mevsuller ve soru isimlerinin çoğu mebnidir.
Nahiv|رَأَيْتُ ..... boşluğuna hangisi gelir?|الْمُسْلِمَاتِ|الْمُسْلِمَاتَ|الْمُسْلِمَاتُ|مُسْلِمَاتٌ|Cemi müennes salim, fetha yerine kesre ile mansup olur.
Nahiv|مَا هَذَا بَشَرًا (Yûsuf 31) ifadesinde بَشَرًا neden mansuptur?|Leyse gibi amel eden mâ'nın haberi olduğu için|Hâl olduğu için|Temyiz olduğu için|Gizli bir fiilin mef'ûlü olduğu için|Hicaz lehçesinde mâ, leyse gibi haberini nasbeder.
Nahiv|إِنَّمَا الْأَعْمَالُ بِالنِّيَّاتِ hadisinde الْأَعْمَالُ neden merfudur?|Mâ, inne'nin amelini engellediği için|İnne'nin haberi olduğu için|Gizli bir fiilin fâili olduğu için|İnne ismini ref ettiği için|Mâ-i kâffe inne'nin amelini durdurur, sonrası mübteda olur.
Nahiv|جَاءَتِ الْمُعَلِّمَةُ ..... تُدَرِّسُ الْقُرْآنَ boşluğuna hangisi gelir?|الَّتِي|الَّذِي|اللَّتَانِ|اللَّاتِي|İsm-i mevsul, tekil müennes kelimeye uyar.
Nahiv|نَجَحَ الطُّلَّابُ غَيْرَ ..... boşluğuna hangisi gelir?|خَالِدٍ|خَالِدًا|خَالِدٌ|خَالِدُ|Gayr'dan sonra gelen müstesna, muzafun ileyh olarak mecrurdur.
Nahiv|فِي الْمَسْجِدِ إِمَامٌ cümlesinde إِمَامٌ kelimesinin görevi nedir?|Sona alınmış mübteda|Haber|Fâil|Sıfat|Mübteda nekre, haber harf-i cerli olunca haber öne geçer.
Sarf|وَعَدَ fiilinin muzarisi hangisidir?|يَعِدُ|يَوْعِدُ|يُوعَدُ|يَعُودُ|Misal vâvî fiilde bu babda vav düşer.
Sarf|وَعَدَ gibi ilk harfi illetli fiile ne denir?|Misal|Ecvef|Nâkıs|Mehmûz|Orta harfi illetli ise ecvef, son harfi illetli ise nâkıs olur.
Sarf|رَمَى gibi son harfi illetli fiile ne denir?|Nâkıs|Ecvef|Misal|Muzaaf|Ecvefe örnek قَالَ ، misale örnek وَعَدَ
Sarf|وَقَى gibi ilk ve son harfi illetli fiile ne denir?|Lefîf-i mefrûk|Lefîf-i makrûn|Ecvef|Muzaaf|İki illet harfi yan yana ise makrûn olur: طَوَى
Sarf|رَدَّ fiilinin “geri verdim” anlamındaki çekimi hangisidir?|رَدَدْتُ|رَدَّتُ|رَدْتُ|رَدَّيْتُ|Muzaaf fiilde harekeli ref zamiri gelince idgam açılır.
Sarf|بَاعَ fiilinin “sattım” anlamındaki çekimi hangisidir?|بِعْتُ|بُعْتُ|بَاعْتُ|بَيَعْتُ|Ecvef yâî fiilde illet harfi düşer, ilk harf kesre alır.
Sarf|دَعَا fiilinin “onlar çağırıyorlar” (müzekker) anlamındaki çekimi hangisidir?|يَدْعُونَ|يَدْعُوُونَ|يَدْعَوْنَ|يَدْعِينَ|Nâkıs vâvî fiilde kök vavı düşer, kalan vav çoğul zamiridir.
Sarf|تَعَلَّمَ fiili hangi baptandır?|Tefa''ul|Tef'îl|Tefâul|Müfâale|Masdarı تَعَلُّم
Sarf|تَعَاوَنَ fiilinin babı en çok hangi anlamı verir?|Karşılıklı yapma|İsteme|Renk ve kusur|Geçişli kılma|Tefâul babı, müşareket bildirir: yardımlaştı.
Sarf|İstif'âl babının en yaygın anlamı hangisidir?|Talep|Müşareket|Teksir|Renk ve kusur|اِسْتَغْفَرَ bağışlanma diledi demektir.
Sarf|اِنْكَسَرَ fiili hangi baptandır?|İnfi'âl|İfti'âl|İf'âl|İstif'âl|Mutavaat bildirir: kırdım, kırıldı.
Sarf|اِحْمَرَّ fiili hangi baptandır?|İf'ilâl|İf'âl|İfti'âl|Tef'îl|Renk ve kusur bildirir: kızardı.
Sarf|أَرْسَلَ fiilinin ism-i mef'ûlü hangisidir?|مُرْسَل|مُرْسِل|مَرْسُول|رَاسِل|Mezid fiilde muzarinin başı ötreli mîm olur; sondan bir önceki harf ism-i mef'ûlde fetha alır.
Sarf|Hangisi ism-i âlettir?|مِفْتَاح|مَكْتَب|مَسْجِد|كَاتِب|Mif'âl, ism-i âlet vezinlerindendir. Diğerleri yer ve fâil bildirir.
Sarf|Hangisi ism-i mekândır?|مَلْعَب|مِبْرَد|لَاعِب|أَكْبَر|Mef'al vezni: oyun yeri.
Sarf|أَكْبَر kelimesinin müennesi hangisidir?|كُبْرَى|كَبِيرَة|كَبْرَاء|أَكْبَرَة|İsm-i tafdilin müennesi fu'lâ veznindedir.
Sarf|اِزْدَحَمَ fiili hangi baptandır?|İfti'âl|İnfi'âl|İf'ilâl|İstif'âl|Kökü زحم ; ze harfinden sonra gelen tâ, dâla dönüşmüştür.
Sarf|زَكَّى fiilinin masdarı hangisidir?|تَزْكِيَة|زَكَاوَة|إِزْكَاء|تَزَكٍّ|Tef'îl babında son harfi illetli fiilin masdarı tef'ile veznindedir.
Sarf|أَقَامَ fiilinin masdarı hangisidir?|إِقَامَة|قِيَام|تَقْوِيم|اِسْتِقَامَة|İf'âl babındaki ecvef fiilde düşen harfin yerine sona tâ gelir.
Sarf|جَاهَدَ fiilinin iki masdarı hangisidir?|مُجَاهَدَة ve جِهَاد|تَجْهِيد ve جُهْد|اِجْتِهَاد ve جَهْد|إِجْهَاد ve تَجَاهُد|Müfâale babının masdarları müfâale ve fiâldir.
Sarf|قِنَا عَذَابَ النَّارِ (Bakara 201) duasındaki emir hangi fiildendir?|وَقَى|قَالَ|قَامَ|لَقِيَ|Lefîf-i mefrûkta iki illet harfi de düşer, emir tek harf kalır: bizi koru.
Sarf|قَلَم kelimesinin ism-i tasgiri hangisidir?|قُلَيْم|أَقْلَام|قَلَّام|مِقْلَمَة|Üç harfli isim fuayl vezniyle küçültülür.
Belâgat|إِيَّاكَ نَعْبُدُ ifadesinde mef'ûlün öne alınması hangi anlamı kazandırır?|Yalnızca sana kulluk ederiz|Sana da kulluk ederiz|Sana kulluk edelim mi|Sana kulluk etmiştik|Takdim burada kasr bildirir.
Belâgat|الْعِلْمُ كَالنُّورِ teşbihinde كَ harfine ne denir?|Teşbih edatı|Müşebbeh|Müşebbehün bih|Vech-i şebeh|Benzeyen ilim, kendisine benzetilen nurdur.
Belâgat|Teşbih-i beliğde hangi öğeler söylenmez?|Teşbih edatı ve vech-i şebeh|Müşebbeh ve müşebbehün bih|Yalnızca müşebbehün bih|Müşebbeh ve teşbih edatı|Örnek: الْعِلْمُ نُورٌ
Belâgat|Cömert biri için “külü çok” anlamında كَثِيرُ الرَّمَادِ denmesi hangi sanattır?|Kinaye|Teşbih|Cinas|Tıbak|Külün çokluğu, misafir için çok yemek pişirildiğini anlatır.
Belâgat|وَاسْأَلِ الْقَرْيَةَ (Yûsuf 82) ifadesinde hangi sanat vardır?|Mecaz-ı mürsel|Teşbih|Tıbak|Cinas|Köy söylenmiş, köy halkı kastedilmiştir.
Belâgat|يُحْيِي وَيُمِيتُ ifadesindeki sanat hangisidir?|Tıbak|Cinas|Kinaye|Teşbih|Yaşatmak ve öldürmek gibi iki zıt anlam bir arada gelmiştir.
Belâgat|Hangisi inşâî cümledir?|اُكْتُبِ الدَّرْسَ|كَتَبْتُ الدَّرْسَ|الدَّرْسُ سَهْلٌ|يُكْتَبُ الدَّرْسُ|Emir, nehiy, soru, temenni ve nida inşâdır; doğru veya yalan denemez.
Ayet|إِنَّمَا يَخْشَى اللَّهَ مِنْ عِبَادِهِ الْعُلَمَاءُ (Fâtır 28) ayetinde fâil hangisidir?|الْعُلَمَاءُ|اللَّهَ|عِبَادِهِ|Gizli zamir|Lafza-i celâl öne geçmiş mef'ûldür: Allah'tan ancak âlim kulları gereğince korkar.
Ayet|وَاشْتَعَلَ الرَّأْسُ شَيْبًا (Meryem 4) ayetinde شَيْبًا kelimesinin görevi nedir?|Temyiz|Mef'ûlün leh|Mef'ûlün fîh|Mef'ûlün bih|Aslı fâildir: baştaki ak tutuştu.
Ayet|وَإِذِ ابْتَلَى إِبْرَاهِيمَ رَبُّهُ (Bakara 124) ayetinde fâil hangisidir?|رَبُّهُ|إِبْرَاهِيمَ|Gizli zamir|إِذِ|Rabbi İbrahim'i sınadı. Fâil, zamiri mef'ûle döndüğü için sona alınmıştır.
Ayet|كُتِبَ عَلَيْكُمُ الصِّيَامُ (Bakara 183) ayetinde الصِّيَامُ kelimesinin görevi nedir?|Nâib-i fâil|Fâil|Mübteda|Mef'ûlün bih|Fiil meçhuldür: Oruç size farz kılındı.
Ayet|وَكَلَّمَ اللَّهُ مُوسَى تَكْلِيمًا (Nisâ 164) ayetinde تَكْلِيمًا kelimesinin görevi nedir?|Mef'ûlün mutlak|Mef'ûlün leh|Temyiz|Hâl|Fiilin kendi masdarıdır, tekid bildirir.
Ayet|وَكَانَ اللَّهُ غَفُورًا رَحِيمًا ayetinde غَفُورًا neden mansuptur?|Kâne'nin haberi olduğu için|Hâl olduğu için|Temyiz olduğu için|Kâne'nin ismi olduğu için|Lafza-i celâl kâne'nin ismidir ve merfudur.
Ayet|لِنْتَ لَهُمْ (Âl-i İmrân 159) ifadesindeki fiilin kökü hangisidir?|ل ي ن|ل و ن|ن ي ل|و ل ي|Yumuşak davrandın demektir.
Ayet|قَدْ أَفْلَحَ الْمُؤْمِنُونَ (Mü'minûn 1) ayetinde قَدْ hangi anlamı verir?|Kesinlik|Azlık|Olumsuzluk|Şart|Mazi fiille tahkik bildirir. Muzariyle çoğu zaman azlık veya ihtimal anlatır.
Çeviri|إِنَّ اللَّهَ يَأْمُرُكُمْ أَنْ تُؤَدُّوا الْأَمَانَاتِ إِلَى أَهْلِهَا (Nisâ 58) ayetinin anlamı hangisidir?|Allah size emanetleri ehline vermenizi emreder|Allah size ailenize karşı güvenilir olmanızı emreder|Allah size emanetleri geri istemenizi emreder|Allah size emanet almaktan kaçınmanızı emreder|Ehl burada emanetin sahibi ve layık olanıdır.
Çeviri|وَإِذَا حَكَمْتُمْ بَيْنَ النَّاسِ أَنْ تَحْكُمُوا بِالْعَدْلِ (Nisâ 58) ayetinin anlamı hangisidir?|İnsanlar arasında hükmettiğinizde adaletle hükmetmenizi|İnsanlar adaletle hükmettiğinde onlara uymanızı|İnsanlar arasında hüküm vermekten kaçınmanızı|Adil insanların hükmüne başvurmanızı|Ayetin başındaki “emreder” fiiline bağlıdır.
Çeviri|لَا ضَرَرَ وَلَا ضِرَارَ hadisinin anlamı hangisidir?|Zarar vermek de zarara zararla karşılık vermek de yoktur|Zarar gören, zararı kadar karşılık verebilir|Zarara uğrayan kişi sorumlu değildir|Zararın azı ile çoğu birbirine denktir|Mecelle'nin de kaidelerindendir.
Çeviri|الْبَيِّنَةُ عَلَى الْمُدَّعِي وَالْيَمِينُ عَلَى مَنْ أَنْكَرَ sözünün anlamı hangisidir?|Delil iddia edene, yemin inkâr edene düşer|Delil inkâr edene, yemin iddia edene düşer|Hem delil hem yemin iddia edene düşer|Delil yoksa iki taraf da yemin eder|İspat yükünü anlatan yargılama kaidesidir.
Çeviri|كُلُّكُمْ رَاعٍ وَكُلُّكُمْ مَسْؤُولٌ عَنْ رَعِيَّتِهِ hadisinin anlamı hangisidir?|Hepiniz çobansınız ve hepiniz güttüğünüzden sorumlusunuz|Hepiniz yöneticinize itaatten sorumlusunuz|Her yönetici yalnızca kendinden sorumludur|Her toplum layık olduğu yöneticiyi bulur|Râî: gözeten, çoban. Raiyye: gözetilen.
Çeviri|يَجِبُ عَلَى الْمُفَتِّشِ أَنْ يَكُونَ مُحَايِدًا cümlesinin çevirisi hangisidir?|Müfettişin tarafsız olması gerekir|Müfettişin hazır bulunması gerekir|Müfettiş tarafsız olduğunu söyledi|Müfettişin gizli davranması gerekir|Muhâyid: tarafsız.
Çeviri|قَدَّمَ الْمُفَتِّشُ تَقْرِيرَهُ قَبْلَ انْتِهَاءِ الْمُدَّةِ cümlesinin çevirisi hangisidir?|Müfettiş raporunu süre bitmeden sundu|Müfettiş raporunu süre bittikten sonra sundu|Müfettiş raporu için ek süre istedi|Müfettişin raporu süre bitmeden geri çevrildi|Kaddeme: sundu. İntihâü'l-müdde: sürenin bitmesi.
Çeviri|لَا يُعَاقَبُ الْمُوَظَّفُ قَبْلَ أَنْ يُسْمَعَ دِفَاعُهُ cümlesinin çevirisi hangisidir?|Savunması dinlenmeden memura ceza verilmez|Memur savunma yapmazsa ceza almaz|Savunmasını veren memur cezalandırılmaz|Memur savunmasını dinletmek zorundadır|Yuâkabu ve yüsmea fiilleri meçhuldür.
Çeviri|الْقَرَارُ نَافِذٌ مِنْ تَارِيخِ نَشْرِهِ cümlesinin çevirisi hangisidir?|Karar yayımlandığı tarihten itibaren yürürlüktedir|Karar yazıldığı tarihte iptal edilmiştir|Kararın yayım tarihi henüz belli değildir|Karar yayımlanmadan önce uygulanmıştır|Nâfiz: yürürlükte, geçerli.
Çeviri|“Müftü camiyi ziyaret etti” cümlesinin Arapçası hangisidir?|زَارَ الْمُفْتِي الْمَسْجِدَ|زَارَ الْمُفْتِيَ الْمَسْجِدُ|يَزُورُ الْمُفْتِي الْمَسْجِدَ|زَارَ الْمُفْتِي الْمَسْجِدُ|Müftî fâildir, dammesi gizlidir. Mescid mef'ûl olarak mansuptur.
Çeviri|“Memurlar toplantıya gelmeyecekler” cümlesinin Arapçası hangisidir?|لَنْ يَحْضُرَ الْمُوَظَّفُونَ الِاجْتِمَاعَ|لَمْ يَحْضُرِ الْمُوَظَّفُونَ الِاجْتِمَاعَ|مَا حَضَرَ الْمُوَظَّفُونَ الِاجْتِمَاعَ|لَا يَحْضُرِ الْمُوَظَّفُونَ الِاجْتِمَاعَ|Len gelecek zamanı olumsuz yapar.
Kelime|تَفْتِيش kelimesinin anlamı hangisidir?|Denetim|Savunma|Atama|Açıklama|Müfettiş aynı kökün ism-i fâilidir. Soruşturma için تَحْقِيق kullanılır.
Kelime|عُقُوبَةٌ تَأْدِيبِيَّةٌ terkibinin anlamı hangisidir?|Disiplin cezası|Para cezası|Eğitim yardımı|Ödül yönetmeliği|Te'dîb: terbiye etme, yola getirme.
Kelime|إِجَازَةٌ مَرَضِيَّةٌ terkibinin anlamı hangisidir?|Hastalık izni|Hastane ziyareti|Sağlık raporu ücreti|Doğum yardımı|İcâze burada izin demektir.
Kelime|Memuriyette اِسْتِقَالَة ne demektir?|İstifa|Terfi|Emeklilik|Nakil|Emeklilik için تَقَاعُد ، terfi için تَرْقِيَة kullanılır.`,
DIN: `
Tefsir|Kur'an'ın ilk inen ayetleri hangi suredendir?|Alak|Fâtiha|Müddessir|Kalem|Alak suresinin ilk beş ayeti.
Hadis|Senedin sonunda sahabenin düştüğü, tâbiînin doğrudan Hz. Peygamber'den naklettiği hadise ne denir?|Mürsel|Muallak|Mevkuf|Müdelles|Muallakta senedin baş tarafından ravi düşer.
Hadis|Sahabenin sözü ve fiili olarak nakledilen habere ne denir?|Mevkuf|Merfû|Maktû|Mürsel|Merfû Hz. Peygamber'e, maktû tâbiîne aittir.
Fıkıh|Hanefîlere göre delili zannî olan bağlayıcı emre ne denir?|Vacip|Farz|Müstehap|Mendup|Farz kat'î delille sabittir.
Fıkıh|Zekâtın verileceği sınıflar hangi surede sayılır?|Tevbe|Bakara|Nisâ|Enfâl|Tevbe 60, sekiz sınıf.
Siyer|Hudeybiye Antlaşması hicretin kaçıncı yılındadır?|6|5|7|8|Miladi 628.
Siyer|Hz. Peygamber'in vefatında halife seçimi nerede yapıldı?|Benî Sâide sakîfesi|Mescid-i Nebevî|Dârülerkam|Kubâ Mescidi|Hz. Ebû Bekir'e burada biat edildi.
Akaid|Hangisi sübûtî sıfatlardandır?|İrade|Kıdem|Beka|Vahdaniyet|Diğerleri selbî (tenzihî) sıfatlardır.
Kur'an|Hangi surenin başında besmele yoktur?|Tevbe|Neml|Enfâl|Mâide|Neml suresinde ise besmele bir de 30. ayetin içinde geçer.
Kur'an|Kur'an'ın en uzun ayeti hangi konudadır?|Borçlanma ve borcun yazılması|Mirasın paylaştırılması|Orucun hükümleri|Abdest ve teyemmüm|Müdâyene ayeti, Bakara 282.
Kur'an|Hz. Ebû Bekir döneminde Kur'an'ı toplama işi kime verildi?|Zeyd b. Sâbit|Abdullah b. Mes'ûd|Übey b. Kâ'b|Abdullah b. Abbas|Yemâme'de çok sayıda hafızın şehit olması üzerine toplandı.
Kur'an|Kur'an hangi halife döneminde çoğaltılıp şehirlere gönderildi?|Hz. Osman|Hz. Ömer|Hz. Ebû Bekir|Hz. Ali|Heyetin başında yine Zeyd b. Sâbit vardı.
Kur'an|Kur'an metnine hareke işaretlerini ilk koyan kimdir?|Ebü'l-Esved ed-Düelî|Nasr b. Âsım|Haccâc b. Yûsuf|İmam Âsım|Bugünkü hareke biçimi Halîl b. Ahmed'e dayanır.
Kur'an|Ülkemizde okunan kıraat hangi imam ve ravisine aittir?|Âsım, Hafs rivayeti|Nâfi', Verş rivayeti|Ebû Amr, Dûrî rivayeti|İbn Kesîr, Kunbül rivayeti|Kuzey Afrika'da ise Nâfi' kıraatinin Verş rivayeti yaygındır.
Tefsir|Bir surenin Medenî sayılmasında en çok kabul gören ölçüt hangisidir?|Hicretten sonra inmesi|Medine şehrinde inmesi|Müminlere hitap etmesi|Hüküm ayeti içermesi|Ölçüt zamandır; hicretten sonra Mekke'de inen ayet de Medenîdir.
Tefsir|Hangisi Mekkî surelerin özelliklerindendir?|Tevhid ve ahiret konularının öne çıkması|Miras ve ceza hükümlerinin ayrıntılı anlatılması|Münafıkların sıkça anılması|Ehl-i kitapla tartışmaların geniş yer tutması|Mekkî surelerde ayetler çoğunlukla kısadır; hükümler daha çok Medine'de indi.
Tefsir|Esbâb-ı nüzûl ne demektir?|Ayetlerin inişine sebep olan olay veya sorular|Ayetlerin iniş sırasını gösteren listeler|Ayetlerden çıkarılan hükümlerin gerekçeleri|Surelerin birbiriyle anlam ilişkisi|Vâhidî'nin Esbâbü'n-nüzûl'ü bu alanın bilinen eserlerindendir.
Tefsir|“İtibar lafzın umumunadır, sebebin hususiliğine değil” kaidesi neyi anlatır?|Belli bir olay için inen ayetin hükmü benzerlerini de kapsar|Ayetin hükmü yalnızca iniş sebebi olan kişiye aittir|İniş sebebi bilinmeyen ayetten hüküm çıkarılamaz|Genel lafızlar her zaman tahsis edilmiş sayılır|Cumhurun görüşüdür.
Tefsir|Zemahşerî'nin dil ve belagat yönü ağır basan tefsiri hangisidir?|el-Keşşâf|Mefâtîhu'l-gayb|Câmiu'l-beyân|Medârikü't-tenzîl|Zemahşerî itikadda Mu'tezilî, fıkıhta Hanefîdir.
Tefsir|Taberî'nin rivayet tefsirinin başında gelen eseri hangisidir?|Câmiu'l-beyân|Tefsîru'l-Kur'âni'l-azîm|Envârü't-tenzîl|ed-Dürrü'l-mensûr|Tefsîru'l-Kur'âni'l-azîm İbn Kesîr'in, Envârü't-tenzîl Beydâvî'nindir.
Tefsir|Hangisi ahkâm tefsiridir?|Cessâs'ın Ahkâmü'l-Kur'ân'ı|Râzî'nin Mefâtîhu'l-gayb'ı|Beydâvî'nin Envârü't-tenzîl'i|Kuşeyrî'nin Letâifü'l-işârât'ı|Letâifü'l-işârât işârî tefsirdir. Kurtubî'nin tefsiri de ahkâm ağırlıklıdır.
Tefsir|“Hak Dini Kur'an Dili” kimin eseridir?|Elmalılı Muhammed Hamdi Yazır|Ömer Nasuhi Bilmen|Hasan Basri Çantay|Mehmed Vehbi Efendi|Diyanet İşleri Reisliği adına hazırlanmıştır.
Tefsir|“Tercümânü'l-Kur'ân” diye anılan sahabi kimdir?|Abdullah b. Abbas|Abdullah b. Ömer|Muâz b. Cebel|Zeyd b. Sâbit|Mekke tefsir okulunun öncüsüdür.
Tefsir|İsrâiliyat ne demektir?|Çoğu Yahudi ve Hristiyan kültüründen tefsire geçen rivayetler|İsrâ suresinin tefsirine dair rivayetler|İsrâ ve mirac olayını anlatan sahih hadisler|İsrailoğullarından söz eden ayetler|Dinin esaslarına aykırı olanlar reddedilir.
Tefsir|İçki kesin olarak hangi ayetle yasaklandı?|Mâide 90|Bakara 219|Nisâ 43|Nahl 67|Yasak aşamalı geldi; son aşama Mâide 90-91'dir.
Tefsir|Anlamı açık olup başka yoruma kapalı ayete ne denir?|Muhkem|Müteşâbih|Mensuh|Mücmel|Bu ayrım Âl-i İmrân 7'ye dayanır.
Tefsir|Bir şer'î hükmün daha sonra gelen şer'î delille kaldırılmasına ne denir?|Nesih|Tahsis|Takyid|Tevil|Kaldıran nâsih, kaldırılan mensuh adını alır.
Hadis|Hadisi nakleden ravilerin zincirine ne denir?|Sened|Metin|Tarîk-i ta'lîk|Müsned|Metin, senedden sonra gelen asıl sözdür.
Hadis|Yalan üzere birleşmeleri mümkün olmayan toplulukların her tabakada naklettiği habere ne denir?|Mütevâtir|Meşhur|Azîz|Garîb|Kesin bilgi ifade eder. Diğerleri âhâd haberdir.
Hadis|Bir tabakada tek ravinin kaldığı hadise ne denir?|Garîb|Azîz|Meşhur|Mütevâtir|Azîzde en az iki, meşhurda en az üç ravi bulunur.
Hadis|Senedin herhangi bir yerinden peş peşe iki ravinin düştüğü hadise ne denir?|Mu'dal|Mürsel|Müdrec|Mevkuf|Düşen raviler ayrı yerlerdeyse munkatı denir.
Hadis|Senedin baş tarafından bir veya daha çok ravisi düşen hadise ne denir?|Muallak|Mürsel|Müdelles|Maktû|Mürselde sonda, sahabe tarafında düşme vardır.
Hadis|Ravinin, görüştüğü hocadan duymadığı hadisi duymuş izlenimi vererek aktarmasına ne denir?|Tedlîs|İdrâc|Tahrîc|İhtilât|Bu hadise müdelles denir.
Hadis|Uydurulup Hz. Peygamber'e nispet edilen söze ne denir?|Mevzû|Metrûk|Münker|Şâz|Uydurma olduğu belirtilmeden nakledilmesi haramdır.
Hadis|Güvenilir ravinin kendinden daha güvenilir ravilere aykırı rivayetine ne denir?|Şâz|Mütâbi'|Müdrec|Mu'dal|Zayıf ravinin güvenilire aykırı rivayetine münker denir.
Hadis|Manası Allah'a, sözü Hz. Peygamber'e ait kabul edilen hadise ne denir?|Kudsî hadis|Merfû hadis|Müsned hadis|Mevkuf hadis|Kur'an'dan farkı: namazda okunmaz, i'câzı yoktur.
Hadis|En çok hadis rivayet eden sahabi kimdir?|Ebû Hüreyre|Abdullah b. Ömer|Enes b. Mâlik|Hz. Âişe|Binden fazla rivayeti olan sahabilere müksirûn denir.
Hadis|Hadislerin resmen derlenmesini (tedvin) hangi halife istedi?|Ömer b. Abdülazîz|Hz. Ömer|Hârûnürreşîd|Abdülmelik b. Mervân|Bu işte İbn Şihâb ez-Zührî öne çıkmıştır.
Hadis|Buhârî ile Müslim'in birlikte rivayet ettiği hadise ne denir?|Müttefekun aleyh|Mütevâtir|Müsned|Müselsel|Sahih hadislerin en üst derecesi sayılır.
Hadis|el-Muvatta' kimin eseridir?|İmam Mâlik|Ahmed b. Hanbel|İmam Şâfiî|Dârimî|Müsned Ahmed b. Hanbel'indir.
Hadis|Hasen hadisi sahihten ayıran nedir?|Ravisinin zabtının daha gevşek olması|Senedinde kopukluk bulunması|Ravisinin adil olmaması|Sahabe sözü olması|Diğer şartlarda sahihle aynıdır, onunla da amel edilir.
Hadis|Hadis ravilerinin güvenilirliğini inceleyen ilme ne denir?|Cerh ve ta'dîl|Garîbü'l-hadîs|Esbâbü vürûdi'l-hadîs|Muhtelifü'l-hadîs|Garîbü'l-hadîs, az bilinen kelimeleri açıklar.
Usul|Fıkıh usulünün konusu nedir?|Şer'î deliller ve bunlardan hüküm çıkarma yolları|Mükellefin fiillerinin tek tek hükümleri|İman esaslarının aklî ispatı|Ravilerin güvenilirlik dereceleri|Mükellefin fiilleri fıkhın konusudur.
Usul|Müctehidlerin bir devirde şer'î bir hüküm üzerinde birleşmesine ne denir?|İcmâ|Örf|İstihsan|İstishâb|Bir kısmının açıklayıp diğerlerinin susmasına sükûtî icmâ denir.
Usul|Şaraptaki sarhoş etme özelliği, kıyasın hangi rüknüdür?|İllet|Asıl|Fer'|Aslın hükmü|Şarap asıl, haramlık hüküm, diğer sarhoş ediciler fer'dir.
Usul|Aksine delil bulunmadıkça eski durumun devam ettiğini kabul etmeye ne denir?|İstishâb|İstihsan|Istıslâh|Sedd-i zerâi'|Örnek: Abdest aldığını kesin bilenin bozulduğundan şüphe etmesi abdesti bozmaz.
Usul|Kötülüğe götüren yolun kapatılmasına ne denir?|Sedd-i zerâi'|Maslahat-ı mürsele|Şer'u men kablenâ|İstihsan|Aslında mübah olan şey, haram sonuca götürdüğü için yasaklanır.
Usul|Nassların ne kabul ne reddettiği yararı esas alarak hüküm vermeye ne denir?|Maslahat-ı mürsele|Kıyas-ı celî|İstishâb|Mefhûm-i muhâlefet|İstıslâh da denir.
Usul|Sebep, şart ve mâni hangi hüküm türüne girer?|Vaz'î hüküm|Teklifî hüküm|Tahyîrî hüküm|Azîmet|Farz, haram, mübah gibi hükümler teklifîdir.
Usul|Hanefîlere göre delili zannî olan kesin yasağa ne denir?|Tahrîmen mekruh|Haram|Tenzîhen mekruh|Mübah|Haramın delili kat'îdir; tahrîmen mekruh vacibin karşılığıdır.
Usul|“Anne babana öf bile deme” (İsrâ 23) ayetinden dövmenin de yasak olduğunun anlaşılması Hanefîlerde hangi delalettir?|Nassın delaleti|Nassın ibaresi|Nassın işareti|Nassın iktizası|Ortak illet, yani eziyet, dili bilen herkesçe anlaşılır.
Usul|Hangisi zarûriyyâttan sayılan beş temel değerden değildir?|Makamın korunması|Aklın korunması|Neslin korunması|Malın korunması|Beş değer: din, can, akıl, nesil, mal.
Usul|“Beraat-i zimmet asıldır” kaidesi neyi anlatır?|Aksi ispatlanmadıkça kişi borçsuz ve suçsuz sayılır|Borcunu ödeyen kişiden belge istenmez|Suçunu itiraf eden kişi affedilir|Zimmetine mal geçiren kişi onu öder|Mecelle'nin küllî kaidelerindendir.
Usul|“Şek ile yakîn zâil olmaz” kaidesi neyi anlatır?|Kesin bilinen şey şüpheyle ortadan kalkmaz|Şüpheli işten uzak durmak farzdır|Kesin bilgi ancak yeminle elde edilir|Şüphe eden kişinin ibadeti geçersizdir|Mecelle'nin 4. maddesidir.
Fıkıh|Hanefî mezhebine göre guslün farzları hangileridir?|Ağza su vermek, burna su vermek, bütün vücudu yıkamak|Niyet etmek, başı meshetmek, bütün vücudu yıkamak|Besmele çekmek, elleri yıkamak, bütün vücudu yıkamak|Abdest almak, niyet etmek, üç defa yıkanmak|Niyet Hanefîlerde sünnettir.
Fıkıh|Hanefî mezhebine göre hangisi abdesti bozmaz?|Kadına dokunmak|Yaradan kan akması|Ağız dolusu kusmak|Yan yatarak uyumak|Şâfiîlere göre yabancı kadının tenine dokunmak abdesti bozar.
Fıkıh|Teyemmümün farzları Hanefîlere göre hangileridir?|Niyet, yüzü mesh, kolları mesh|Niyet, yüzü mesh, ayakları mesh|Besmele, başı mesh, kolları mesh|Niyet, ağza ve burna su vermek|Eller temiz toprağa iki defa vurulur.
Fıkıh|Hanefî mezhebine göre hangisi namazın vaciplerindendir?|Fâtiha okumak|Kıyamda durmak|Secde etmek|Rükû etmek|Diğerleri farzdır. Kur'an'dan bir miktar okumak farz, Fâtiha okumak vaciptir.
Fıkıh|Namazda vaciplerden biri unutularak terk edilirse ne gerekir?|Sehiv secdesi|Namazı hemen bozmak|Tilavet secdesi|Hiçbir şey gerekmez|Farz terk edilirse sehiv secdesi yetmez.
Fıkıh|Hanefî mezhebine göre hangisi vacip değildir?|Teravih namazı|Vitir namazı|Bayram namazı|Kurban kesmek|Teravih sünnet-i müekkededir.
Fıkıh|Cenaze namazının hükmü nedir?|Farz-ı kifâye|Farz-ı ayın|Vacip|Sünnet-i müekkede|Bir kısım Müslüman kılınca diğerlerinden sorumluluk düşer.
Fıkıh|Seferî olan kişi hangi namazın farzını kısaltır?|Yatsı|Akşam|Sabah|Cuma|Dört rekâtlı farzlar iki rekât kılınır, diğerleri kısaltılmaz.
Fıkıh|Altın ve ticaret malında zekât oranı nedir?|Kırkta bir|Onda bir|Yirmide bir|Beşte bir|Öşürde oran onda bir, masrafla sulanan üründe yirmide birdir.
Fıkıh|Zekâtta altın nisabı bugün yaklaşık kaç gramdır?|80,18|96|61,20|200|Yirmi miskal karşılığıdır. Üzerinden bir kamerî yıl geçmesi gerekir.
Fıkıh|Hangisine zekât verilmez?|Kişinin kendi babasına|Yoksul kardeşine|Borçlu komşusuna|Yolda kalmış yabancıya|Usul, fürû ve eşe zekât verilmez.
Fıkıh|Ramazan orucunu özürsüz ve kasten bozmanın kefareti nedir?|Peş peşe iki ay oruç|Peş peşe on gün oruç|Aralıklı otuz gün oruç|Yalnızca bir fitre vermek|Buna gücü yetmeyen altmış yoksulu doyurur. Bozulan gün ayrıca kaza edilir.
Fıkıh|Hangisi orucu bozmaz?|Unutarak yemek içmek|Kasten ağız dolusu kusmak|Yanlışlıkla su yutmak|İlacı ağızdan almak|Hatırlayınca hemen bırakmak gerekir. Abdest alırken boğaza su kaçması ise Hanefîlerde kaza gerektirir.
Fıkıh|Hanefî mezhebine göre haccın iki rüknü hangileridir?|Arafat vakfesi ve ziyaret tavafı|Müzdelife vakfesi ve veda tavafı|İhram ve sa'y|Şeytan taşlama ve tıraş|İhram Hanefîlerde şarttır, sa'y ise vaciptir.
Fıkıh|Arafat vakfesi hangi gün yapılır?|9 Zilhicce|8 Zilhicce|10 Zilhicce|12 Zilhicce|10 Zilhicce kurban bayramının ilk günüdür.
Fıkıh|Umre ile haccı aynı yılın hac aylarında ayrı ihramlarla yapmaya ne denir?|Temettu' haccı|Kırân haccı|İfrâd haccı|Bedel haccı|Kırânda ikisi tek ihramla yapılır, ifrâdda umre yoktur.
Fıkıh|Kocası ölen ve hamile olmayan kadının iddeti ne kadardır?|Dört ay on gün|Üç ay|Üç hayız süresi|Bir yıl|Bakara 234. Hamile kadının iddeti doğumla biter.
Fıkıh|Nikâhta kadına verilmesi gereken mal veya paraya ne denir?|Mehir|Nafaka|Hibe|Diyet|Mehir kadının hakkıdır. Akitte söylenmese de nikâh geçerlidir.
Fıkıh|Yemin kefaretinde ilk seçenekler arasında hangisi yoktur?|Üç gün oruç tutmak|On yoksulu doyurmak|On yoksulu giydirmek|Köle azat etmek|Oruç, bunlara gücü yetmeyen içindir (Mâide 89).
Akaid|Cibrîl hadisinde sayılan iman esasları arasında hangisi yoktur?|Zekât vermek|Meleklere iman|Kitaplara iman|Kadere iman|Zekât İslam'ın şartlarındandır.
Akaid|Hangisi selbî (tenzihî) sıfatlardandır?|Kıdem|İlim|Kudret|Kelâm|Kıdem, varlığının başlangıcı olmamasıdır. Diğerleri sübûtîdir.
Akaid|Mâtürîdîlerin ayrı bir ezelî sıfat kabul ettiği, Eş'arîlerin etmediği sıfat hangisidir?|Tekvîn|İrade|Semi'|Hayat|Eş'arîler yaratmayı kudret sıfatının taallukuyla açıklar.
Akaid|Ehl-i sünnete göre büyük günah işleyen mümin ne durumdadır?|Günahkâr mümindir|Kâfirdir|Ne mümin ne kâfirdir|Günahından sorumlu değildir|Hâricîler kâfir sayar, Mu'tezile iki konum arasında görür.
Akaid|“el-Menzile beyne'l-menzileteyn” görüşü hangi mezhebindir?|Mu'tezile|Mürcie|Cebriyye|Hâriciyye|Mu'tezile'nin beş esasından biridir.
Akaid|İnsanın fiillerinde hiçbir irade ve gücü olmadığını savunan mezhep hangisidir?|Cebriyye|Kaderiyye|Mürcie|Mu'tezile|Kaderiyye ise insanın fiilini kendi yarattığını savunur.
Akaid|Ebû Hanîfe'ye ve Mâtürîdîlere göre imanın aslı nedir?|Kalbin tasdiki|Yalnızca dilin ikrarı|Tasdik, ikrar ve amelin toplamı|Allah'ı aklen tanımak|Dil ile ikrar, dünyada kişiye mümin muamelesi yapılması için aranır.
Akaid|Peygamberlerin Allah'tan aldıklarını eksiksiz bildirme sıfatına ne denir?|Tebliğ|Sıdk|İsmet|Fetânet|Sıdk doğruluk, ismet günahtan korunma, fetânet üstün zekâdır.
Akaid|Hangisi peygamberlerin ortak sıfatlarından değildir?|Gaybı kendiliğinden bilmek|Güvenilir olmak|Doğru sözlü olmak|Günahtan korunmuş olmak|Peygamber gaybı ancak Allah bildirirse bilir.
Akaid|Allah'ın veli kullarında görülen olağanüstü hâle ne denir?|Kerâmet|Mucize|İrhâs|İstidrâc|Mucize peygamberlere aittir. İstidrâc, inkârcı veya günahkârda görülür.
Akaid|Kabirde soru soran melekler hangileridir?|Münker ve Nekir|Kirâmen Kâtibîn|Hârût ve Mârût|Mâlik ve Rıdvân|Kirâmen Kâtibîn amelleri yazar.
Akaid|Şîa'yı diğer mezheplerden ayıran temel inanç hangisidir?|İmametin nas ve tayinle olduğu|Kur'an'ın mahlûk olduğu|Büyük günahın küfür olduğu|İnsanın fiilinde mecbur olduğu|Şîa'ya göre imamet Hz. Ali ve soyunun hakkıdır.
Akaid|Allah'ın âlemi yarattığını kabul edip vahyi ve peygamberliği reddeden görüş hangisidir?|Deizm|Ateizm|Agnostisizm|Politeizm|Agnostisizm, Tanrı'nın varlığının bilinemeyeceğini savunur.
Siyer|Hz. Peygamber'in gençliğinde haksızlığa uğrayanları korumak için katıldığı birlik hangisidir?|Hilfü'l-fudûl|Ficâr|Dârünnedve|Mutayyebûn|Peygamberlikten sonra da çağrılsa yine katılacağını söylemiştir.
Siyer|Gizli davet döneminde Müslümanların toplandığı ev kimindi?|Erkam b. Ebü'l-Erkam|Ebû Eyyûb el-Ensârî|Hz. Hamza|Mus'ab b. Umeyr|Dârülerkam, Safâ tepesinin yakınındaydı.
Siyer|Müslümanlar baskıdan kurtulmak için ilk nereye hicret etti?|Habeşistan|Tâif|Yesrib|Yemen|Peygamberliğin 5. yılında, Necâşî'nin ülkesine gidildi.
Siyer|Hüzün yılında vefat eden iki kişi kimdir?|Hz. Hatice ve Ebû Tâlib|Hz. Hatice ve Hz. Hamza|Ebû Tâlib ve Abdülmuttalib|Hz. Sümeyye ve Hz. Yâsir|Peygamberliğin 10. yılıdır. Tâif yolculuğu bundan sonradır.
Siyer|Hicretten önce Medine'ye İslam'ı öğretmek için gönderilen sahabi kimdir?|Mus'ab b. Umeyr|Muâz b. Cebel|Ca'fer b. Ebû Tâlib|Bilâl-i Habeşî|Birinci Akabe Biatı'ndan sonra gönderildi. Muâz ise Yemen'e gönderilmiştir.
Siyer|Hicret sırasında yapılan ilk mescit hangisidir?|Kubâ Mescidi|Mescid-i Nebevî|Mescid-i Kıbleteyn|Mescid-i Harâm|Medine'ye varmadan önce Kubâ'da yapıldı.
Siyer|Muhacirlerle ensar arasında kurulan kardeşliğe ne denir?|Muâhât|Biat|Hilf|Velâ|Hicretten sonra Medine'de kurulmuştur.
Siyer|Kıble hangi yıl Kâbe'ye çevrildi?|Hicretin 2. yılı|Hicretin 1. yılı|Hicretin 4. yılı|Peygamberliğin 12. yılı|Ramazan orucu da aynı yıl farz kılındı.
Siyer|Uhud'da şehit düşen Hz. Peygamber'in amcası kimdir?|Hz. Hamza|Hz. Abbas|Ebû Tâlib|Zübeyr|Uhud hicretin 3. yılındadır. Okçuların yerini bırakması sonucu değiştirmiştir.
Siyer|Hendek kazılmasını öneren sahabi kimdir?|Selmân-ı Fârisî|Sa'd b. Muâz|Huzeyfe b. Yemân|Hz. Ömer|İran'daki savunma yöntemini önermiştir.
Siyer|Mûte Savaşı'nda üç komutanın ardından sancağı kim aldı?|Hâlid b. Velîd|Amr b. Âs|Ebû Ubeyde b. Cerrâh|Üsâme b. Zeyd|Zeyd b. Hârise, Ca'fer b. Ebû Tâlib ve Abdullah b. Revâha şehit olmuştu.
Siyer|Hz. Peygamber'in katıldığı son sefer hangisidir?|Tebük|Huneyn|Hayber|Mûte|Hicretin 9. yılındadır.
Siyer|Veda Haccı ne zamandır?|Hicretin 10. yılı|Hicretin 8. yılı|Hicretin 9. yılı|Hicretin 11. yılı|Hz. Peygamber ertesi yıl, 11/632'de vefat etti.
Siyer|Hicrî takvim hangi halife döneminde kabul edildi?|Hz. Ömer|Hz. Ebû Bekir|Hz. Osman|Hz. Ali|Başlangıç olarak hicretin yapıldığı yıl alındı.
Tefsir|İbn Kesîr'e göre tefsirde ilk başvurulacak kaynak hangisidir?|Kur'an'ın kendisi|Sahabe sözleri|Hz. Peygamber'in sünneti|Arap dili ve şiiri|Sıra: Kur'an, sünnet, sahabe sözü.
Tefsir|“İmanlarına zulüm karıştırmayanlar” (En'âm 82) ayetindeki zulmü Hz. Peygamber nasıl açıklamıştır?|Şirk|Haksız kazanç|Yalan söylemek|Kul hakkı|Lokmân 13'teki “şirk büyük bir zulümdür” ayetiyle açıklamıştır.
Tefsir|Mâide 3, Veda Haccı'nda Arafat'ta indiği hâlde neden Medenî sayılır?|Hicretten sonra indiği için|Medinelilere hitap ettiği için|Medine'de yazıya geçirildiği için|Mâide suresinin başı Medine'de indiği için|Yaygın kabul gören ölçüt yer değil zamandır.
Tefsir|İçinde كَلَّا lafzı geçen sureler nasıl nitelenir?|Mekkî|Medenî|Hem Mekkî hem Medenî|Yarısı Mekkî, yarısı Medenî|Bu kelime Kur'an'ın yalnızca ikinci yarısındaki Mekkî surelerde geçer.
Tefsir|Vahyin bir süre kesilmesine ne denir?|Fetretü'l-vahy|İnzâl|Arza-i ahîre|Tencîm|İlk ayetlerden sonra yaşandı; Müddessir'in ilk ayetleri bu aradan sonra indi.
Tefsir|Hz. Peygamber'in vefat ettiği yıl Kur'an'ı Cebrâil ile iki kez karşılıklı okumasına ne denir?|Arza-i ahîre|Fetretü'l-vahy|Muâraza-i ûlâ|Cem'u'l-Kur'ân|Önceki yıllarda ramazanda bir kez okunurdu.
Tefsir|Hz. Osman heyete, yazımda ayrılığa düşerlerse hangi lehçeyi esas almalarını söyledi?|Kureyş|Temîm|Hevâzin|Hüzeyl|Gerekçesi, Kur'an'ın onların diliyle inmesidir.
Tefsir|Ayetlerin sure içindeki sırası hakkında âlimlerin görüşü nedir?|Tevkîfîdir, vahye dayanır|Hz. Osman'ın içtihadıdır|İniş sırasına göredir|Kâtiplerin tercihidir|Bu konuda icmâ nakledilir. Surelerin sırasında ise görüş ayrılığı vardır.
Tefsir|Bakara 158'de Safâ ile Merve arasında sa'y için neden “günah yoktur” denmiştir?|Müslümanlar orada putlar bulunduğu için çekindiğinden|Sa'y isteğe bağlı bir ibadet olduğundan|Hacda sa'y yerine tavaf yeterli olduğundan|Mekke o sırada fethedilmediğinden|Nüzul sebebini bilmek yanlış anlamayı önler.
Tefsir|“Nezelet fî kezâ” (şunun hakkında indi) sözü için hangisi doğrudur?|Nüzul sebebini de ayetin kapsamını da anlatabilir|Nüzul sebebini her zaman kesin gösterir|Ayetin neshedildiğini bildirir|Yalnızca Hz. Peygamber'in sözlerinde geçer|Kesin ifade, olayın ardından “bunun üzerine Allah indirdi” denmesidir.
Tefsir|“Nâsih ve mensuh” ilmi neyi inceler?|Hükmü kalkan ve kaldıran nassları|Ayetler arasındaki anlam ilişkisini|Ayetlerin farklı okunuşlarını|Kur'an'daki yabancı kelimeleri|Ayetler arasındaki ilişkiyi münâsebâtü'l-Kur'ân inceler.
Tefsir|Bazı surelerin başındaki الم gibi harflere ne denir?|Hurûf-ı mukattaa|Hurûf-ı med|Ahruf-i seb'a|Fâsıla|Yirmi dokuz surenin başında bulunur.
Tefsir|Kur'an'daki yeminleri inceleyen ilme ne denir?|Aksâmü'l-Kur'ân|Emsâlü'l-Kur'ân|Vücûh ve nezâir|Garîbü'l-Kur'ân|Emsâl, Kur'an'daki temsilleri inceler.
Tefsir|Aynı kelimenin Kur'an'da farklı anlamlarda kullanılması hangi ilmin konusudur?|Vücûh|Fezâil|Mübhemât|Resm-i mushaf|Nezâir, farklı kelimelerin yakın anlamda kullanılmasıdır.
Tefsir|Kur'an'ın inkârcılara benzerini getirmeleri için meydan okumasına ne denir?|Tehaddî|Telfîk|Tertîl|Tenâsüb|İ'câzı gösteren yollardandır; Bakara 23 örnektir.
Tefsir|Tasavvufî yorumlara ağırlık veren tefsire ne denir?|İşârî tefsir|Rivayet tefsiri|Fıkhî tefsir|İçtimaî tefsir|Kuşeyrî'nin Letâifü'l-işârât'ı örnektir. Zahirî anlamı inkâr etmemesi şarttır.
Tefsir|İçtimaî tefsirin öncüsü sayılan Tefsîrü'l-Menâr kimlerin adıyla anılır?|Muhammed Abduh ve Reşîd Rızâ|Seyyid Kutub ve Mevdûdî|Tantâvî ve Merâgî|Âlûsî ve Şevkânî|Abduh'un derslerine dayanır, Reşîd Rızâ yazıya geçirip sürdürmüştür.
Tefsir|Âlûsî'nin tefsiri hangisidir?|Rûhu'l-meânî|Fethu'l-kadîr|Rûhu'l-beyân|et-Tahrîr ve't-tenvîr|Fethu'l-kadîr Şevkânî'nin, Rûhu'l-beyân İsmâil Hakkı Bursevî'nin, et-Tahrîr İbn Âşûr'undur.
Tefsir|“Ulûmü'l-Kur'ân” alanında el-İtkân kimin eseridir?|Süyûtî|Zerkeşî|İbn Teymiyye|Râgıb el-İsfahânî|Zerkeşî'nin eseri el-Burhân'dır.
Tefsir|Kur'an kelimelerinin anlamını açıklayan el-Müfredât kimin eseridir?|Râgıb el-İsfahânî|Vâhidî|Süyûtî|Ebû Ubeyde|Kelimeleri köklerine göre alfabetik ele alır.
Tefsir|Zina iftirasının cezasını ve İfk olayını anlatan sure hangisidir?|Nûr|Nisâ|Ahzâb|Mücâdele|İfk olayında Hz. Âişe'nin suçsuzluğu ayetle bildirildi.
Tefsir|Başkasının evine izin almadan girmeyi yasaklayan ayet hangi suredendir?|Nûr|Hucurât|İsrâ|Mümtehine|Nûr 27. Hucurât'ta ise zan, gizli hâlleri araştırma ve gıybet yasaklanır.
Tefsir|“Size bir fâsık haber getirirse araştırın” ayeti hangi suredendir?|Hucurât|Nûr|Nisâ|Tahrîm|Hucurât 6. Bir ihbarı değerlendirirken temel ölçüdür.
Tefsir|“Kendiniz, ana babanız ve yakınlarınız aleyhine de olsa adaleti ayakta tutun” ayeti hangi suredendir?|Nisâ|Mâide|Nahl|En'âm|Nisâ 135. Mâide 8 ise bir topluluğa duyulan kinin adaletsizliğe itmemesini emreder.
Tefsir|İşi ehline vermeyi ve adaletle hükmetmeyi birlikte emreden ayet hangisidir?|Nisâ 58|Bakara 177|Âl-i İmrân 104|Hucurât 13|Emanet ve ehliyet konusunun temel ayetidir.
Tefsir|İyiliğe çağıran, kötülükten sakındıran bir topluluk bulunmasını isteyen ayet hangisidir?|Âl-i İmrân 104|Bakara 286|Mâide 3|Nahl 125|Nahl 125 ise davetin hikmet ve güzel öğütle yapılmasını ister.
Hadis|Hadis usulünde bilinen ilk müstakil eser olan el-Muhaddisü'l-fâsıl kimindir?|Râmhürmüzî|Hâkim en-Nîsâbûrî|Hatîb el-Bağdâdî|İbnü's-Salâh|İbnü's-Salâh'ın eseri Mukaddime'dir.
Hadis|Nuhbetü'l-fiker kimin hadis usulü eseridir?|İbn Hacer el-Askalânî|Nevevî|Süyûtî|İbn Kesîr|Kendi şerhi Nüzhetü'n-nazar'dır.
Hadis|Sahâbe sözü olduğu hâlde içtihatla bilinemeyecek bir konuyu anlatan haber nasıl değerlendirilir?|Hükmen merfû|Maktû|Mürsel|Müdrec|Ravisi ehl-i kitaptan nakilde bulunmamış olmalıdır.
Hadis|İttisal için hoca ile talebenin en az bir kez görüştüğünün bilinmesini şart koşan muhaddis kimdir?|Buhârî|Müslim|Hâkim|İbn Hibbân|Müslim aynı dönemde yaşamayı ve görüşme imkânını yeterli görür.
Hadis|عَنْ lafzıyla rivayet edilen hadise ne denir?|Muan'an|Müselsel|Muallel|Musahhaf|Ravi müdellis değilse ve görüşme şartı varsa muttasıl kabul edilir.
Hadis|Ravinin kendi sözünün hadise karışmasıyla oluşan hadise ne denir?|Müdrec|Maklûb|Muzdarib|Muallak|Karışma çoğunlukla metinde olur.
Hadis|Sened veya metinde yer değiştirme bulunan hadise ne denir?|Maklûb|Müdrec|Müdelles|Mu'dal|Bağdatlı âlimlerin Buhârî'yi böyle karıştırılmış senedlerle sınadığı nakledilir.
Hadis|Birbirine denk rivayetleri çelişen ve aralarında tercih yapılamayan hadise ne denir?|Muzdarib|Muhtelif|Mahfûz|Müşkil|Tercih mümkünse ızdırap kalkar.
Hadis|Dış görünüşü sağlam olup gizli bir kusuru bulunan hadise ne denir?|Muallel|Metrûk|Mübhem|Munkatı|Bu kusuru ancak uzman muhaddisler fark eder.
Hadis|Ravisi yalancılıkla itham edilen hadise ne denir?|Metrûk|Mevzû|Mürsel|Azîz|Hadis uydurduğu sabit olanın rivayetine mevzû denir.
Hadis|Bir hadisin başka bir sahabiden gelen benzerine ne denir?|Şâhid|Mütâbi'|Müstahrec|Müsned|Aynı sahabiden başka yolla gelirse mütâbi' olur.
Hadis|Hadis öğrenme yollarının en üstünü çoğunluğa göre hangisidir?|Semâ|İcâzet|Vicâde|Kitâbet|Semâ hocadan işitmek, arz veya kıraat hocaya okumaktır.
Hadis|Hocanın hadisini kendi el yazısıyla yazılmış bulup nakletmeye ne denir?|Vicâde|Münâvele|İ'lâm|Vasiyet|Hocadan izin veya işitme yoktur.
Hadis|Hadisleri sahabi ravilerine göre düzenleyen eser türüne ne denir?|Müsned|Sünen|Câmi'|Musannef|Ahmed b. Hanbel'in eseri en tanınmış örnektir.
Hadis|Yalnızca ahkâm hadislerini fıkıh konularına göre toplayan eser türü hangisidir?|Sünen|Câmi'|Mu'cem|Müsned|Câmi'ler akaid, siyer, tefsir gibi konuları da içerir.
Hadis|Hasen hadis terimini en çok kullanıp yaygınlaştıran müellif kimdir?|Tirmizî|Nesâî|İbn Mâce|Ebû Dâvûd|Hadislerin altında derecesini ve fakihlerin görüşünü de belirtir.
Hadis|Riyâzü's-sâlihîn kimin eseridir?|Nevevî|Münzirî|İbn Hacer|Beyhakî|Ahlak ve ibadet hadislerini konularına göre toplar.
Hadis|Sahîh-i Buhârî şerhi Fethu'l-bârî kimindir?|İbn Hacer el-Askalânî|Bedreddin el-Aynî|Nevevî|Kastallânî|Aynî'nin şerhi Umdetü'l-kārî'dir.
Hadis|Hidâye'deki hadislerin tahrîci olan Nasbü'r-râye kimin eseridir?|Zeylaî|İbn Hacer|Irâkî|Süyûtî|İbn Hacer bunu ed-Dirâye adıyla özetlemiştir.
Hadis|Hadis tahrîci ne demektir?|Hadisin asıl kaynaktaki yerini ve gerektiğinde derecesini göstermek|Hadisin metnini günümüz diline çevirmek|Hadisin senedini ezberden okumak|Hadisin söyleniş sebebini araştırmak|Söyleniş sebebini esbâbü vürûdi'l-hadîs inceler.
Hadis|Birbirine aykırı görünen makbul hadisleri uzlaştıran ilim hangisidir?|Muhtelifü'l-hadîs|Garîbü'l-hadîs|İlelü'l-hadîs|Ricâl ilmi|İbn Kuteybe'nin Te'vîlü muhtelifi'l-hadîs'i tanınmış örnektir.
Hadis|Halk arasında dolaşan sözlerin hadis olup olmadığını araştıran Keşfü'l-hafâ kimindir?|Aclûnî|Sehâvî|Münâvî|Ali el-Kārî|Sehâvî'nin bu alandaki eseri el-Makāsıdü'l-hasene'dir.
Hadis|Hadis uyduran bir kişi neyi ihlal etmiş olur?|Adalet şartını|Zabt şartını|Yalnızca ittisal şartını|İcâzet şartını|Hz. Peygamber adına yalan söyleyenin rivayeti kabul edilmez.
Hadis|“İşler niyetlere göredir” hadisini Hz. Peygamber'den nakleden sahabi kimdir?|Hz. Ömer|Ebû Hüreyre|Enes b. Mâlik|Hz. Ali|Buhârî'nin Sahîh'indeki ilk hadistir.
Hadis|“Bir hâkim içtihat edip isabet ederse iki, yanılırsa bir ecir alır” hadisi neyi gösterir?|Ehil olanın gayretle verdiği yanlış karar günah sayılmaz|Her karar aynı derecede doğrudur|Hâkim kararından hiçbir zaman sorumlu olmaz|İçtihat yalnızca sahabeye aittir|Hüküm, içtihada ehil olanlar içindir.
Fıkıh|Hanefî mezhebinde görüşlerine öncelik verilen zâhirü'r-rivâye kitapları kimindir?|İmam Muhammed|Ebû Yûsuf|İmam Züfer|Tahâvî|el-Asl, iki Câmi', iki Siyer ve ez-Ziyâdât'tan oluşur.
Fıkıh|Hanefî kaynaklarında “Şeyhayn” kimlerdir?|Ebû Hanîfe ve Ebû Yûsuf|Ebû Yûsuf ve İmam Muhammed|Ebû Hanîfe ve İmam Muhammed|Ebû Hanîfe ve İmam Züfer|Ebû Yûsuf ile Muhammed'e Sâhibeyn, Ebû Hanîfe ile Muhammed'e Tarafeyn denir.
Fıkıh|el-Hidâye kimin eseridir?|Merğînânî|Kudûrî|Serahsî|Kâsânî|Serahsî'nin eseri el-Mebsût, Kâsânî'ninki Bedâiu's-sanâi'dir.
Fıkıh|Reddü'l-muhtâr kimin eseridir?|İbn Âbidîn|Haskefî|İbn Nüceym|İbnü'l-Hümâm|Haskefî'nin ed-Dürrü'l-muhtâr'ı üzerine hâşiyedir.
Fıkıh|İstiftâ ne demektir?|Dinî bir meselenin hükmünü yetkili kişiye sormak|Sorulan soruya cevap olarak hüküm bildirmek|Mahkemede davayı karara bağlamak|İki mezhebin görüşünü birleştirmek|Soran müsteftî, cevaplayan müftîdir.
Fıkıh|Fetva ile kazâ arasındaki temel fark nedir?|Fetva bilgi verir, kazâ tarafları bağlar|Fetva tarafları bağlar, kazâ bilgi verir|Fetva yalnızca ibadetlere, kazâ ahlaka ilişkindir|Fetva yazılı, kazâ sözlü olmak zorundadır|Kazâ, hâkimin uyuşmazlığı hükme bağlamasıdır.
Fıkıh|Bir ibadette farklı mezheplerin hükümlerini, hiçbirine göre geçerli olmayacak biçimde birleştirmeye ne denir?|Telfik|Taklit|Tahrîc|Tercih|Bir mezhebin görüşünü almak taklittir.
Fıkıh|Hanefîlere göre nikâh akdinin geçerliliği için hangisi gerekir?|İki şahidin bulunması|Mehrin peşin ödenmesi|İmamın dua etmesi|Akdin camide yapılması|Mehir söylenmese de akit geçerlidir, emsal mehir gerekir.
Fıkıh|Kocanın yeni nikâh olmadan iddet içinde dönebildiği boşamaya ne denir?|Ric'î talak|Bâin talak|Muhâlea|Lian|Bâin talakta dönmek için yeni nikâh gerekir.
Fıkıh|Kadının bir bedel karşılığında anlaşarak evliliği sona erdirmesine ne denir?|Muhâlea|Îlâ|Zıhâr|Tefvîz|Hul' de denir; Hanefîlere göre bâin talaktır.
Fıkıh|Hangisi geçici evlenme engelidir?|Eşin kız kardeşi olmak|Sütkardeşi olmak|Üvey anne olmak|Kayınvalide olmak|Evlilik sona erince engel kalkar. Diğerleri süreklidir.
Fıkıh|Hanefî mezhebinde müftâ bih görüşe göre süt akrabalığı doğuran emme süresi nedir?|İlk iki yıl|İlk altı ay|İlk üç yıl|İlk bir yıl|Ebû Hanîfe'nin görüşü otuz aydır, fetva İmâmeyn'in görüşüyledir.
Fıkıh|Çocuğun bakım ve terbiyesini üstlenme hakkına ne denir?|Hidâne|Velâyet-i nedb|Kefâet|Nafaka|Küçük çocukta öncelik annededir.
Fıkıh|Çocuğu olan ölen kişinin karısının miras payı nedir?|Sekizde bir|Dörtte bir|Yarım|Altıda bir|Nisâ 12. Çocuk yoksa dörtte birdir.
Fıkıh|Çocuğu olmayan kadının kocası mirastan ne kadar alır?|Yarım|Dörtte bir|Sekizde bir|Üçte bir|Çocuk varsa dörtte birdir.
Fıkıh|Tek kızı olan, oğlu bulunmayan ölenin kızı ne kadar pay alır?|Yarım|Üçte iki|Altıda bir|Dörtte bir|İki ve daha çok kız üçte ikiyi paylaşır.
Fıkıh|Belirli payı olmayan, kalan mirası alan yakına ne denir?|Asabe|Ashâb-ı ferâiz|Zevi'l-erhâm|Mevlâ|Oğul en yakın asabedir.
Fıkıh|Payların toplamının paydayı aşmasıyla paydanın büyütülmesine ne denir?|Avl|Red|Hacb|Münâsaha|Redde ise artan pay hak sahiplerine geri dağıtılır.
Fıkıh|Bir mirasçının daha yakın mirasçı yüzünden mirastan kısmen veya tamamen yoksun kalmasına ne denir?|Hacb|Avl|Red|Tehârüc|Tehârüc, mirasçının anlaşarak mirastan çekilmesidir.
Fıkıh|Mirasın üçte birinden fazlasını kapsayan vasiyet ne zaman geçerli olur?|Mirasçılar izin verirse|Vasiyet yazılı yapılırsa|İki şahit bulunursa|Vasiyet hayır kurumuna yapılırsa|Üçte bir sınırı Sa'd b. Ebî Vakkās hadisine dayanır.
Fıkıh|Terikeden ilk olarak hangi harcama yapılır?|Cenaze masrafları|Vasiyetler|Mirasçıların payları|Bağışlar|Ardından borçlar, sonra üçte bir içinden vasiyet, en son miras gelir.
Fıkıh|Peşin para ile ileride teslim edilecek malın satışına ne denir?|Selem|Murâbaha|Bey' bi'l-vefâ|İcâre|Malın niteliği, miktarı ve teslim zamanı belli olmalıdır.
Fıkıh|Malın alış maliyetini bildirip üzerine belli kâr ekleyerek satmaya ne denir?|Murâbaha|Tevliye|Selem|Mudârebe|Tevliye maliyetine satıştır.
Fıkıh|Bir tarafın sermaye, diğer tarafın emek koyduğu ortaklık hangisidir?|Mudârebe|İstisnâ'|Müzâraa|Havale|Kâr anlaşılan oranda paylaşılır, zarar sermayeden karşılanır.
Fıkıh|Kira akdine fıkıhta ne denir?|İcâre|İâre|Vedîa|Hibe|İâre karşılıksız kullandırma, vedîa malı emanet bırakmadır.
Fıkıh|Kamu görevlisine iş gördürmek için verilen menfaate fıkıhta ne denir?|Rüşvet|Hibe|Ücret|Karz|Alan da veren de hadiste kınanmıştır.
Fıkıh|Bir malın gelirini hayır yoluna sürekli ayırıp aslını satışa kapatmaya ne denir?|Vakıf|Vasiyet|Sadaka-i fıtır|Karz-ı hasen|Vâkıfın şartlarına uyulur.
Fıkıh|Şüphe bulununca had cezasını uygulamama ilkesi neye dayanır?|“Şüphe varsa hadleri düşürün” rivayetine|“Zarar giderilir” kaidesine|“Âdet hakem kılınır” kaidesine|Cezanın ertelenmesi kuralına|Şüpheden sanığın yararlanması ilkesine benzer.
Usul|Yapılması da terk edilmesi de serbest olan fiile ne denir?|Mübah|Mendup|Tenzîhen mekruh|Müstehap|Yeme içme gibi fiiller aslında mübahtır.
Usul|Genel bir hükmün kapsamını delille daraltmaya ne denir?|Tahsis|Takyid|Nesih|Tevil|Takyid, mutlak lafza kayıt eklenmesidir.
Usul|Hangisi ehliyeti daraltan doğal (semâvî) arızalardandır?|Akıl hastalığı|Sarhoşluk|Bilgisizlik|İkrah|Diğerleri kişinin veya başkasının fiiliyle oluşur; müktesep arızadır.
Usul|Nassta geçen niteliklerden illet olmaya elverişli olanı ayıklamaya ne denir?|Tenkîhu'l-menât|Tahkîku'l-menât|Tahrîcü'l-menât|Sedd-i zerâi'|Tahkîk, bilinen illetin yeni olayda bulunduğunu belirlemektir.
Usul|Fıkıh usulünde fukahâ (Hanefî) metoduyla yazılan eser hangisidir?|Pezdevî'nin Kenzü'l-vüsûl'ü|Gazzâlî'nin el-Mustasfâ'sı|Cüveynî'nin el-Burhân'ı|Râzî'nin el-Mahsûl'ü|Diğerleri mütekellimîn metoduyla yazılmıştır.
Mezhepler|Hz. Ali'den Hakem olayı sonrasında ayrılan ilk fırka hangisidir?|Hâricîler|Mürcie|Mu'tezile|Zeydiyye|Harûrâ'da toplandıkları için Harûriyye de denir.
Mezhepler|İran'da nüfusun çoğunluğunun bağlı olduğu Şiî kolu hangisidir?|İsnâaşeriyye|Zeydiyye|İsmâiliyye|Nusayriyye|On iki imam inancından dolayı bu adı alır; fıkhına Ca'ferîlik denir.
Mezhepler|Hz. Ebû Bekir ve Hz. Ömer'in halifeliğini meşru gören Şiî kol hangisidir?|Zeydiyye|İsmâiliyye|İsnâaşeriyye|Dürzîlik|Daha faziletlisi varken başkasının imam olabileceğini kabul eder. Yemen'de yaygındır.
Mezhepler|Eş'arî'nin ayrıldığı hocası Ebû Ali el-Cübbâî hangi mezheptendi?|Mu'tezile|Mürcie|Kerrâmiyye|Hâriciyye|Üç kardeş tartışması ayrılığın sebebi olarak nakledilir.
Mezhepler|Büyük günah işleyenin hükmünü ahirete bırakan fırka hangisidir?|Mürcie|Mu'tezile|Hâriciyye|Cebriyye|İrcâ, erteleme demektir.
Dinler tarihi|Yahudi sözlü geleneğinin yazıya geçirilmiş temel metni hangisidir?|Mişna|Tanah|Zebur|Septuaginta|Mişna ile yorumu Gemara, Talmud'u oluşturur. Tanah yazılı kutsal kitaptır.
Dinler tarihi|Hristiyanlıkta Baba ile Oğul'un aynı özden olduğunu kabul eden ilk genel konsil hangisidir?|İznik (325)|Efes (431)|Kadıköy (451)|Trent (1545)|Arius'un görüşü reddedildi.
Dinler tarihi|Hangi İncil sinoptik İnciller arasında yer almaz?|Yuhanna|Matta|Markos|Luka|Diğer üçü anlatım bakımından birbirine yakındır.
Dinler tarihi|Protestan reformunu 1517'de 95 tezle başlatan kimdir?|Martin Luther|Jean Calvin|Ulrich Zwingli|Thomas More|Tezler endüljans satışına karşıydı.
Dinler tarihi|Budizm'in kurucusunun asıl adı nedir?|Siddhartha Gautama|Vardhamana Mahavira|Guru Nanak|Lao Tse|Mahavira Caynizm'in, Guru Nanak Sihizm'in kurucusudur.
Dinler tarihi|Hinduizm'in en eski kutsal metinleri hangileridir?|Vedalar|Tripitaka|Avesta|Adi Granth|Tripitaka Budizm'in, Avesta Zerdüştlüğün, Adi Granth Sihizm'indir.
Tasavvuf|Cibrîl hadisinde tasavvufun konusuyla ilişkilendirilen kavram hangisidir?|İhsan|İslam|Kader|Kıyamet alametleri|Allah'ı görüyormuş gibi kulluk etmektir.
Tasavvuf|Tasavvufta makam ile hâl arasındaki fark nedir?|Makam çabayla kazanılır, hâl Allah vergisidir|Makam geçicidir, hâl kalıcıdır|Makam sevgiyle, hâl korkuyla ilgilidir|Makam müride, hâl mürşide aittir|Makam kalıcı, hâl gelip geçici kabul edilir.
Tasavvuf|er-Risâle adlı tasavvuf klasiği kimin eseridir?|Kuşeyrî|Gazzâlî|Hücvîrî|Kelâbâzî|Hücvîrî'nin eseri Keşfü'l-mahcûb, Kelâbâzî'ninki et-Taarruf'tur.
Tasavvuf|“Sahv” yolunun öncüsü sayılan sûfî kimdir?|Cüneyd-i Bağdâdî|Bâyezîd-i Bistâmî|Hallâc-ı Mansûr|Râbia el-Adeviyye|Sahv ayıklık ve temkindir. Bistâmî sekr yoluyla anılır.
Türk-İslam tarihi|Türklerin İslamlaşmasını hızlandıran Talas Savaşı hangi yıldadır?|751|651|840|1040|Abbâsîler ile Çin arasında yapıldı, Karluklar Müslümanların yanında yer aldı.
Türk-İslam tarihi|Bağdat'ta Nizâmiye Medresesi hangi devlet döneminde kuruldu?|Büyük Selçuklular|Karahanlılar|Gazneliler|Osmanlılar|Adını vezir Nizâmülmülk'ten alır.
Türk-İslam tarihi|Osmanlı'da ilk medrese nerede ve kimin döneminde açıldı?|İznik'te Orhan Gazi|Bursa'da Osman Gazi|Edirne'de I. Murad|İstanbul'da Fatih|İlk müderrisi Dâvûd-i Kayserî'dir.
Türk-İslam tarihi|Osmanlı'da halkın dinî sorularını cevaplayan teşkilatın başındaki kişi kimdi?|Şeyhülislam|Kazasker|Defterdar|Nişancı|İlk örneği Molla Fenârî kabul edilir. Kazasker yargı ve eğitim işlerine bakardı.
Türk-İslam tarihi|Diyanet İşleri Reisliği'nin ilk başkanı kimdir?|Mehmet Rifat Börekçi|Ahmet Hamdi Akseki|Mehmet Şerefettin Yaltkaya|Elmalılı Hamdi Yazır|3 Mart 1924'te kurulan teşkilata aynı yıl atandı.
Akaid|İnsan fiillerinde Ehl-i sünnetin “kesb” kavramı neyi anlatır?|İnsan seçer ve yönelir, Allah yaratır|İnsan kendi fiilini yaratır|İnsanın hiçbir seçimi yoktur|Fiil sebepsiz kendiliğinden oluşur|İlki sorumluluğu temellendirir; ikincisi Mu'tezile'nin, üçüncüsü Cebriyye'nin görüşüdür.
Akaid|“İki elçi arasında peygamberin mesajının ulaşmadığı dönem” anlamına gelen kavram hangisidir?|Fetret|Berzah|Kıyamet|Hicret|En çok Hz. Îsâ ile Hz. Muhammed arasındaki dönem için kullanılır.`
};

// On haftalık program. Her haftada Pazartesi-Cumartesi için altı başlık.
// m: o gün okunacak maddeler. "Günün soruları" ve "Günün dersini oku" bu aralığı kullanır.
const HAFTALAR = [
 { k:"ANY", ad:"Seviye testi, Anayasa m.1-74", hedef:"Temel hakların sınırlanma ölçütlerini ezbere yazmak", m:["0-11", "12-23", "24-34", "35-49", "50-65", "66-74"], g:["Seviye testi, ardından Anayasa m.1-11","Anayasa m.12-23","Anayasa m.24-34","Anayasa m.35-49","Anayasa m.50-65","Anayasa m.66-74 ve haftanın tekrarı"] },
 { k:"D633", ad:"Anayasa m.75-177, 633 sayılı Kanun", hedef:"633'teki kurul, üye ve süre sayılarını hatasız bilmek", m:["75-100", "101-122", "123-137", "138-177", "1-7", "7/A-1999"], g:["Anayasa m.75-100","Anayasa m.101-122","Anayasa m.123-137","Anayasa m.138-177","633 m.1-7","633 m.7/A ve sonrası"], kd:["ANY","ANY","ANY","ANY","D633","D633"] },
 { k:"D657", ad:"657 m.1-123: ödevler, yasaklar, atama, izin", hedef:"Ödev ve yasakları örnek olayda tanımak", m:["1-16", "17-42", "43-63", "64-93", "94-111", "112-123"], g:["657 m.1-16","657 m.17-42","657 m.43-63","657 m.64-93","657 m.94-111: çekilme ve izinler","657 m.112-123 ve haftanın tekrarı"] },
 { k:"D4483", ad:"657 m.124-145: disiplin. 4483'ün tamamı", hedef:"Bir ihbarın izin ve disiplin yolunu şemayla anlatmak. 24 Ocak: ikinci seviye testi", m:["124-126", "127-136", "137-145", "1-6", "7-1999", "1-1999"], g:["657 m.124-126","657 m.127-136","657 m.137-145","4483 m.1-6","4483 m.7 ve sonrası","Bir ihbarın izlediği yolu şemayla çizin"], kd:["D657","D657","D657","D4483","D4483","D4483"] },
 { k:"TCK", ad:"TCK m.1-75 ve m.247-266", hedef:"Zimmet, irtikâp, rüşvet ve m.257'yi ayırmak", m:["1-23", "24-36", "37-60", "61-75", "247-256", "257-266"], g:["TCK m.1-23","TCK m.24-36","TCK m.37-60","TCK m.61-75","TCK m.247-256","TCK m.257-266"] },
 { k:"CMK", ad:"TCK m.267-298 ve CMK", hedef:"Soruşturmadan iddianameye süreci yazmak", m:["267-298", "1-3, 43-61", "62-73, 90-108", "116-135", "145-169", "170-175, 223-232"], g:["TCK m.267-298","CMK m.2 tanımlar, m.43-61 tanıklık","CMK m.62-73 bilirkişi, m.90-108 yakalama ve tutuklama","CMK m.116-135 arama, elkoyma, iletişim","CMK m.145-169 ifade, müdafi, soruşturma","CMK m.170-175 iddianame, m.223, m.231 HAGB"], kd:["TCK","CMK","CMK","CMK","CMK","CMK"] },
 { k:"RTY", ad:"Rehberlik ve Teftiş ile Görev ve Çalışma yönetmelikleri", hedef:"Müfettişin görev ve yetkilerini saymak", m:["1-19", "20-38", "39-57", "1-14", "15-28", "29-51"], g:["Rehberlik ve Teftiş Yönetmeliği, ilk üçte bir","Rehberlik ve Teftiş Yönetmeliği, ikinci üçte bir","Rehberlik ve Teftiş Yönetmeliği, son üçte bir","Görev ve Çalışma Yönetmeliği, ilk üçte bir","Görev ve Çalışma Yönetmeliği, ikinci üçte bir","Görev ve Çalışma Yönetmeliği, son üçte bir"], kd:["RTY","RTY","RTY","GCY","GCY","GCY"], y:1 },
 { k:"KKY", ad:"Kur'an Kursları, Atama, Disiplin Amirleri, Hac ve Umre yönetmelikleri", hedef:"Her yönetmelikten bir sayfalık özet", m:["1-19", "20-39", "1-24", "25-48", "1-1999", "1-1999"], g:["Kur'an Kursları Yönetmeliği (31.01.2026), ilk yarı","Kur'an Kursları Yönetmeliği, ikinci yarı","Atama ve Yer Değiştirme Yönetmeliği, ilk yarı","Atama ve Yer Değiştirme Yönetmeliği, ikinci yarı","Disiplin Amirleri Yönetmeliği","Hac ve Umre mevzuatı"], kd:["KKY","KKY","ATY","ATY","DAY","HUY"], y:1 },
 { k:"ANY", ad:"Bütün kanunların ikinci turu, yanlış defteri", hedef:"İlk deneme: tam yazılı, süreli", g:["Anayasa ikinci tur","633 ikinci tur","657 ikinci tur","4483 ikinci tur","TCK ikinci tur","CMK ikinci tur"], kd:["ANY","D633","D657","D4483","TCK","CMK"] },
 { k:"ANY", ad:"Yalnızca zayıf çıkan konular", hedef:"İkinci deneme, hafta ortasında", g:["En zayıf ders","İkinci zayıf ders","İkinci deneme, tam yazılı ve süreli","Denemenin yanlışları","Süre ve sayı kartları","Hafif tekrar"] }
];
// Pazartesi-Cumartesi. Birden çok ders yazan günlerde dersler haftadan haftaya sırayla gelir.
const SOZLU = [["Tefsir"],["Hadis"],["Fıkıh"],["Tefsir usulü","Hadis usulü","Fıkıh usulü"],["Akaid"],["Siyer","Türk-İslam tarihi"]];
const KONULAR = [
 "“Denetim, hata aramak kadar rehberlik etmektir.”","Cami, mahallenin yalnızca ibadet yeri midir?","Kamu görevlisinde adalet duygusu","Doğru bilgi çağında din hizmeti","Emanet ve ehliyet",
 "Gençlere ulaşmanın yolları","Hukuk devleti ve vicdan","Dijital dünyada dinî rehberlik","“İnsanı yaşat ki devlet yaşasın.”","Bir kurumu ayakta tutan güven"
];
const YONETMELIK = "https://hukukmusavirligi.diyanet.gov.tr/kategoriler/ba%C5%9Fkanl%C4%B1k-mevzuat%C4%B1/y%C3%B6netmelikler";
