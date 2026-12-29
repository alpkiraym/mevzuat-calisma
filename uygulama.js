{
const $ = i => document.getElementById(i), ana = $("ana");
const kap = $("kap") || document.scrollingElement;
const GUN = 864e5, ARALIK = [0, 1, 3, 7, 14, 30], ANAHTAR = "mevzuat-defteri";
const AYLAR = ["Ocak","Şubat","Mart","Nisan","Mayıs","Haziran","Temmuz","Ağustos","Eylül","Ekim","Kasım","Aralık"];
const GUNLER = ["Pazar","Pazartesi","Salı","Çarşamba","Perşembe","Cuma","Cumartesi"];
const kac = s => String(s).replace(/[&<>"']/g, c => "&#" + c.charCodeAt(0) + ";");
const yaz = s => kac(s).replace(/(?:\.{5} )?[\u0600-\u06FF](?:[\u0600-\u06FF .،؟]*[\u0600-\u06FF])?(?: \.{5})?/g, a => `<span class="ar" lang="ar" dir="rtl">${a}</span>`);
// Soru kökündeki olumsuz yüklem gözden kaçmasın diye altı çizilir; kayıtlı soru metni değişmez.
const kok = s => yaz(s).replace(/((?<![\p{L}])(?:yer |uygun )?(?:değildir|yoktur|yanlıştır|\p{L}+(?:maz|mez))) ?\?$/u, "<u><strong>$1</strong></u>?");
const kimlik = s => { let h = 5381; for (const c of s) h = (h * 33 ^ c.codePointAt(0)) >>> 0; return h.toString(36); };
const karistir = a => { a = [...a]; for (let i = a.length; i > 1;) { const j = Math.random() * i-- | 0; [a[i], a[j]] = [a[j], a[i]]; } return a; };
const satir = (o, f) => Object.entries(o).flatMap(([d, v]) => v.trim().split("\n").map(r => f(d, r.split("|"))));
const kartlar = satir(KARTLAR, (d, [m, s, c]) => ({ d, m, s, c, id: kimlik(d + s) }));
const sorular = satir(SORULAR, (d, [m, s, ...r]) => ({ d, m, s, o: r.slice(0, 4), n: r[4], id: kimlik(d + s) }));
// Akşam soruları (aksam.js): ders|madde|soru|doğru|yanlışlar...|gerekçe. Dört veya beş seçenekli olabilir.
for (const [gun, v] of Object.entries(window.AKSAM || {})) for (const r of v.trim().split("\n")) {
  const [d, m, s, ...o] = r.split("|"), n = o.pop(), id = kimlik(d + s);
  if (DERSLER[d] && o.length > 1 && !sorular.some(q => q.id === id)) sorular.push({ d, m, s, o, n, id, aksam: gun });
}
const kaynak = x => (DERSLER[x.d].no ? DERSLER[x.d].kisa + " m." : DERSLER[x.d].kisa + ", ") + x.m;

// ---- Madde aralıkları: "13" -> 13, "7/A" -> 7.01, "Ek 4" -> 1004, "EK-1" -> 1001 ----
const sirano = m => { const x = String(m).match(/^(ek|geçici)?[\s-]*(?:m\.)?\s*(\d+)(?:\/?([A-Z])(?![a-zçğıöşü]))?/i); return x ? (x[1] ? (/^e/i.test(x[1]) ? 1000 : 2000) : 0) + +x[2] + (x[3] ? (x[3].charCodeAt(0) - 64) / 100 : 0) : m === "Başlangıç" ? 0 : NaN; };
const aralik = a => { const l = a.split(",").map(p => { const [x, y = x] = p.trim().split("-").map(sirano); return [x, y]; }); return m => { const n = sirano(m); return l.some(([x, y]) => n >= x && n <= y); }; };
const gunSoru = (H, g) => { const d = H.kd?.[g] || H.k; if (!H.m?.[g]) return sorular.filter(q => q.d === d); const i = aralik(H.m[g]); return sorular.filter(q => q.d === d && i(q.m)); };

// ---- Tarih (hep yerel saat) ----
const bas = d => new Date(d.getFullYear(), d.getMonth(), d.getDate());
const metin = d => `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, "0")}-${String(d.getDate()).padStart(2, "0")}`;
const tarih = s => { const [y, m, g] = s.split("-").map(Number); return new Date(y, m - 1, g); };
const ekle = (d, n) => new Date(d.getFullYear(), d.getMonth(), d.getDate() + n);
const fark = (a, b) => Math.round((bas(a) - bas(b)) / GUN);
const uzun = d => `${d.getDate()} ${AYLAR[d.getMonth()]} ${GUNLER[d.getDay()]}`;

// ---- Kayıt. Her öğe [değer..., zaman]; iki cihaz birleşirken yeni zaman kazanır. ----
// t: yanlış soruların tekrarı [kutu, sonraki gün ("" = tamamlandı), t]
// k: kartlar [kutu, sonraki gün, t]   q: sorular [son sonuç, çözüm, yanlış, t]   g: günlük işler [0/1, t]   e: yazılar [metin, t]   a: ayarlar [değer, t]
let S = { k: {}, q: {}, t: {}, g: {}, e: {}, a: {} };
const duzgun = o => { const r = {}; for (const b in S) { r[b] = {}; const v = o && typeof o[b] === "object" && o[b] || {}; for (const i in v) if (Array.isArray(v[i]) && Number.isFinite(v[i].at(-1))) r[b][i] = v[i]; } return r; };
const birlestir = (x, y) => { let n = 0; for (const b in x) for (const i in y[b]) if (!x[b][i] || x[b][i].at(-1) < y[b][i].at(-1)) { x[b][i] = y[b][i]; n++; } return n; };
let yerel = true, bulut = null, bekle;
const oku = () => { try { return duzgun(JSON.parse(localStorage.getItem(ANAHTAR))); } catch { return duzgun(null); } };
S = oku();
function kaydet() {
  birlestir(S, oku());
  try { localStorage.setItem(ANAHTAR, JSON.stringify(S)); yerel = true; } catch { yerel = false; }
  if (bulut) { clearTimeout(bekle); bekle = setTimeout(gonder, 700); }
}
let gidiyor = false, yine = false;
async function gonder() {
  if (gidiyor) { yine = true; return; }
  gidiyor = true;
  try { await bulut.set({ j: JSON.stringify(S) }); } catch { bildir("Eşitlenemedi. Kayıt bu cihazda duruyor."); }
  gidiyor = false; if (yine) { yine = false; gonder(); }
}
const koy = (b, i, ...v) => { S[b][i] = [...v, Date.now()]; kaydet(); };

let sayac;
function bildir(t) { $("durum")?.remove(); const p = document.createElement("p"); p.id = "durum"; p.setAttribute("role", "status"); p.textContent = t; document.body.append(p); clearTimeout(sayac); sayac = setTimeout(() => p.remove(), 4000); }
async function kopyala(t, m) {
  try { await navigator.clipboard.writeText(t); bildir(m); }
  catch { const k = $("elle"); if (k) { k.hidden = false; k.value = t; k.select(); } bildir("Otomatik kopyalanamadı, metni elle seçin."); }
}

// ---- Program ----
const baslangic = () => tarih(S.a.bas?.[0] || "2026-12-28");
function plan(d) {
  const n = fark(d, baslangic());
  if (n < 0 || n >= 70) return { n };
  const h = n / 7 | 0, g = n % 7, H = HAFTALAR[h];
  const p = { n, h, g, H };
  p.is = g === 6
    ? [["y", "Kompozisyon", KONULAR[h] + (h ? "" : " Bu konuyu yeniden yazın.") + " 60 dakika yazın, 30 dakika düzeltin.", 90], ["t", h === 8 ? "İlk deneme ve yanlışların analizi" : "Test ve yanlışların analizi", "40 soru, 45 dakika. Gerekçeler test bitince açılır, kalan sürede yanlışların maddesini okuyun.", 90]]
    : [["m", H.g[g], "Maddeyi okuyun, kapatıp özetini kendi cümlenizle yazın.", 110], ["a", "Arapça", g % 2 ? "Dil bilgisi" : "Metin çevirisi", 20], ["s", "Sözlü dersi", "Tilavet ve meal, ardından " + SOZLU[g][h % SOZLU[g].length].replace(/^[A-ZİŞ](?!ürk)/, c => c.toLocaleLowerCase("tr")) + ".", 30], ["r", "Kaynaksız hatırlama", "Önceki günün maddelerini bakmadan söyleyin, sonra kartları çevirin.", 20]];
  p.ders = g === 6 ? H.k : H.kd ? H.kd[g] : H.k;
  p.konu = g === 6 ? "" : SOZLU[g][h % SOZLU[g].length];
  return p;
}
const yapilan = d => { const p = plan(d); if (!p.is) return 0; const t = metin(d); return p.is.reduce((x, i) => x + (S.g[t + i[0]]?.[0] ? i[3] : 0), 0); };

const bugun = () => bas(new Date());
const bekleyen = d => kartlar.filter(k => (!d || d.includes(k.d)) && S.k[k.id] && S.k[k.id][1] <= metin(bugun()));
const yeni = d => kartlar.filter(k => (!d || d.includes(k.d)) && !S.k[k.id]);
// Yanlış soru 1, 3, 7 ve 14 gün arayla döner; arka arkaya dört kez bilinince tekrardan çıkar.
const TEKRAR = [1, 3, 7, 14];
const tekrarGunu = q => { const v = S.t[q.id], x = S.q[q.id]; return v ? v[1] : x && !x[0] ? metin(ekle(new Date(x.at(-1)), 1)) : ""; };
const gelen = d => sorular.filter(q => { if (d && !d.includes(q.d)) return false; const g = tekrarGunu(q); return g && g <= metin(bugun()); }).sort((a, b) => tekrarGunu(a) < tekrarGunu(b) ? -1 : 1);
function cevapla(q, ok) {
  const e = S.q[q.id] || [0, 0, 0], g = tekrarGunu(q);
  koy("q", q.id, ok ? 1 : 0, e[1] + 1, e[2] + (ok ? 0 : 1));
  if (!ok) koy("t", q.id, 0, metin(ekle(bugun(), TEKRAR[0])));
  else if (g && g <= metin(bugun())) { const n = (S.t[q.id]?.[0] || 0) + 1; koy("t", q.id, n, n < TEKRAR.length ? metin(ekle(bugun(), TEKRAR[n])) : ""); }
}
const baslik = (u, b, a) => { $("ust").textContent = u; $("baslik").textContent = b; $("alt").textContent = a; };

// ---- Günün sırası: ders, Arapça, sözlü ve hatırlama birbirine bağlanır ----
let gosterilen = null;
const dersAdres = p => `#kanun/${p.ders}${p.H.m?.[p.g] ? "/" + yolAc(p.H.m[p.g]) : ""}`;
const isAdres = (p, i) => i === "m" ? dersAdres(p) : "#is/" + i;
const programGunu = () => { const d = gosterilen || bugun(), p = plan(d); return p.is && p.g < 6 ? { p, k: metin(d) } : null; };
// Önce bu işten sonrakiler, onlar bittiyse başta atlanmış olanlar
const siradaki = (p, k, i) => { const n = p.is.findIndex(x => x[0] === i); return [...p.is.slice(n + 1), ...p.is.slice(0, Math.max(n, 0))].find(x => !S.g[k + x[0]]?.[0]); };
function siraDugme(i) {
  const G = programGunu(); if (!G) return "";
  const s = siradaki(G.p, G.k, i), bitti = S.g[G.k + i]?.[0];
  return `<div class="blok"><p><strong>${bitti ? "Bu iş tamamlandı." : "Günün programı"}</strong></p><p>${s ? `Sırada ${kac(s[1])} var, ${s[3]} dakika.` : "Bu, bugünün son işi."}</p><button class="tam" id="sirada">${bitti ? "" : "Bitirdim, "}${s ? (bitti ? "Sıradaki: " : "sıradaki: ") + kac(s[1]) : bitti ? "Günün programına dön" : "günü tamamla"}</button></div>`;
}
function siraBagla(i, once) {
  if (!$("sirada")) return;
  $("sirada").onclick = () => {
    const { p, k } = programGunu(), s = siradaki(p, k, i);
    if (!S.g[k + i]?.[0]) koy("g", k + i, 1);
    once?.(); location.hash = s ? isAdres(p, s[0]) : "#bugun";
  };
}
// Biten iş kendiliğinden kaydedilir. Kullanıcı işareti elle kaldırdıysa bir daha konmaz, düğmeyle konur.
function oto(k, i, m) {
  if (S.g[k + i]) return false;
  koy("g", k + i, 1); bildir(m + " bitti, kaydedildi.");
  const kutu = $("sirada")?.closest(".blok"); if (kutu && programGunu()?.k === k) { kutu.outerHTML = siraDugme(i); siraBagla(i, () => { if (yer() === "sorular") T = null; if (yer() === "kartlar") O = null; }); }
  return true;
}
// Dersin sonu ekrana gelince okundu sayılır; hızla dibe kaydırmak sayılmasın diye sayfa en az OKUMA kadar açık kalmalıdır.
const OKUMA = 3e4; let gozcu = null, okuBasi = { h: "", z: 0 };
function okumayiIzle(k, son) {
  gozcu?.disconnect(); if (!k || S.g[k + "m"]) return;
  const h = location.hash; if (okuBasi.h !== h) okuBasi = { h, z: Date.now() };
  let z; gozcu = new IntersectionObserver(([e]) => {
    clearTimeout(z); if (!e.isIntersecting) return;
    z = setTimeout(() => { if (location.hash === h) { gozcu.disconnect(); oto(k, "m", "Ders"); } }, Math.max(0, OKUMA - (Date.now() - okuBasi.z)));
  });
  gozcu.observe(son);
}
const KONU_SORU = { "Tefsir": ["Tefsir", "Kur'an"], "Akaid": ["Akaid", "Mezhepler"], "Tefsir usulü": ["Usul"], "Hadis usulü": ["Usul"], "Fıkıh usulü": ["Usul"] };
function sayfaIs() {
  const G = programGunu(), i = location.hash.split("/")[1], x = G && i !== "m" && G.p.is.find(x => x[0] === i);
  if (!x) { location.replace("#bugun"); return; }
  const { p, k } = G, dun = p.n > 0 ? plan(ekle(tarih(k), p.g ? -1 : -2)) : null;
  baslik(`Günün programı, ${p.is.indexOf(x) + 1} / ${p.is.length}`, x[1], `${x[3]} dakika`);
  let ic = "", l = [];
  if (i === "a") {
    const once = p.g % 2 ? ["Nahiv", "Sarf", "Belâgat"] : ["Çeviri", "Ayet", "Kelime"];
    const ar = cozulmemis(sorular.filter(q => q.d === "AR"));
    l = [...ar.filter(q => once.includes(q.m)), ...ar.filter(q => !once.includes(q.m))].slice(0, 10);
    ic = `<p>Bugünkü konu: <strong>${p.g % 2 ? "dil bilgisi" : "metin çevirisi"}</strong>. Soruları çözün, yanlış yaptığınız kuralı deftere bir örnekle yazın.</p><div class="sira"><button class="ince" id="isle">Arapça sorusu çöz (${l.length})</button></div>`;
  } else if (i === "s") {
    l = cozulmemis(sorular.filter(q => q.d === "DIN" && (KONU_SORU[p.konu] || [p.konu]).includes(q.m))).slice(0, 10);
    ic = `<p>Önce bir sayfa tilavet edin ve mealini okuyun. Ardından bugünkü konuya geçin: <strong>${kac(p.konu)}</strong>. Bir başlığı sınavdaymış gibi sesli anlatın.</p>${l.length ? `<div class="sira"><button class="ince" id="isle">${/usulü$/.test(p.konu) ? "Usul" : kac(p.konu)} sorusu çöz (${l.length})</button></div>` : ""}`;
  } else {
    l = [...karistir(bekleyen()), ...yeni([dun?.ders || p.ders]).slice(0, 10)];
    ic = `<p>${dun ? "Önceki dersin maddelerini metne bakmadan söyleyin. Takıldığınız yerde metni açın." : "Bugün okuduğunuz maddeleri metne bakmadan söyleyin."} Sonra kartları çevirin.</p><div class="sira"><a class="dugme ince" href="${dersAdres(dun || p)}">${dun ? "Önceki dersi aç" : "Dersi aç"}</a>${l.length ? `<button class="ince" id="isle">Kart çevir (${l.length})</button>` : ""}</div>`;
  }
  ana.innerHTML = ic + siraDugme(i) + `<div class="sira"><a class="dugme ince" href="#bugun">Günün programı</a></div>`;
  if ($("isle")) $("isle").onclick = () => { if (i === "r") { O = { l, bil: 0, top: l.length, ac: false, is: i }; location.hash = "kartlar"; } else testAc(l, i); };
  siraBagla(i);
}

// ---- Bugün ----
function sayfaBugun() {
  const t = bugun(), d = gosterilen || t, p = plan(d), k = metin(d), uzak = fark(d, t);
  if (p.is) baslik(`${p.h + 1}. hafta, ${p.n + 1}. gün`, p.g === 6 ? "Yazı ve test günü" : p.H.g[p.g], "Hafta sonu hedefi: " + p.H.hedef);
  else baslik("On haftalık program", p.n < 0 ? `Program ${uzun(baslangic())} günü başlıyor` : "Program tamamlandı", p.n < 0 ? "O güne kadar kartlara göz atabilirsiniz." : "Kartlar ve sorularla tekrara devam edin.");
  const ilk = p.is && siradaki(p, k);
  const top = p.is ? p.is.reduce((x, i) => x + i[3], 0) : 0, yap = yapilan(d), b = bekleyen().length, y = gelen().length, gs = p.is && p.g < 6 ? gunSoru(p.H, p.g).length : 0;
  // Programın başından düne kadar yarım kalan günler; seçilince o günün dersi ve sırası açılır
  const eksik = uzak ? [] : Array.from({ length: Math.max(0, Math.min(p.n, 70)) }, (_, i) => ekle(baslangic(), i)).filter(x => plan(x).is.some(i => !S.g[metin(x) + i[0]]?.[0]));
  ana.innerHTML = `<div class="gun"><button class="ince" id="once" aria-label="Önceki gün">‹</button><h2>${uzun(d)}${uzak ? "" : ", bugün"}</h2><button class="ince" id="sonra" aria-label="Sonraki gün">›</button></div>` +
  (uzak ? `<div class="sira" style="justify-content:center"><button class="ince" id="don">Bugüne dön</button></div>` : "") +
  (p.is ? `<div class="bar" role="img" aria-label="${top} dakikanın ${yap} dakikası tamam"><i style="width:${100 * yap / top}%"></i></div><p class="not">${yap} / ${top} dakika tamamlandı. Biten iş kendiliğinden işaretlenir.</p>` +
    p.is.map(([i, ad, ac, dk]) => `<label class="is${S.g[k + i]?.[0] ? " bitti" : ""}"><input type="checkbox" id="is-${i}" data-is="${k + i}"${S.g[k + i]?.[0] ? " checked" : ""}><span><b>${yaz(ad)}</b>${yaz(ac)}</span><i>${dk} dk</i></label>`).join("") : "") +
  `<div class="sira">${p.is && p.g < 6 ? (ilk && ilk[0] !== "m" ? `<a class="dugme" href="${isAdres(p, ilk[0])}">Sıradaki: ${kac(ilk[1])}</a>` : "") + `<a class="dugme${ilk && ilk[0] !== "m" ? " ince" : ""}" href="${dersAdres(p)}">Günün dersini oku</a>` : ""}${p.is ? `<button${p.g === 6 ? "" : ` class="ince"`} id="coz">${p.g === 6 ? (sinavOku() ? "Süreli teste dön" : "Süreli teste başla") : gs ? `Günün soruları (${gs})` : "Soru çöz"}</button>` : ""}<a class="dugme ince" href="#kartlar">${b ? b + " kartın tekrarı geldi" : "Kart çalış"}</a>${y ? `<button class="ince" id="tek">${y} yanlışın tekrarı geldi</button>` : ""}</div>` +
  (p.n < 0 ? `<div class="sira"><button id="ilkgun">İlk günün programını aç</button></div>` : "") +
  (eksik.length ? `<h2>Eksik kalan günler</h2><div class="liste">${eksik.slice(-7).map(x => { const q = plan(x); return `<button class="ince eksik" data-gun="${metin(x)}"><b>${uzun(x)}</b><span>${q.g === 6 ? "Yazı ve test" : kac(q.H.g[q.g])}, ${q.is.reduce((t, i) => t + i[3], 0) - yapilan(x)} dakika kaldı</span></button>`; }).join("")}</div>` : "") +
  `<h2>On haftalık program</h2><table><tbody>${HAFTALAR.map((H, i) => { const x = ekle(baslangic(), 7 * i); return `<tr${p.h === i ? ' class="simdi"' : ""}><td>${x.getDate()} ${AYLAR[x.getMonth()].slice(0, 3)}</td><td>${kac(H.ad)}</td></tr>`; }).join("")}</tbody></table>`;
  $("once").onclick = () => { gosterilen = ekle(d, -1); ciz(); };
  $("sonra").onclick = () => { gosterilen = ekle(d, 1); ciz(); };
  if ($("ilkgun")) $("ilkgun").onclick = () => { gosterilen = baslangic(); ciz(); };
  ana.querySelectorAll("[data-gun]").forEach(b => b.onclick = () => { gosterilen = tarih(b.dataset.gun); ciz(); kap.scrollTo(0, 0); });
  if ($("don")) $("don").onclick = () => { gosterilen = null; ciz(); };
  if ($("coz")) $("coz").onclick = () => p.g === 6 ? (sinavOku() ? sinavDon() : sinavBasla(pazarSorulari(p), 45)) : testAc(gununTesti(p), "m");
  if ($("tek")) $("tek").onclick = () => testAc(gelen().slice(0, 20));
  ana.querySelectorAll("[data-is]").forEach(c => c.onchange = () => { koy("g", c.dataset.is, c.checked ? 1 : 0); const o = c.id; sayfaBugun(); $(o).focus(); });
}

// ---- Ders seçimi ----
const secici = (ad, sec) => `<div class="sec" role="group" aria-label="Dersler">${Object.entries(DERSLER).map(([i, x]) => `<label><input type="checkbox" name="${ad}" id="${ad}-${i}" value="${i}"${sec.includes(i) ? " checked" : ""}><span>${kac(x.kisa)}</span></label>`).join("")}</div>`;
const secili = ad => [...document.querySelectorAll(`[name=${ad}]:checked`)].map(x => x.value);
const adlar = s => s.length ? s : Object.keys(DERSLER);

// ---- Kartlar: kutu yükseldikçe 1, 3, 7, 14, 30 gün sonra tekrar gelir ----
let kSec = [], O = null;
function sayfaKartlar() {
  if (O) return kartCiz();
  const d = adlar(kSec), b = bekleyen(d).length, y = Math.min(10, yeni(d).length);
  baslik("Aralıklı tekrar", b + y ? `${b + y} kart hazır` : "Bugünlük kart kalmadı", "Bildiğiniz kart 1, 3, 7, 14 ve 30 gün arayla döner. Bilemediğiniz kart aynı oturumda yeniden gelir.");
  ana.innerHTML = `<h2>Dersler</h2><p class="not">Hiçbiri seçili değilse hepsi gelir.</p>${secici("kd", kSec)}
  <p><strong>${b}</strong> tekrar, <strong>${y}</strong> yeni kart. Bu derslerde henüz görmediğiniz ${yeni(d).length} kart var.</p>
  <div class="sira"><button id="basla"${b + y ? "" : " disabled"}>Başla</button><button class="ince" id="serbest">Sıra beklemeden 20 kart</button></div>`;
  ana.querySelectorAll("[name=kd]").forEach(c => c.onchange = () => { kSec = secili("kd"); const i = c.id; sayfaKartlar(); $(i).focus(); });
  $("basla").onclick = () => { O = { l: [...karistir(bekleyen(d)), ...yeni(d).slice(0, 10)], bil: 0, top: b + y, ac: false }; kartCiz(); };
  $("serbest").onclick = () => { const l = karistir(kartlar.filter(k => d.includes(k.d))).slice(0, 20); O = { l, bil: 0, top: l.length, ac: false, serbest: true }; kartCiz(); };
}
function kartCiz() {
  const k = O.l[0];
  if (!k) { baslik("Aralıklı tekrar", "Oturum bitti", `${O.top} kart tamamlandı.`); ana.innerHTML = (O.is ? siraDugme(O.is) : "") + `<div class="sira"><button${O.is ? ` class="ince"` : ""} id="bit">Yeni oturum</button><a class="dugme ince" href="#sorular">Soru çöz</a></div>`; $("bit").onclick = () => { O = null; ciz(); }; if (O.is) { siraBagla(O.is, () => { O = null; }); const G = programGunu(); if (G) oto(G.k, O.is, "Kaynaksız hatırlama"); } ($("sirada") || $("bit")).focus(); return; }
  baslik("Aralıklı tekrar", DERSLER[k.d].ad, `${O.bil} / ${O.top} kart tamam`);
  ana.innerHTML = `<div class="bar"><i style="width:${100 * O.bil / O.top}%"></i></div><div class="kart"><p class="m">${kac(kaynak(k))}</p><p class="s">${yaz(k.s)}</p>${O.ac ? `<p class="c" id="cvp" tabindex="-1">${yaz(k.c)}</p>` : ""}</div>` +
  (O.ac ? `<div class="iki"><button class="kir" id="yok">Bilemedim</button><button id="var">Bildim</button></div>` : `<button class="tam" id="ac">Cevabı göster</button>`) + `<div class="sira"><button class="ince" id="cik">Oturumu bitir</button></div>`;
  if (O.ac) {
    $("cvp").focus({ preventScroll: true });
    $("var").onclick = () => { if (!k.tekrar || O.serbest) { const e = S.k[k.id]?.[0] || 0; if (!(O.serbest && S.k[k.id] && S.k[k.id][1] > metin(bugun()))) { const n = Math.min(5, e + 1); koy("k", k.id, n, metin(ekle(bugun(), ARALIK[n]))); } } O.l.shift(); O.bil++; O.ac = false; kartCiz(); };
    $("yok").onclick = () => { koy("k", k.id, 0, metin(ekle(bugun(), 1))); O.l.shift(); O.l.splice(Math.min(4, O.l.length), 0, { ...k, tekrar: true }); O.ac = false; kartCiz(); };
  } else { $("ac").onclick = () => { O.ac = true; kartCiz(); }; $("ac").focus({ preventScroll: true }); }
  $("cik").onclick = () => { O = null; ciz(); };
}

// ---- Sorular ----
let sSec = [], sMod = "karisik", sAdet = 10, sSure = false, T = null;
const testAc = (l, is) => { T = { is, l: l.map(q => ({ q, s: karistir(q.o.map((_, j) => j)) })), i: 0, c: [], v: null }; if (location.hash === "#sorular") { soruCiz(); kap.scrollTo(0, 0); } else location.hash = "sorular"; };
const cozulmemis = l => karistir(l).sort((a, b) => !!S.q[a.id] - !!S.q[b.id]);
const tekil = l => [...new Set(l)];
// Günün maddeleri önce gelir; araya en çok üç eski yanlış girer, yer kalırsa aynı kanunun kalanıyla dolar.
function gununTesti(p) {
  const ana = cozulmemis(gunSoru(p.H, p.g)), eski = gelen().filter(q => !ana.includes(q)).slice(0, 3);
  return tekil([...ana.slice(0, 10 - eski.length), ...eski, ...ana, ...cozulmemis(sorular.filter(q => q.d === p.ders))]).slice(0, 10);
}
// Pazar: vadesi gelen yanlışlar (en çok 10), bu haftanın maddeleri (yarıya kadar), sonra önceki haftalar, Arapça ve dinî bilgiler.
function pazarSorulari(p) {
  const ds = new Set([...HAFTALAR.slice(0, p.h + 1).flatMap(H => H.kd || [H.k]), "AR", "DIN"]);
  const gecmis = HAFTALAR.slice(0, p.h + 1).flatMap(H => [0, 1, 2, 3, 4, 5].flatMap(g => gunSoru(H, g)));
  const hafta = cozulmemis(tekil([0, 1, 2, 3, 4, 5].flatMap(g => gunSoru(p.H, g))));
  const l = tekil([...gelen([...ds]).slice(0, 10), ...hafta.slice(0, 20)]);
  const kalan = paylastir(cozulmemis(tekil([...gecmis, ...sorular.filter(q => q.d === "AR" || q.d === "DIN")])), 40);
  return karistir(tekil([...l, ...kalan]).slice(0, 40));
}
const yanlislar = d => sorular.filter(q => d.includes(q.d) && S.q[q.id] && !S.q[q.id][0]);
// Mevzuatla birlikte seçilince Arapça ve dinî bilgiler testin en çok %15'er payını alır, sayıları çok diye mevzuatı bastırmaz.
function paylastir(l, n) {
  const ek = ["AR", "DIN"], mevzuat = l.filter(q => !ek.includes(q.d));
  if (!mevzuat.length) return l;
  const pay = ek.map(d => l.filter(q => q.d === d)), k = Math.round(n * 0.15);
  return [...pay.flatMap(p => p.slice(0, k)), ...mevzuat, ...pay.flatMap(p => p.slice(k))];
}
function sayfaSorular() {
  if (T) return soruCiz();
  const d = adlar(sSec), h = sorular.filter(q => d.includes(q.d)), y = yanlislar(d), ak = h.filter(q => q.aksam), g = gelen(d), yarim = sinavOku();
  if (sMod === "aksam" && !ak.length) sMod = "karisik";
  const secim = { karisik: h, yanlis: y, aksam: ak };
  baslik("Çoktan seçmeli", "Soru çöz", "Cevabı işaretleyince gerekçe ve madde numarası çıkar.");
  const rad = (ad, v, m, s) => `<label><input type="radio" name="${ad}" id="${ad}-${v}" value="${v}"${s ? " checked" : ""}><span>${m}</span></label>`;
  ana.innerHTML = (yarim ? `<div class="blok"><p>Yarım kalan süreli testiniz var.</p><div class="sira"><button id="devam">Teste dön</button></div></div>` : "") + `<h2>Dersler</h2><p class="not">Hiçbiri seçili değilse hepsi gelir.</p>${secici("sd", sSec)}
  <h2>Hangi sorular?</h2><div class="sec">${rad("mod", "karisik", `Karışık (${h.length})`, sMod === "karisik")}${rad("mod", "yanlis", `Yanlışlarım (${y.length})`, sMod === "yanlis")}${ak.length ? rad("mod", "aksam", `Akşam soruları (${ak.length})`, sMod === "aksam") : ""}</div>
  ${g.length ? `<p class="not">Tekrar günü gelen ${g.length} yanlış, karışık testin başına eklenir.</p>` : ""}
  <h2>Kaç soru?</h2><div class="sec">${[10, 20, 40].map(n => rad("adet", n, n, sAdet === n)).join("")}</div>
  <h2>Nasıl?</h2><div class="sec">${rad("sure", "0", "Gerekçe hemen", !sSure)}${rad("sure", "1", "Süreli, gerekçe sonda", sSure)}</div>
  <div class="sira"><button id="basla"${secim[sMod].length ? "" : " disabled"}>Başla</button></div>
  <p class="not">Sorular gerçek sınavdan alınmadı. Mevzuat soruları 28 Aralık 2026'daki güncel metne göre, Arapça ve dinî bilgiler ders notlarından ve genel bilgiden yazıldı.</p>`;
  ana.querySelectorAll("input").forEach(c => c.onchange = () => { sSec = secili("sd"); sMod = document.querySelector("[name=mod]:checked").value; sAdet = +document.querySelector("[name=adet]:checked").value; sSure = document.querySelector("[name=sure]:checked").value === "1"; const i = c.id; sayfaSorular(); $(i).focus(); });
  // Önce hiç çözülmemişler, sonra diğerleri
  $("basla").onclick = () => {
    const once = sMod === "karisik" ? g.slice(0, sAdet / 2) : [];
    const l = karistir(tekil([...once, ...paylastir(cozulmemis(secim[sMod]), sAdet)]).slice(0, sAdet));
    sSure ? sinavBasla(l, Math.ceil(l.length * 1.125)) : testAc(l);
  };
  if ($("devam")) $("devam").onclick = sinavDon;
}

// ---- Süreli test: cevaplar bitince değerlendirilir. Sekme kapansa da süre işler, kaldığı yerden açılır. ----
const SINAV = "mevzuat-sinav";
let saat;
const sinavOku = () => { try { const x = JSON.parse(localStorage.getItem(SINAV)); return x && Array.isArray(x.l) && x.l.length ? x : null; } catch { return null; } };
const sinavYaz = () => { try { T?.sinav ? localStorage.setItem(SINAV, JSON.stringify({ bitis: T.bitis, i: T.i, l: T.l.map(x => [x.q.id, x.s, x.v]) })) : localStorage.removeItem(SINAV); } catch {} };
function sinavAc() { if (location.hash === "#sorular") { soruCiz(); kap.scrollTo(0, 0); } else location.hash = "sorular"; }
function sinavBasla(l, dk) { T = { sinav: true, bitis: Date.now() + dk * 6e4, l: l.map(q => ({ q, s: karistir(q.o.map((_, j) => j)), v: null })), i: 0, c: [] }; sinavYaz(); sinavAc(); }
function sinavDon() {
  const x = sinavOku(), l = x.l.map(([id, s, v]) => ({ q: sorular.find(q => q.id === id), s, v })).filter(y => y.q);
  T = { sinav: true, bitis: x.bitis, l, i: Math.min(x.i, l.length - 1), c: [] }; sinavAc();
}
function sinavBitir(sure) {
  clearInterval(saat);
  T.l.forEach(x => { const ok = x.v === 0; T.c.push({ q: x.q, ok, v: x.v }); if (x.v !== null) cevapla(x.q, ok); });
  T.sinav = false; T.ozet = true; T.i = T.l.length; T.v = null; sinavYaz();
  if (yer() === "sorular") { soruCiz(); kap.scrollTo(0, 0); }
  // Pazar testi en az yarısı cevaplandıysa günün işi sayılır
  const d = gosterilen || bugun(), p = plan(d);
  if (p.g === 6 && T.c.length >= 40 && T.c.filter(c => c.v !== null).length * 2 >= T.c.length) oto(metin(d), "t", "Test");
  if (sure) bildir("Süre doldu, test değerlendirildi.");
}
const kalanSure = () => { const k = Math.max(0, Math.ceil((T.bitis - Date.now()) / 1000)); return `${k / 60 | 0}:${String(k % 60).padStart(2, "0")}`; };
function sinavCiz() {
  clearInterval(saat);
  if (Date.now() >= T.bitis) return sinavBitir(true);
  saat = setInterval(() => { if (!T?.sinav) return clearInterval(saat); if (Date.now() >= T.bitis) return sinavBitir(true); if ($("saat")) $("saat").textContent = kalanSure(); }, 500);
  const { q, s, v } = T.l[T.i], dolu = T.l.filter(x => x.v !== null).length;
  baslik("Süreli test, " + DERSLER[q.d].kisa, `Soru ${T.i + 1} / ${T.l.length}`, "");
  ana.innerHTML = `<div class="sure"><span>Kalan süre <strong id="saat" role="timer">${kalanSure()}</strong></span><span>${dolu} soru işaretli</span></div><div class="kart" style="min-height:0"><p class="s" style="margin:0">${kok(q.s)}</p></div>` +
  s.map(j => `<button class="o${j === v ? " sec1" : ""}" data-j="${j}" aria-pressed="${j === v}">${yaz(q.o[j])}</button>`).join("") +
  `<div class="iki" style="margin-top:14px"><button class="ince" id="geri"${T.i ? "" : " disabled"}>Önceki</button><button id="ileri"${T.i + 1 < T.l.length ? "" : " disabled"}>Sonraki</button></div>
  <h2>Sorular</h2><div class="izgara">${T.l.map((x, i) => `<button class="${x.v === null ? "ince" : ""}${i === T.i ? " bu" : ""}" data-i="${i}" aria-label="Soru ${i + 1}${x.v === null ? ", boş" : ", işaretli"}">${i + 1}</button>`).join("")}</div>
  <div class="sira"><button class="kir" id="bitir">Testi bitir</button></div>`;
  ana.querySelectorAll(".o").forEach(b => b.onclick = () => { const j = +b.dataset.j; T.l[T.i].v = T.l[T.i].v === j ? null : j; sinavYaz(); sinavCiz(); ana.querySelector(`[data-j="${j}"]`).focus({ preventScroll: true }); });
  const gec = i => { T.i = i; sinavYaz(); sinavCiz(); kap.scrollTo(0, 0); };
  $("geri").onclick = () => gec(T.i - 1); $("ileri").onclick = () => gec(T.i + 1);
  ana.querySelectorAll("[data-i]").forEach(b => b.onclick = () => gec(+b.dataset.i));
  let emin = false; $("bitir").onclick = () => { const bos = T.l.length - T.l.filter(x => x.v !== null).length; if (bos && !emin) { emin = true; $("bitir").textContent = `${bos} soru boş. Yine de bitir`; return; } sinavBitir(false); };
}
const maddeBag = q => DERSLER[q.d].metin && Number.isFinite(sirano(q.m)) ? `<a href="#kanun/${q.d}/m${encodeURIComponent(String(q.m).replace(/^m\.\s*/, "").match(/^(?:EK-|Ek |Geçici )?\d+(?:\/[A-Z])?/)?.[0] || "")}">${kac(kaynak(q))}, maddeyi oku</a>` : `<strong>${kac(kaynak(q))}</strong>`;

function soruCiz() {
  if (T.sinav) return sinavCiz();
  const x = T.l[T.i];
  if (!x) {
    const d = T.c.filter(c => c.ok).length, y = T.c.filter(c => !c.ok), gr = {};
    T.c.forEach(c => { const g = gr[DERSLER[c.q.d].kisa] ||= [0, 0]; g[1]++; g[0] += c.ok; });
    baslik("Sonuç", `${T.c.length} soruda ${d} doğru`, `Başarı: %${Math.round(100 * d / T.c.length)}`);
    ana.innerHTML = Object.entries(gr).map(([a, g]) => `<div class="ders"><span>${kac(a)}</span><span class="bar"><i style="width:${100 * g[0] / g[1]}%"></i></span><strong>${g[0]}/${g[1]}</strong></div>`).join("") +
    (y.length ? `<h2>Tekrar edilecek maddeler</h2>${T.ozet ? "" : `<p class="not">Bu sorular 1, 3, 7 ve 14 gün arayla yeniden sorulur.</p>`}${y.map(c => `<div class="sonuc"><p><strong>${kok(c.q.s)}</strong></p>${T.ozet ? `<p class="no">${c.v === null ? "Boş bıraktınız." : "Cevabınız: " + yaz(c.q.o[c.v])}</p>` : ""}<p class="ok">Doğrusu: ${yaz(c.q.o[0])}</p><p>${yaz(c.q.n)}</p><p>${maddeBag(c.q)}</p></div>`).join("")}` : "") + (T.is ? siraDugme(T.is) : "") +
    `<div class="sira"><button id="bit"${T.is ? ` class="ince"` : ""}>Yeni test</button><button class="ince" id="kop">Sonucu kopyala</button></div><textarea id="elle" readonly hidden aria-label="Kopyalanacak metin"></textarea>`;
    $("bit").onclick = () => { T = null; ciz(); };
    if (T.is) {
      siraBagla(T.is, () => { T = null; });
      const G = programGunu();
      if (G && !T.yarim && (T.is !== "m" || !G.p.H.m?.[G.p.g])) oto(G.k, T.is, G.p.is.find(i => i[0] === T.is)[1]);
    }
    $("kop").onclick = () => kopyala(`Test sonucu: ${d}/${T.c.length}\n` + Object.entries(gr).map(([a, g]) => `${a}: ${g[0]}/${g[1]}`).join("\n") + `\nYanlışlar: ${y.map(c => kaynak(c.q)).join(", ") || "yok"}`, "Sonuç kopyalandı.");
    return;
  }
  const { q, s } = x, v = T.v;
  baslik(kac(DERSLER[q.d].kisa), `Soru ${T.i + 1} / ${T.l.length}`, "");
  ana.innerHTML = `<div class="kart" style="min-height:0"><p class="s" style="margin:0">${kok(q.s)}</p></div>` +
  s.map(j => `<button class="o${v !== null ? j === 0 ? " d" : j === v ? " y" : "" : ""}" data-j="${j}"${v !== null ? " disabled" : ""}>${yaz(q.o[j])}</button>`).join("") +
  (v !== null ? `<div class="blok" id="ger" tabindex="-1"><p><span class="${v ? "no" : "ok"}">${v ? "Yanlış." : "Doğru."}</span> ${v ? "Doğru cevap: " + yaz(q.o[0]) + ". " : ""}${yaz(q.n)}</p><p>${maddeBag(q)}</p></div><button class="tam" id="ileri">${T.i + 1 < T.l.length ? "Sonraki soru" : "Sonucu gör"}</button>` : "") +
  `<div class="sira"><button class="ince" id="cik">Testi bırak</button></div>`;
  ana.querySelectorAll(".o").forEach(b => b.onclick = () => { T.v = +b.dataset.j; const ok = T.v === 0; T.c.push({ q, ok }); cevapla(q, ok); soruCiz(); $("ger").focus({ preventScroll: true }); $("ileri").scrollIntoView({ block: "nearest" }); });
  if ($("ileri")) $("ileri").onclick = () => { T.i++; T.v = null; soruCiz(); kap.scrollTo(0, 0); };
  $("cik").onclick = () => { if (T.c.length) { T.yarim = T.c.length < T.l.length; T.l.length = T.c.length; T.i = T.l.length; T.v = null; } else T = null; ciz(); };
}

// ---- Kanunlar: metin/ ve anlatim/ dosyaları yalnızca açılan kanun için yüklenir ----
const YAZI = "mevzuat-yazi", BOY = [18, 20, 22, 25, 28];
let boy = 1, gorunum = "ikisi", arama = "";
try { const x = JSON.parse(localStorage.getItem(YAZI)); if (BOY[x?.[0]]) boy = x[0]; if (["ikisi", "metin", "anlatim"].includes(x?.[1])) gorunum = x[1]; } catch {}
const yaziSakla = () => { try { localStorage.setItem(YAZI, JSON.stringify([boy, gorunum])); } catch {} };
const gelenler = {};
const betik = u => new Promise((ok, no) => { const s = document.createElement("script"); s.src = u; s.onload = ok; s.onerror = () => { s.remove(); no(); }; document.head.append(s); });
const kanunYukle = d => gelenler[d] ||= Promise.all([betik(`metin/${d}.js`), betik(`anlatim/${d}.js`).catch(() => {})]).then(() => {
  const K = { madde: window.METIN[d], ac: {}, konu: [] };
  for (const r of (window.ANLATIM?.[d] || "").trim().split("\n")) {
    const p = r.split("|");
    if (r[0] === "#") K.konu.push({ a: p[0].slice(1), ad: p[1], giris: p[2] || "" }); else if (p[1]) K.ac[p[0]] = p;
  }
  return K;
}).catch(e => { delete gelenler[d]; throw e; });
// Değişiklik notları (Değişik: ..., Ek fıkra: ...) resmî metnin parçasıdır; okumayı bölmesin diye küçük yazılır.
const fikra = s => { const alt = s.startsWith("##"); const t = kac(alt ? s.slice(2) : s).replace(/\((?:(?:Yeniden )?(?:Ek|Değişik|Mülga|İptal|Başlığı|Aynen|Düzenleme|Yeniden))(?![\p{Ll}]{2})[^()]*(?:\([^()]*\)[^()]*)*\)/gu, m => `<small>${m}</small>`); return alt ? `<h4>${t}</h4>` : `<p${/^(?:\(\d+\)|\d+[.)-]|[a-zçğıöşü]{1,2}\))/.test(s) ? ` class="bent"` : ""}>${t}</p>`; };
const maddeAdi = a => /^\d/.test(a.n) ? "Madde " + a.n : a.n;
const adres = n => "m" + encodeURIComponent(n);
function maddeCiz(a, K, d) {
  const x = K.ac[a.n], ac = x && gorunum !== "metin", mt = gorunum !== "anlatim" || !x;
  return `<article class="madde" id="${adres(a.n)}">${a.u ? `<p class="kisim">${a.u.map(kac).join(" · ")}</p>` : ""}<h3>${maddeAdi(a)}${a.b && a.b !== a.n ? `<span>${kac(a.b)}</span>` : ""}</h3>` +
  (ac ? `<div class="sade"><p class="etiket">Sade anlatım</p><p>${yaz(x[1])}</p>${x[2] ? `<p class="dikkat"><strong>Dikkat:</strong> ${yaz(x[2])}</p>` : ""}</div>` : "") +
  (mt ? `<div class="resmi">${ac ? `<p class="etiket">${DERSLER[d].no ? "Kanun" : "Yönetmelik"} metni</p>` : ""}${a.p.map(fikra).join("")}${(a.d || []).map(n => `<p class="dip">${kac(n)}</p>`).join("")}</div>` : "") + `</article>`;
}
const okunanlar = Object.keys(DERSLER).filter(d => DERSLER[d].metin);
function sayfaKanun() {
  const [, d, yol] = location.hash.slice(1).split("/").map(decodeURIComponent);
  if (!DERSLER[d]?.metin) {
    baslik("Konu anlatımı ve metin", "Kanunlar ve yönetmelikler", "Maddeyi büyük yazıyla okuyun. Sade anlatım ayrı kutudadır, resmî metnin yerine geçmez.");
    ana.innerHTML = `<div class="liste">${okunanlar.map(i => `<a href="#kanun/${i}"><b>${kac(DERSLER[i].ad)}</b><span>${sorular.filter(q => q.d === i).length} soru</span></a>`).join("")}</div>`;
    return;
  }
  const D = DERSLER[d], hedef = location.hash;
  baslik("Konu anlatımı ve metin", D.ad, ""); ana.innerHTML = `<p>Açılıyor…</p>`;
  kanunYukle(d).then(K => { if (location.hash !== hedef) return; yol ? okumaCiz(d, K, yol) : kanunCiz(d, K); })
    .catch(() => { if (location.hash === hedef) { ana.innerHTML = `<p>Metin açılamadı. İnternet bağlantınızı kontrol edin.</p><div class="sira"><button id="yeniden">Yeniden dene</button></div>`; $("yeniden").onclick = sayfaKanun; } });
}
// Konu başlığı yoksa çalışma planındaki günler konu yerine geçer.
const bolumler = (d, K) => K.konu.length ? K.konu : HAFTALAR.slice(0, 8).flatMap(H => (H.m || []).map((a, g) => ({ a, d: H.kd?.[g] || H.k, ad: H.g[g].split(/[,:] /)[0], giris: "" }))).filter(x => x.a && x.d === d);
const yolAc = a => a.replace(/\//g, "");
function kanunCiz(d, K) {
  const D = DERSLER[d], B = bolumler(d, K);
  $("alt").textContent = `${K.madde.length} madde. Metin 28 Aralık 2026'da ${D.no ? "mevzuat.gov.tr'den" : d === "DAY" ? "Resmî Gazete'den" : "Diyanet Hukuk Müşavirliği sitesinden"} alındı.`;
  ana.innerHTML = `<p><label for="ara">Madde numarası veya kelime</label></p><input type="search" id="ara" autocomplete="off" value="${kac(arama)}"><div id="bul"></div>
  <div id="konular"><h2>Konular</h2><div class="liste">${B.map(b => `<a href="#kanun/${d}/${yolAc(b.a)}"><b>${kac(b.ad)}</b><span>${b.a.replace(/-1999$/, " ve sonrası").replace(/-1\d\d\d$/, " ve sonrası").replace(/^0-/, "Başlangıç-").replace(/,/g, ", ")}</span></a>`).join("")}</div>
  <h2>Maddeler</h2><div class="liste dar">${K.madde.filter(a => !a.x).map(a => `<a href="#kanun/${d}/${adres(a.n)}"><b>${maddeAdi(a)}</b><span>${kac(a.b === a.n ? "" : a.b)}</span></a>`).join("")}</div></div>
  <div class="sira"><a class="dugme ince" href="${D.no ? MEVZUAT + D.no : YONETMELIK}">Resmî sitede aç</a></div>`;
  const kucuk = s => s.toLocaleLowerCase("tr");
  const ara = () => {
    arama = $("ara").value; const t = kucuk(arama.trim()); $("konular").hidden = !!t; if (!t) { $("bul").innerHTML = ""; return; }
    const say = /^\d/.test(t), l = K.madde.filter(a => say ? kucuk(a.n).split("/")[0] === t.split("/")[0] : t.length > 2 && kucuk(a.b + " " + a.p.join(" ") + " " + (K.ac[a.n]?.slice(1).join(" ") || "")).includes(t));
    $("bul").innerHTML = l.length ? `<p class="not">${l.length} maddede bulundu.</p><div class="liste dar">${l.slice(0, 60).map(a => `<a href="#kanun/${d}/${adres(a.n)}"><b>${maddeAdi(a)}</b><span>${kac(a.b)}</span></a>`).join("")}</div>` : `<p>${!say && t.length < 3 ? "En az üç harf yazın." : "Bulunamadı."}</p>`;
  };
  $("ara").oninput = ara; if (arama) ara();
}
function okumaCiz(d, K, yol) {
  const B = bolumler(d, K), tek = /^m/.test(yol) ? yol.slice(1) : null;
  const j = B.findIndex(b => yolAc(b.a) === yol), i = aralik(tek ?? (B[j]?.a || yol)), sec = K.madde.filter(a => tek ? a.n === tek : i(a.n));
  if (!sec.length) { location.replace("#kanun/" + d); return; }
  const kendi = B.findIndex(b => aralik(b.a)(sec[0].n)), b = tek ? null : B[j], sr = sorular.filter(q => q.d === d && sec.some(a => sirano(a.n) === sirano(q.m)));
  const x = K.madde.indexOf(sec[0]), once = tek ? K.madde[x - 1] : B[j - 1], sonra = tek ? K.madde[x + 1] : B[j + 1], bag = y => `#kanun/${d}/${tek ? adres(y.n) : yolAc(y.a)}`, ad = y => tek ? maddeAdi(y) : y.ad;
  // Açılan konu günün dersiyse sonda kanunun devamı değil, programdaki sıradaki iş gelir
  const G = programGunu(), gunun = !!G && dersAdres(G.p) === `#kanun/${d}/${yol}`;
  const gecmis = Array.from({ length: Math.max(0, Math.min(plan(bugun()).n + 1, 70)) }, (_, i) => ekle(baslangic(), i)).find(x => { const q = plan(x); return q.g < 6 && q.H.m?.[q.g] && dersAdres(q) === `#kanun/${d}/${yol}`; });
  const okunan = gunun ? G.k : gecmis && metin(gecmis);
  baslik(DERSLER[d].ad, tek ? maddeAdi(sec[0]) : b?.ad || "Seçilen maddeler", "");
  const ciz1 = () => {
    ana.innerHTML = `<div class="ayar"><div class="sec" role="group" aria-label="Görünüm">${[["ikisi", "Anlatım ve metin"], ["metin", "Metin"], ["anlatim", "Anlatım"]].map(([v, t]) => `<label><input type="radio" name="gor" id="gor-${v}" value="${v}"${gorunum === v ? " checked" : ""}><span>${t}</span></label>`).join("")}</div>
    <div class="harf"><button class="ince" id="kucult" aria-label="Yazıyı küçült"${boy ? "" : " disabled"}>A−</button><button class="ince" id="buyut" aria-label="Yazıyı büyüt"${boy < BOY.length - 1 ? "" : " disabled"}>A+</button></div></div>
    <div class="oku" style="--boy:${BOY[boy]}px">${b?.giris ? `<div class="giris">${b.giris.split("¶").map(p => `<p>${yaz(p)}</p>`).join("")}</div>` : ""}${sec.map(a => a.x ? `<p class="kalkti" id="${adres(a.n)}">${maddeAdi(a)} yürürlükten kaldırıldı.</p>` : maddeCiz(a, K, d)).join("")}</div>
    ${gunun ? siraDugme("m") : ""}<div class="sira">${sr.length ? `<button${gunun ? ` class="ince"` : ""} id="cozb">Bu ${tek ? "maddeden" : "konudan"} soru çöz (${sr.length})</button>` : ""}${tek && kendi >= 0 ? `<a class="dugme ince" href="#kanun/${d}/${yolAc(B[kendi].a)}">Konunun tamamı</a>` : ""}${T ? `<a class="dugme ince" href="#sorular">Teste dön</a>` : ""}<a class="dugme ince" href="#kanun/${d}">Bütün konular</a></div>
    ${gunun ? "" : `<div class="gecis">${once ? `<a href="${bag(once)}">‹ ${kac(ad(once))}</a>` : "<span></span>"}${sonra ? `<a href="${bag(sonra)}">${kac(ad(sonra))} ›</a>` : ""}</div>`}`;
    if (gunun) siraBagla("m");
    okumayiIzle(okunan, ana.lastElementChild);
    // Yazı boyu ya da görünüm değişince ekrandaki madde yerinde kalsın
    const koru = f => { const m = [...ana.querySelectorAll(".madde")].find(e => e.getBoundingClientRect().bottom > 80), id = m?.id, y = m?.getBoundingClientRect().top; f(); yaziSakla(); ciz1(); if (id && kap.scrollTop > 200) kap.scrollBy(0, $(id).getBoundingClientRect().top - y); };
    $("kucult").onclick = () => { koru(() => boy--); (boy ? $("kucult") : $("buyut")).focus({ preventScroll: true }); };
    $("buyut").onclick = () => { koru(() => boy++); (boy < BOY.length - 1 ? $("buyut") : $("kucult")).focus({ preventScroll: true }); };
    ana.querySelectorAll("[name=gor]").forEach(c => c.onchange = () => { koru(() => gorunum = c.value); $("gor-" + gorunum).focus({ preventScroll: true }); });
    if ($("cozb")) $("cozb").onclick = () => { testAc(cozulmemis(sr).slice(0, 20), gunun ? "m" : undefined); };
  };
  ciz1();
}

// ---- Kompozisyon ----
let yHafta = null;
function sayfaKompozisyon() {
  const p = plan(bugun()); yHafta ??= p.h ?? 0;
  const say = () => ($("yazi").value.match(/\S+/g) || []).length;
  baslik(`${yHafta + 1}. hafta yazısı`, KONULAR[yHafta], "250-300 kelime. Giriş, gelişme, sonuç.");
  ana.innerHTML = `<div class="gun"><button class="ince" id="once" aria-label="Önceki konu"${yHafta ? "" : " disabled"}>‹</button><h2 id="kel">0 kelime</h2><button class="ince" id="sonra" aria-label="Sonraki konu"${yHafta < 9 ? "" : " disabled"}>›</button></div>
  <textarea id="yazi" aria-label="Kompozisyon metni"></textarea>
  <div class="sira"><button id="kop">Yazıyı kopyala</button></div><textarea id="elle" readonly hidden aria-label="Kopyalanacak metin"></textarea>
  <div class="blok"><h2>Bitirmeden bakın</h2><p>Ana düşünce girişte tek cümleyle söylendi mi? Her paragraf tek düşünce taşıyor mu? En az bir somut örnek var mı? Sonuç yeni bilgi getirmeden bağlıyor mu? “de/da”, “ki” ve kesme işaretlerini son okumada tek tek denetleyin.</p></div>`;
  const y = $("yazi"), h = yHafta; y.value = S.e[h]?.[0] || "";
  const guncel = () => $("kel").textContent = say() + " kelime"; guncel();
  const yaziGun = metin(ekle(baslangic(), 7 * h + 6));
  let z; y.oninput = () => { guncel(); if (say() >= 250) oto(yaziGun, "y", "Yazı"); S.e[h] = [y.value, Date.now()]; clearTimeout(z); z = setTimeout(kaydet, 400); };
  $("once").onclick = () => { kaydet(); yHafta--; ciz(); }; $("sonra").onclick = () => { kaydet(); yHafta++; ciz(); };
  $("kop").onclick = () => kopyala(`Kompozisyon: ${KONULAR[h]}\n(${say()} kelime)\n\n${y.value}`, "Yazı kopyalandı.");
}

// ---- İlerleme ve cihazlar arası taşıma ----
const b64 = u => { let s = ""; for (const c of u) s += String.fromCharCode(c); return btoa(s).replace(/\+/g, "-").replace(/\//g, "_").replace(/=+$/, ""); };
const akis = async (b, t) => new Uint8Array(await new Response(new Blob([b]).stream().pipeThrough(t)).arrayBuffer());
async function kodYap() { const { e, ...o } = S; return b64(await akis(new TextEncoder().encode(JSON.stringify(o)), new CompressionStream("gzip"))); }
async function kodAl(k) {
  k = k.trim().replace(/^[\s\S]*#t-/, "").replace(/\s/g, "");
  const u = Uint8Array.from(atob(k.replace(/-/g, "+").replace(/_/g, "/")), c => c.charCodeAt(0));
  const n = birlestir(S, duzgun(JSON.parse(new TextDecoder().decode(await akis(u, new DecompressionStream("gzip"))))));
  kaydet(); return n;
}
function sayfaIlerleme() {
  const t = bugun(); let seri = 0; for (let i = yapilan(t) ? 0 : 1; yapilan(ekle(t, -i)); i++) seri++;
  const cz = Object.values(S.q), dg = cz.filter(x => x[0]).length;
  baslik("İlerleme", seri ? `${seri} gündür aralıksız` : "Bugün ilk işi işaretleyin", `${cz.length} farklı soru çözüldü, ${dg} tanesinde son cevap doğru. ${Object.keys(S.k).length} kart görüldü.`);
  const g14 = Array.from({ length: 14 }, (_, i) => ekle(t, i - 13));
  const zayif = sorular.filter(q => S.q[q.id]?.[2]).sort((a, b) => S.q[b.id][2] - S.q[a.id][2] || S.q[a.id][0] - S.q[b.id][0]).slice(0, 8);
  ana.innerHTML = `<h2>Son 14 gün</h2><div class="hafta">${g14.map(d => { const y = yapilan(d); return `<div title="${uzun(d)}: ${y} dakika"><i style="height:${y / 180 * 70}px"></i>${d.getDate()}</div>`; }).join("")}</div>
  <h2>Yerleşen kartlar</h2><p class="not">En az üç kez arka arkaya bilinen kartlar yerleşmiş sayılır.</p>${Object.keys(DERSLER).map(i => { const l = kartlar.filter(k => k.d === i), n = l.filter(k => S.k[k.id]?.[0] >= 3).length; return `<div class="ders"><span>${kac(DERSLER[i].kisa)}</span><span class="bar"><i style="width:${100 * n / l.length}%"></i></span><strong>${n}/${l.length}</strong></div>`; }).join("")}
  <h2>En çok yanıldığınız maddeler</h2>${zayif.length ? `<table><tbody>${zayif.map(q => `<tr><td>${kac(kaynak(q))}</td><td>${yaz(q.s)}</td></tr>`).join("")}</tbody></table>` : `<p>Henüz yanlış yok.</p>`}
  <h2>Telefon ve tablet</h2>` + (bulut ? `<p>İlerleme ve yazılar cihazlarınız arasında kendiliğinden eşitleniyor.</p>` : `<p>Kayıt yalnızca bu cihazın tarayıcısında durur, kendiliğinden eşitlenmez. Öbür cihaza taşımak için bağlantıyı kopyalayıp kendinize gönderin ve orada açın. İki cihazın kaydı birleşir, hiçbiri silinmez.</p>
  <div class="sira"><button id="tasi">Taşıma bağlantısını kopyala</button></div><textarea id="elle" readonly hidden aria-label="Taşıma bağlantısı"></textarea>
  <p><label for="gelen">Bağlantı uygulama içinde açılmıyorsa buraya yapıştırın:</label></p><textarea id="gelen" rows="2"></textarea><div class="sira"><button class="ince" id="al">Kaydı birleştir</button></div>
  <p class="not">Kompozisyonlar bu bağlantıya girmez, yazı sayfasından kopyalayın. Tarayıcı verilerini silerseniz kayıt da silinir.</p>${yerel ? "" : `<p class="no">Bu tarayıcı kayda izin vermiyor. Gizli sekmeyi kapatıp normal sekmede açın.</p>`}`) +
  `<h2>Programın başlangıcı</h2><p><label for="basl">Pazartesi günü seçin:</label></p><div class="sira"><input type="date" id="basl" value="${metin(baslangic())}"></div>`;
  if ($("tasi")) {
    $("tasi").onclick = async () => { try { kopyala(location.href.split("#")[0] + "#t-" + await kodYap(), "Bağlantı kopyalandı. Öbür cihazda açın."); } catch { bildir("Bu tarayıcı taşımayı desteklemiyor, güncelleyin."); } };
    $("al").onclick = async () => { try { const n = await kodAl($("gelen").value); sayfaIlerleme(); bildir(`${n} kayıt alındı.`); } catch { bildir("Bağlantı eksik veya bozuk."); } };
  }
  $("basl").onchange = e => { if (!e.target.value) return; if (tarih(e.target.value).getDay() !== 1) { bildir("Haftalar pazartesi başlar, bir pazartesi seçin."); e.target.value = metin(baslangic()); return; } koy("a", "bas", e.target.value); bildir("Program yeni tarihe göre düzenlendi."); };
}

// ---- Yönlendirme ----
const SAYFA = { bugun: sayfaBugun, is: sayfaIs, kanun: sayfaKanun, kartlar: sayfaKartlar, sorular: sayfaSorular, kompozisyon: sayfaKompozisyon, ilerleme: sayfaIlerleme };
const yer = () => { const y = location.hash.slice(1).split("/")[0]; return SAYFA[y] ? y : "bugun"; };
function ciz() {
  const y = yer(); SAYFA[y]();
  document.querySelectorAll("nav a").forEach(a => a.hash === "#" + (y === "is" ? "bugun" : y) ? a.setAttribute("aria-current", "page") : a.removeAttribute("aria-current"));
}
async function git() {
  if (location.hash.startsWith("#t-")) {
    const k = location.hash; history.replaceState(null, "", "#ilerleme");
    try { const n = await kodAl(k); ciz(); bildir(`${n} kayıt bu cihaza eklendi.`); } catch { ciz(); bildir("Taşıma bağlantısı eksik veya bozuk."); }
    return;
  }
  kap.scrollTo(0, 0); ciz();
}
addEventListener("hashchange", git);
// Gece yarısı geçince veya sekmeye dönünce günü tazele
let sonGun = metin(bugun());
document.addEventListener("visibilitychange", () => { if (!document.hidden && metin(bugun()) !== sonGun) { sonGun = metin(bugun()); gosterilen = null; if (yer() === "bugun") ciz(); } });
addEventListener("storage", e => { if (e.key === ANAHTAR && birlestir(S, oku()) && ["bugun", "ilerleme"].includes(yer())) ciz(); });
git();

// Çevrimdışı kullanım (yalnızca site olarak yayımlandığında)
if (location.protocol === "https:" && !window.claude && "serviceWorker" in navigator) navigator.serviceWorker.register("sw.js").catch(() => {});

// Özel önizlemede kayıt hesap üzerinden eşitlenir; GitHub'daki sitede bu bölüm çalışmaz.
if (window.claude?.use) (async () => {
  const db = await window.claude.use("db"); if (!db) return;
  const b = db.doc("ilerleme/defter");
  b.onSnapshot(s => {
    if (s.metadata?.fromCache) return;
    let u = duzgun(null); try { if (s.exists) u = duzgun(JSON.parse(s.data().j)); } catch {}
    const ilk = !bulut; bulut = b;
    const n = birlestir(S, u);
    if (n) { try { localStorage.setItem(ANAHTAR, JSON.stringify(S)); } catch {} }
    if (birlestir(u, S)) gonder();
    if ((n || ilk) && ["bugun", "ilerleme"].includes(yer())) ciz();
  });
})().catch(() => {});
}
