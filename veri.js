// İçerik dosyası. Kanun maddeleri 27.12.2026'da mevzuat.gov.tr'deki metinlerden kontrol edildi.
// Kart satırı:  madde | soru | cevap
// Soru satırı:  madde | soru | doğru seçenek | yanlış | yanlış | yanlış | gerekçe   (seçenekler ekranda karışık gelir)
const MEVZUAT = "https://www.mevzuat.gov.tr/anasayfa/MevzuatFihristDetayIframe?MevzuatTur=1&MevzuatTertip=5&MevzuatNo=";
const DERSLER = {
  ANY: { ad: "Anayasa", kisa: "Anayasa", no: 2709 },
  D633: { ad: "633 sayılı Diyanet Kanunu", kisa: "633", no: 633 },
  D657: { ad: "657 sayılı Devlet Memurları Kanunu", kisa: "657", no: 657 },
  D4483: { ad: "4483 sayılı Memur Yargılama Kanunu", kisa: "4483", no: 4483 },
  TCK: { ad: "Türk Ceza Kanunu", kisa: "TCK", no: 5237 },
  CMK: { ad: "Ceza Muhakemesi Kanunu", kisa: "CMK", no: 5271 },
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
AR: `
Nahiv|إِنَّ وَأَخَوَاتُهَا ne iş yapar?|İsim cümlesinin başına gelir. Mübtedayı mansup yapar (ismi olur), haberi merfu bırakır.
Nahiv|كَانَ وَأَخَوَاتُهَا ne iş yapar?|İsmini merfu bırakır, haberini mansup yapar.
Nahiv|Muzari fiili nasbeden edatlardan dördünü sayın.|أَنْ ، لَنْ ، كَيْ ، إِذَنْ
Nahiv|لَمْ ile لَنْ arasındaki fark nedir?|Lem muzariyi cezmeder, geçmişte olumsuz yapar. Len nasbeder, gelecekte kesin olumsuz yapar.
Nahiv|Beş ismin irabı nasıldır?|أَبٌ ، أَخٌ ، حَمٌ ، فَمٌ ، ذُو. Yâ-i mütekellim dışında bir isme muzaf olunca vavla merfu, elifle mansup, yâ ile mecrur olur.
Nahiv|Gayr-i munsarif isim cer hâlinde nasıl harekelenir?|Kesre yerine fetha alır, tenvin almaz. Harf-i tarif alır veya muzaf olursa kesre alır.
Sarf|İf'âl, tef'îl ve müfâale bablarının masdarları nasıldır?|إِفْعَال ، تَفْعِيل ، مُفَاعَلَة
Sarf|Sülâsî mücerredin ism-i fâil ve ism-i mef'ûl vezinleri nedir?|فَاعِل ve مَفْعُول`,
DIN: `
Tefsir|Rivayet tefsiri ile dirayet tefsirini ayırın.|Rivayet: ayeti ayet, hadis ve sahabe-tâbiîn sözüyle açıklar (Taberî). Dirayet: dil, akıl ve ilimlere dayanan içtihatla açıklar (Zemahşerî, Râzî).
Hadis|Hadis ravisinde aranan iki ana nitelik nedir?|Adalet ve zabt.
Hadis|Sahih hadisin beş şartı nedir?|Muttasıl sened, ravilerin adil olması, zabıt sahibi olması, şâz olmaması, illetli olmaması.
Akaid|Mâtürîdîlik ile Eş'arîliğin kurucularını söyleyin.|Ebû Mansûr el-Mâtürîdî (ö. 333/944) ve Ebü'l-Hasan el-Eş'arî (ö. 324/935-36).
Fıkıh|Şer'î delillerin dört aslı nedir?|Kitap, Sünnet, icmâ, kıyas.
Fıkıh|Kıyasın rükünleri nelerdir?|Asıl, fer', aslın hükmü ve illet.
Siyer|Bedir, Uhud, Hendek hangi hicrî yıllardadır?|Bedir 2, Uhud 3, Hendek 5.
Siyer|Akabe biatları kaçıncı nübüvvet yıllarındadır?|Birinci Akabe Biatı 12., ikincisi 13. yılda.`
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
175|Anayasa değişikliğini en az kaç milletvekili teklif edebilir?|200|120|301|360|Üye tamsayısının en az üçte biri: 600'ün üçte biri 200.`,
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
13|Seyahat acentası umreci başına aldığı ücretin ne kadarını teminat verir?|Yarısını|Tamamını|Dörtte birini|Üçte birini|Hacda ücretin tamamı teminat olarak verilir.`,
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
104|Eşi doğum yapan memura isteği üzerine kaç gün babalık izni verilir?|10|5|7|15|Evlilik ve ölümde izin 7 gündür.`,
D4483: `
3|Bir memur suçu işledikten sonra başka ile atandı. İzni hangi merci verir?|Suç tarihindeki göreve göre belirlenen merci|Yeni görev yerinin valisi|Cumhuriyet başsavcılığı|Memurun seçtiği merci|Yetkide suç tarihindeki görev esas alınır.
3|İlçe memuru ile il müftü yardımcısı aynı suça birlikte katıldı. İzin kimden istenir?|Üst memurun bağlı olduğu merciden|Her biri için ayrı ayrı kendi merciinden|Kaymakamdan|Danıştaydan|İştirakte üst memurun mercii esas alınır.
4|İzin istenirken savcı hangi işlemi yapamaz?|Memurun ifadesini almak|Kaybolabilecek delili tespit etmek|Evrak örneğini göndermek|İzin istemek|m.4: ifadeye başvurulmaz.
4|Adsız ama sağlam belgelerle desteklenmiş ihbar için ne yapılır?|İşleme konur|Mutlaka reddedilir|Önce ihbarcı bulunur|Valiye bildirilir, işlem yapılmaz|Belgeler sıhhati şüphesizse kimlik ve adres şartı aranmaz.
5|Hangisi başka bir merciin ön incelemesinde görevlendirilemez?|Hâkim|Müfettiş|Üst konumdaki memur|Başka kurumun denetim elemanı|Yargı mensupları, yargıda çalışanlar ve askerler görevlendirilemez.
7|Ön inceleme dâhil, uzatmayla birlikte izin kararı en çok kaç günde verilir?|45|30|60|90|30 gün, bir defa en çok 15 gün uzatma.
8|Soruşturmada fiilin hukuki niteliği zimmetten güveni kötüye kullanmaya döndü. Ne gerekir?|Yeni izin gerekmez|Yeniden izin alınır|Dosya ön incelemeye döner|Danıştaya sorulur|Tamamen ayrı bir fiil çıksaydı yeni izin gerekirdi.
9|İzin verilmemesi kararına kim itiraz edebilir?|Cumhuriyet başsavcılığı veya şikâyetçi|Yalnızca memur|Yalnızca valilik|Ön incelemeyi yapan müfettiş|İzin verilmesine ise memur itiraz eder.
9|İtiraz en geç ne kadar sürede karara bağlanır?|Üç ay|Bir ay|Altı ay|45 gün|Karar kesindir.`,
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
281|Müfettiş, incelediği suçun delilini yok etti. Ceza nasıl etkilenir?|Yarı oranında artırılır|Üçte bir indirilir|Değişmez|İki katına çıkar|m.281/2: kamu görevlisi göreviyle bağlantılı işlerse.`,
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
231|HAGB'de yetişkin sanık kaç yıl denetim süresine tabi tutulur?|Beş|Üç|İki|Yedi|m.231/8. Bu sürede dava zamanaşımı durur.`,
AR: `
Nahiv|لَنْ ..... الْمُؤْمِنُ boşluğuna hangisi gelir?|يَكْذِبَ|يَكْذِبُ|يَكْذِبْ|كَذَبَ|Len muzariyi nasbeder.
Nahiv|كَانَ الْجَوُّ ..... boşluğuna hangisi gelir?|بَارِدًا|بَارِدٌ|بَارِدٍ|الْبَارِدُ|Kâne'nin haberi mansuptur.
Nahiv|سَلَّمْتُ عَلَى ..... “babana” anlamı için hangisi gelir?|أَبِيكَ|أَبُوكَ|أَبَاكَ|أَبُكَ|Beş isim harf-i cerden sonra yâ ile mecrur olur.
Nahiv|جَاءَ الطُّلَّابُ إِلَّا ..... boşluğuna hangisi gelir?|خَالِدًا|خَالِدٌ|خَالِدٍ|خَالِدْ|Olumlu ve tam cümlede müstesna mansuptur.
Nahiv|صَلَّيْتُ فِي مَسَاجِدَ كَثِيرَةٍ cümlesinde مَسَاجِدَ neden fethalıdır?|Gayr-i munsarif olduğu için|Mef'ûlün bih olduğu için|Hâl olduğu için|Zarf olduğu için|Müntehe'l-cümû vezni; cer hâlinde fetha alır.
Sarf|اِجْتَمَعَ fiilinin ism-i fâili hangisidir?|مُجْتَمِع|جَامِع|مَجْمُوع|مُجَمِّع|İfti'âl babı.
Sarf|قَالَ fiilinin emr-i hâzırı (müfred müzekker) hangisidir?|قُلْ|قَلْ|اُقْوُلْ|قِلْ|Ecvef vâvî fiilde illet harfi düşer.
Çeviri|لَا يَجُوزُ لِلْمُوَظَّفِ أَنْ يَقْبَلَ الْهَدَايَا cümlesinin çevirisi hangisidir?|Memurun hediye kabul etmesi caiz değildir|Memur hediyeleri geri vermiştir|Memurun hediye vermesi uygun değildir|Memura hediye getirmek gerekmez|Kabile-yakbelü: kabul etmek.`,
DIN: `
Tefsir|Kur'an'ın ilk inen ayetleri hangi suredendir?|Alak|Fâtiha|Müddessir|Kalem|Alak suresinin ilk beş ayeti.
Hadis|Senedin sonunda sahabenin düştüğü, tâbiînin doğrudan Hz. Peygamber'den naklettiği hadise ne denir?|Mürsel|Muallak|Mevkuf|Müdelles|Muallakta senedin baş tarafından ravi düşer.
Hadis|Sahabenin sözü ve fiili olarak nakledilen habere ne denir?|Mevkuf|Merfû|Maktû|Mürsel|Merfû Hz. Peygamber'e, maktû tâbiîne aittir.
Fıkıh|Hanefîlere göre delili zannî olan bağlayıcı emre ne denir?|Vacip|Farz|Müstehap|Mendup|Farz kat'î delille sabittir.
Fıkıh|Zekâtın verileceği sınıflar hangi surede sayılır?|Tevbe|Bakara|Nisâ|Enfâl|Tevbe 60, sekiz sınıf.
Siyer|Hudeybiye Antlaşması hicretin kaçıncı yılındadır?|6|5|7|8|Miladi 628.
Siyer|Hz. Peygamber'in vefatında halife seçimi nerede yapıldı?|Benî Sâide sakîfesi|Mescid-i Nebevî|Dârülerkam|Kubâ Mescidi|Hz. Ebû Bekir'e burada biat edildi.
Akaid|Hangisi sübûtî sıfatlardandır?|İrade|Kıdem|Beka|Vahdaniyet|Diğerleri selbî (tenzihî) sıfatlardır.`
};

