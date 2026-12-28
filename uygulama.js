{
const $ = i => document.getElementById(i), ana = $("ana");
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
const kaynak = x => (DERSLER[x.d].no ? DERSLER[x.d].kisa + " m." : DERSLER[x.d].kisa + ", ") + x.m;

// ---- Tarih (hep yerel saat) ----
const bas = d => new Date(d.getFullYear(), d.getMonth(), d.getDate());
const metin = d => `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, "0")}-${String(d.getDate()).padStart(2, "0")}`;
const tarih = s => { const [y, m, g] = s.split("-").map(Number); return new Date(y, m - 1, g); };
const ekle = (d, n) => new Date(d.getFullYear(), d.getMonth(), d.getDate() + n);
const fark = (a, b) => Math.round((bas(a) - bas(b)) / GUN);
const uzun = d => `${d.getDate()} ${AYLAR[d.getMonth()]} ${GUNLER[d.getDay()]}`;

// ---- Kayıt. Her öğe [değer..., zaman]; iki cihaz birleşirken yeni zaman kazanır. ----
// k: kartlar [kutu, sonraki gün, t]   q: sorular [son sonuç, çözüm, yanlış, t]   g: günlük işler [0/1, t]   e: yazılar [metin, t]   a: ayarlar [değer, t]
let S = { k: {}, q: {}, g: {}, e: {}, a: {} };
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
    ? [["y", "Kompozisyon", KONULAR[h] + (h ? "" : " Bu konuyu yeniden yazın.") + " 60 dakika yazın, 30 dakika düzeltin.", 90], ["t", h === 8 ? "İlk deneme ve yanlışların analizi" : "Test ve yanlışların analizi", "Bu haftanın ve önceki haftaların derslerinden soru çözün, yanlışları deftere yazın.", 90]]
    : [["m", H.g[g], "Maddeyi okuyun, kapatıp özetini kendi cümlenizle yazın.", 110], ["a", "Arapça", g % 2 ? "Dil bilgisi" : "Metin çevirisi", 20], ["s", "Sözlü dersi", "Tilavet ve meal, ardından " + SOZLU[g][h % SOZLU[g].length].replace(/^[A-ZİŞ](?!ürk)/, c => c.toLocaleLowerCase("tr")) + ".", 30], ["r", "Kaynaksız hatırlama", "Önceki günün maddelerini bakmadan söyleyin, sonra kartları çevirin.", 20]];
  p.ders = g === 6 ? H.k : H.kd ? H.kd[g] : H.k;
  return p;
}
const yapilan = d => { const p = plan(d); if (!p.is) return 0; const t = metin(d); return p.is.reduce((x, i) => x + (S.g[t + i[0]]?.[0] ? i[3] : 0), 0); };

const bugun = () => bas(new Date());
const bekleyen = d => kartlar.filter(k => (!d || d.includes(k.d)) && S.k[k.id] && S.k[k.id][1] <= metin(bugun()));
const yeni = d => kartlar.filter(k => (!d || d.includes(k.d)) && !S.k[k.id]);
const baslik = (u, b, a) => { $("ust").textContent = u; $("baslik").textContent = b; $("alt").textContent = a; };

// ---- Bugün ----
let gosterilen = null;
function sayfaBugun() {
  const t = bugun(), d = gosterilen || t, p = plan(d), k = metin(d), uzak = fark(d, t);
  if (p.is) baslik(`${p.h + 1}. hafta, ${p.n + 1}. gün`, p.g === 6 ? "Yazı ve test günü" : p.H.g[p.g], "Hafta sonu hedefi: " + p.H.hedef);
  else baslik("On haftalık program", p.n < 0 ? `Program ${uzun(baslangic())} günü başlıyor` : "Program tamamlandı", p.n < 0 ? "O güne kadar kartlara göz atabilirsiniz." : "Kartlar ve sorularla tekrara devam edin.");
  const top = p.is ? p.is.reduce((x, i) => x + i[3], 0) : 0, yap = yapilan(d), b = bekleyen().length;
  ana.innerHTML = `<div class="gun"><button class="ince" id="once" aria-label="Önceki gün">‹</button><h2>${uzun(d)}${uzak ? "" : ", bugün"}</h2><button class="ince" id="sonra" aria-label="Sonraki gün">›</button></div>` +
  (uzak ? `<div class="sira" style="justify-content:center"><button class="ince" id="don">Bugüne dön</button></div>` : "") +
  (p.is ? `<div class="bar" role="img" aria-label="${top} dakikanın ${yap} dakikası tamam"><i style="width:${100 * yap / top}%"></i></div><p class="not">${yap} / ${top} dakika tamamlandı</p>` +
    p.is.map(([i, ad, ac, dk]) => `<label class="is${S.g[k + i]?.[0] ? " bitti" : ""}"><input type="checkbox" id="is-${i}" data-is="${k + i}"${S.g[k + i]?.[0] ? " checked" : ""}><span><b>${yaz(ad)}</b>${yaz(ac)}</span><i>${dk} dk</i></label>`).join("") : "") +
  `<div class="sira"><a class="dugme" href="#kartlar">${b ? b + " kartın tekrarı geldi" : "Kart çalış"}</a>${p.is ? (p.H.y ? `<a class="dugme ince" href="${YONETMELIK}">Yönetmelik metinleri</a>` : `<a class="dugme ince" href="${MEVZUAT + DERSLER[p.ders].no}">${kac(DERSLER[p.ders].kisa)} metnini aç</a>`) + `<button class="ince" id="coz">${p.g === 6 ? "Teste başla" : "Soru çöz"}</button>` : ""}</div>` +
  `<h2>On haftalık program</h2><table><tbody>${HAFTALAR.map((H, i) => { const x = ekle(baslangic(), 7 * i); return `<tr${p.h === i ? ' class="simdi"' : ""}><td>${x.getDate()} ${AYLAR[x.getMonth()].slice(0, 3)}</td><td>${kac(H.ad)}</td></tr>`; }).join("")}</tbody></table>`;
  $("once").onclick = () => { gosterilen = ekle(d, -1); ciz(); };
  $("sonra").onclick = () => { gosterilen = ekle(d, 1); ciz(); };
  if ($("don")) $("don").onclick = () => { gosterilen = null; ciz(); };
  if ($("coz")) $("coz").onclick = () => { const ds = new Set(p.g === 6 ? HAFTALAR.slice(0, p.h + 1).flatMap(H => H.kd || [H.k]) : [p.ders]); if (p.g === 6) { ds.add("AR"); ds.add("DIN"); } sSec = [...ds]; T = null; location.hash = "sorular"; };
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
  if (!k) { baslik("Aralıklı tekrar", "Oturum bitti", `${O.top} kart tamamlandı.`); ana.innerHTML = `<div class="sira"><button id="bit">Yeni oturum</button><a class="dugme ince" href="#sorular">Soru çöz</a></div>`; $("bit").onclick = () => { O = null; ciz(); }; $("bit").focus(); return; }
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
let sSec = [], sMod = "karisik", sAdet = 10, T = null;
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
  const d = adlar(sSec), h = sorular.filter(q => d.includes(q.d)), y = yanlislar(d);
  baslik("Çoktan seçmeli", "Soru çöz", "Cevabı işaretleyince gerekçe ve madde numarası çıkar.");
  const rad = (ad, v, m, s) => `<label><input type="radio" name="${ad}" id="${ad}-${v}" value="${v}"${s ? " checked" : ""}><span>${m}</span></label>`;
  ana.innerHTML = `<h2>Dersler</h2><p class="not">Hiçbiri seçili değilse hepsi gelir.</p>${secici("sd", sSec)}
  <h2>Hangi sorular?</h2><div class="sec">${rad("mod", "karisik", `Karışık (${h.length})`, sMod === "karisik")}${rad("mod", "yanlis", `Yanlışlarım (${y.length})`, sMod === "yanlis")}</div>
  <h2>Kaç soru?</h2><div class="sec">${[10, 20, 40].map(n => rad("adet", n, n, sAdet === n)).join("")}</div>
  <div class="sira"><button id="basla"${(sMod === "yanlis" ? y : h).length ? "" : " disabled"}>Başla</button></div>
  <p class="not">Sorular gerçek sınavdan alınmadı. Mevzuat soruları 28 Aralık 2026'daki güncel metne göre, Arapça ve dinî bilgiler ders notlarından ve genel bilgiden yazıldı.</p>`;
  ana.querySelectorAll("input").forEach(c => c.onchange = () => { sSec = secili("sd"); sMod = document.querySelector("[name=mod]:checked").value; sAdet = +document.querySelector("[name=adet]:checked").value; const i = c.id; sayfaSorular(); $(i).focus(); });
  // Önce hiç çözülmemişler, sonra diğerleri
  $("basla").onclick = () => { const l = paylastir(karistir(sMod === "yanlis" ? y : h).sort((a, b) => !!S.q[a.id] - !!S.q[b.id]), sAdet).slice(0, sAdet); T = { l: karistir(l).map(q => ({ q, s: karistir([0, 1, 2, 3]) })), i: 0, c: [], v: null }; soruCiz(); };
}
function soruCiz() {
  const x = T.l[T.i];
  if (!x) {
    const d = T.c.filter(c => c.ok).length, y = T.c.filter(c => !c.ok), gr = {};
    T.c.forEach(c => { const g = gr[DERSLER[c.q.d].kisa] ||= [0, 0]; g[1]++; g[0] += c.ok; });
    baslik("Sonuç", `${T.c.length} soruda ${d} doğru`, `Başarı: %${Math.round(100 * d / T.c.length)}`);
    ana.innerHTML = Object.entries(gr).map(([a, g]) => `<div class="ders"><span>${kac(a)}</span><span class="bar"><i style="width:${100 * g[0] / g[1]}%"></i></span><strong>${g[0]}/${g[1]}</strong></div>`).join("") +
    (y.length ? `<h2>Tekrar edilecek maddeler</h2><table><tbody>${y.map(c => `<tr><td>${kac(kaynak(c.q))}</td><td>${yaz(c.q.s)}<br><span class="ok">${yaz(c.q.o[0])}</span></td></tr>`).join("")}</tbody></table>` : "") +
    `<div class="sira"><button id="bit">Yeni test</button><button class="ince" id="kop">Sonucu kopyala</button></div><textarea id="elle" readonly hidden aria-label="Kopyalanacak metin"></textarea>`;
    $("bit").onclick = () => { T = null; ciz(); };
    $("kop").onclick = () => kopyala(`Test sonucu: ${d}/${T.c.length}\n` + Object.entries(gr).map(([a, g]) => `${a}: ${g[0]}/${g[1]}`).join("\n") + `\nYanlışlar: ${y.map(c => kaynak(c.q)).join(", ") || "yok"}`, "Sonuç kopyalandı.");
    return;
  }
  const { q, s } = x, v = T.v;
  baslik(kac(DERSLER[q.d].kisa), `Soru ${T.i + 1} / ${T.l.length}`, "");
  ana.innerHTML = `<div class="kart" style="min-height:0"><p class="s" style="margin:0">${kok(q.s)}</p></div>` +
  s.map(j => `<button class="o${v !== null ? j === 0 ? " d" : j === v ? " y" : "" : ""}" data-j="${j}"${v !== null ? " disabled" : ""}>${yaz(q.o[j])}</button>`).join("") +
  (v !== null ? `<div class="blok" id="ger" tabindex="-1"><p><span class="${v ? "no" : "ok"}">${v ? "Yanlış." : "Doğru."}</span> ${v ? "Doğru cevap: " + yaz(q.o[0]) + ". " : ""}${yaz(q.n)}</p><p><strong>${kac(kaynak(q))}</strong></p></div><button class="tam" id="ileri">${T.i + 1 < T.l.length ? "Sonraki soru" : "Sonucu gör"}</button>` : "") +
  `<div class="sira"><button class="ince" id="cik">Testi bırak</button></div>`;
  ana.querySelectorAll(".o").forEach(b => b.onclick = () => { T.v = +b.dataset.j; const ok = T.v === 0, e = S.q[q.id] || [0, 0, 0]; T.c.push({ q, ok }); koy("q", q.id, ok ? 1 : 0, e[1] + 1, e[2] + (ok ? 0 : 1)); soruCiz(); $("ger").focus({ preventScroll: true }); $("ileri").scrollIntoView({ block: "nearest" }); });
  if ($("ileri")) $("ileri").onclick = () => { T.i++; T.v = null; soruCiz(); scrollTo(0, 0); };
  $("cik").onclick = () => { if (T.c.length) { T.l.length = T.c.length; T.i = T.l.length; T.v = null; } else T = null; ciz(); };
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
  let z; y.oninput = () => { guncel(); S.e[h] = [y.value, Date.now()]; clearTimeout(z); z = setTimeout(kaydet, 400); };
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
const SAYFA = { bugun: sayfaBugun, kartlar: sayfaKartlar, sorular: sayfaSorular, kompozisyon: sayfaKompozisyon, ilerleme: sayfaIlerleme };
const yer = () => SAYFA[location.hash.slice(1)] ? location.hash.slice(1) : "bugun";
function ciz() {
  const y = yer(); SAYFA[y]();
  document.querySelectorAll("nav a").forEach(a => a.hash === "#" + y ? a.setAttribute("aria-current", "page") : a.removeAttribute("aria-current"));
}
async function git() {
  if (location.hash.startsWith("#t-")) {
    const k = location.hash; history.replaceState(null, "", "#ilerleme");
    try { const n = await kodAl(k); ciz(); bildir(`${n} kayıt bu cihaza eklendi.`); } catch { ciz(); bildir("Taşıma bağlantısı eksik veya bozuk."); }
    return;
  }
  ciz(); scrollTo(0, 0);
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