// On haftalık program. Her haftada Pazartesi-Cumartesi için altı başlık.
const HAFTALAR = [
 { k:"ANY", ad:"Seviye testi, Anayasa m.1-74", hedef:"Temel hakların sınırlanma ölçütlerini ezbere yazmak", g:["Seviye testi, ardından Anayasa m.1-11","Anayasa m.12-23","Anayasa m.24-34","Anayasa m.35-49","Anayasa m.50-65","Anayasa m.66-74 ve haftanın tekrarı"] },
 { k:"D633", ad:"Anayasa m.75-177, 633 sayılı Kanun", hedef:"633'teki kurul, üye ve süre sayılarını hatasız bilmek", g:["Anayasa m.75-100","Anayasa m.101-122","Anayasa m.123-137","Anayasa m.138-177","633 m.1-7","633 m.7/A ve sonrası"], kd:["ANY","ANY","ANY","ANY","D633","D633"] },
 { k:"D657", ad:"657 m.1-123: ödevler, yasaklar, atama, izin", hedef:"Ödev ve yasakları örnek olayda tanımak", g:["657 m.1-16","657 m.17-42","657 m.43-63","657 m.64-93","657 m.94-111: çekilme ve izinler","657 m.112-123 ve haftanın tekrarı"] },
 { k:"D4483", ad:"657 m.124-145: disiplin. 4483'ün tamamı", hedef:"Bir ihbarın izin ve disiplin yolunu şemayla anlatmak", g:["657 m.124-126","657 m.127-136","657 m.137-145","4483 m.1-6","4483 m.7 ve sonrası","Bir ihbarın izlediği yolu şemayla çizin"], kd:["D657","D657","D657","D4483","D4483","D4483"] },
 { k:"TCK", ad:"TCK m.1-75 ve m.247-266", hedef:"Zimmet, irtikâp, rüşvet ve m.257'yi ayırmak", g:["TCK m.1-23","TCK m.24-36","TCK m.37-60","TCK m.61-75","TCK m.247-256","TCK m.257-266"] },
 { k:"CMK", ad:"TCK m.267-298 ve CMK", hedef:"Soruşturmadan iddianameye süreci yazmak", g:["TCK m.267-298","CMK m.2 tanımlar, m.43-61 tanıklık","CMK m.62-73 bilirkişi, m.90-108 yakalama ve tutuklama","CMK m.116-135 arama, elkoyma, iletişim","CMK m.145-169 ifade, müdafi, soruşturma","CMK m.170-175 iddianame, m.223, m.231 HAGB"], kd:["TCK","CMK","CMK","CMK","CMK","CMK"] },
 { k:"D633", ad:"Rehberlik ve Teftiş ile Görev ve Çalışma yönetmelikleri", hedef:"Müfettişin görev ve yetkilerini saymak", g:["Rehberlik ve Teftiş Yönetmeliği, ilk üçte bir","Rehberlik ve Teftiş Yönetmeliği, ikinci üçte bir","Rehberlik ve Teftiş Yönetmeliği, son üçte bir","Görev ve Çalışma Yönetmeliği, ilk üçte bir","Görev ve Çalışma Yönetmeliği, ikinci üçte bir","Görev ve Çalışma Yönetmeliği, son üçte bir"], y:1 },
 { k:"D633", ad:"Kur'an Kursları, Atama, Disiplin Amirleri, Hac ve Umre yönetmelikleri", hedef:"Her yönetmelikten bir sayfalık özet", g:["Kur'an Kursları Yönetmeliği (31.01.2026), ilk yarı","Kur'an Kursları Yönetmeliği, ikinci yarı","Atama ve Yer Değiştirme Yönetmeliği, ilk yarı","Atama ve Yer Değiştirme Yönetmeliği, ikinci yarı","Disiplin Amirleri Yönetmeliği","Hac ve Umre mevzuatı"], y:1 },
 { k:"ANY", ad:"Bütün kanunların ikinci turu, yanlış defteri", hedef:"İlk deneme: tam yazılı, süreli", g:["Anayasa ikinci tur","633 ikinci tur","657 ikinci tur","4483 ikinci tur","TCK ikinci tur","CMK ikinci tur"], kd:["ANY","D633","D657","D4483","TCK","CMK"] },
 { k:"ANY", ad:"Yalnızca zayıf çıkan konular", hedef:"İkinci deneme, hafta ortasında", g:["En zayıf ders","İkinci zayıf ders","İkinci deneme, tam yazılı ve süreli","Denemenin yanlışları","Süre ve sayı kartları","Hafif tekrar"] }
];
const SOZLU = ["Tefsir","Hadis","Fıkıh","Akaid","Siyer","Türk-İslam tarihi"];
const KONULAR = [
 "“Denetim, hata aramak kadar rehberlik etmektir.”","Cami, mahallenin yalnızca ibadet yeri midir?","Kamu görevlisinde adalet duygusu","Doğru bilgi çağında din hizmeti","Emanet ve ehliyet",
 "Gençlere ulaşmanın yolları","Hukuk devleti ve vicdan","Dijital dünyada dinî rehberlik","“İnsanı yaşat ki devlet yaşasın.”","Bir kurumu ayakta tutan güven"
];
const YONETMELIK = "https://hukukmusavirligi.diyanet.gov.tr/kategoriler/ba%C5%9Fkanl%C4%B1k-mevzuat%C4%B1/y%C3%B6netmelikler";
