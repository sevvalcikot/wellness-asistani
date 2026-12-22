function aaFinal() {
  const p = SlidesApp.openById(SUNUM_ID);
  const mt = sh => { try { return sh.getText().asString().trim(); } catch (e) { return ''; } };
  const bas = s => (s.getShapes().map(mt).filter(x => /^Hafta \d+ ·/.test(x))[0] || s.getShapes().map(mt).filter(x => x)[0] || '-');
  const ISARET = 'aaFinal';
  const isaretle = (s, once) => s.getPageElements().slice(once).forEach(e => e.setTitle(ISARET));
  const temizle = s => s.getPageElements().filter(e => e.getTitle() === ISARET).forEach(e => e.remove());

  const B = {
    problem: '2 · Problem, Hedef Kullanıcılar ve Kapsam',
    benzer: '2 · Benzer Sistemlerle Karşılaştırma',
    ig: '3 · İşlevsel Gereksinimler',
    iog: '3 · İşlevsel Olmayan Gereksinimler',
    senaryo: '3 · Kullanıcı Senaryoları',
    urun1: '4 · Çalışan Ürün: Kullanıcı Ekranları',
    urun2: '4 · Çalışan Ürün: Roller ve Yönetici Paneli',
    tekno: '4 · Teknolojiler ve Yapay Zeka Araçları',
    uyum: '5 · Analiz ve Ürün Uyumu',
    test: '6 · Testler',
    hafta: '7 · Haftalık İlerleme',
    h14: 'Hafta 14 · İkinci Rol ve Kayıt İşlemleri'
  };
  p.getSlides().filter(s => Object.values(B).indexOf(bas(s)) >= 0).forEach(s => s.remove());

  const kaynak = p.getSlides().filter(s => s.getShapes().some(x => mt(x) === 'Hafta 8 · Arayüz Tasarımı Örnekleri (1/2)'))[0];
  const altMi = t => t.indexOf('Oyunlaştırılmış taslak') === 0;
  try { FONT = kaynak.getShapes().filter(x => altMi(mt(x)))[0].getText().getTextStyle().getFontFamily() || 'Arial'; } catch (e) {}
  const yeni = (baslik, alt, not) => {
    const s = kaynak.duplicate();
    s.getPageElements().forEach(e => {
      let t = ''; try { t = mt(e.asShape()); } catch (x) {}
      if (t === 'Hafta 8 · Arayüz Tasarımı Örnekleri (1/2)') e.asShape().getText().setText(baslik);
      else if (altMi(t)) e.asShape().getText().setText(alt);
      else e.remove();
    });
    s.getNotesPage().getSpeakerNotesShape().getText().setText(not);
    return s;
  };
  const RAW = 'https://raw.githubusercontent.com/sevvalcikot/wellness-asistani/23dc3c6147ab0906c38020878eaeb8511aac9d08/docs/final/';
  const resim = (s, ad, x, y, h) => {
    const im = s.insertImage(RAW + ad + '.png');
    const w = h * 780 / 1688;
    im.setLeft(x).setTop(y).setWidth(w).setHeight(h);
    im.getBorder().setWeight(1); im.getBorder().getLineFill().setSolidFill(CIZGI);
    return w;
  };
  const telefonlar = (s, liste, y, H) => {
    const W = H * 780 / 1688, ara = liste.length > 4 ? 26 : 40, x0 = (960 - (liste.length * W + (liste.length - 1) * ara)) / 2;
    liste.forEach((e, i) => { const x = x0 + i * (W + ara); resim(s, e[0], x, y, H); yazi(s, x - 30, y + H + 6, W + 60, 30, e[1], { boyut: 9.5, kalin: true }); });
  };
  const YESIL = '#DCFCE7', SARI = '#FEF3C7', KIRMIZI = '#FEE2E2';
  const S = [];

  // ===== 1. KAPAK
  const kapak = p.getSlides()[0];
  temizle(kapak);
  kapak.getShapes().filter(x => mt(x).indexOf('Affiliate Entegreli Karar Destek') === 0).forEach(x => x.getText().setText('AI Wellness Asistanı'));
  let n0 = kapak.getPageElements().length;
  yazi(kapak, 60, 200, 840, 24, 'Affiliate entegreli, yapay zeka destekli karar destek sistemi', { boyut: 14 });
  kutu(kapak, 750, 470, 340, 64, 'Canlı adres: wellness-asistani.vercel.app\nYouTube: https://youtu.be/L7goH1aU8co', { dolgu: '#FFFFFF', cizgi: MAVI, boyut: 11, sola: true, ilkKalin: false });
  isaretle(kapak, n0);

  // ===== 2. PROBLEM
  const s1 = yeni(B.problem, 'Çözülen sorun, uygulamayı kimin kullanacağı ve projenin sınırları',
    "Çözdüğüm sorun şu: kitaplardaki terapi egzersizleri sıkıcı geliyor, psikoloji siteleri de pasif kalıyor; insanlar bunları her gün kullanmıyor. Ben bu becerileri günde birkaç dakikalık oyunlara çevirdim. Hedef kullanıcım stresle baş etmek isteyen, telefonunu yoğun kullanan yetişkinler, özellikle öğrenciler. Kapsamda oyunlar, duygu günlüğü, hesap, yönetici paneli, kitap önerileri ve KVKK var. Canlı terapi, ödeme ve akıllı saat bu sürümde yok. Uygulama terapi yerine geçmez; kriz durumunda 112'ye yönlendirir.");
  kutu(s1, 265, 186, 410, 116, 'Problem\nKitaplardaki bilişsel davranışçı terapi (BDT) egzersizleri sıkıcı, psikoloji siteleri pasif. İnsanlar bu becerileri her gün kullanmıyor ve kendilerini takip edemiyor.', { sekil: 'ROUND_RECTANGLE', dolgu: ACIK, cizgi: MAVI, kalinlik: 1.2, boyut: 10.5, sola: true, ilkKalin: true });
  kutu(s1, 265, 318, 410, 116, 'Hedef kullanıcılar\nGünlük stres ve kaygıyla baş etmek isteyen, kısa ve eğlenceli içerik seven, telefonunu yoğun kullanan yetişkinler (özellikle üniversite öğrencileri).', { sekil: 'ROUND_RECTANGLE', dolgu: '#FFFFFF', cizgi: CIZGI, boyut: 10.5, sola: true, ilkKalin: true });
  kutu(s1, 265, 438, 410, 92, 'Çözüm\nBu becerileri günde 3–10 dakikalık mini oyunlara çeviren, ruh hâlini takip ettiren ve konuya uygun kitap öneren bir web uygulaması (PWA).', { sekil: 'ROUND_RECTANGLE', dolgu: YESIL, cizgi: '#16A34A', boyut: 10.5, sola: true, ilkKalin: true });
  tablo(s1, 500, 128, [200, 200], 34, ['Kapsamda', 'Kapsam dışında'], [
    ['4 mini oyun + tanışma bölümü', 'Canlı terapi görüşmesi'],
    ['Duygu günlüğü ve grafik', 'Uygulama içi ödeme'],
    ['Kullanıcı hesabı, 2 rol', 'Akıllı saat bağlantısı'],
    ['Yönetici paneli', 'Teşhis ve tedavi önerisi'],
    ['Kitap önerileri (affiliate)', 'Mağaza uygulaması (App Store)'],
    ['KVKK: rıza, aydınlatma, silme', ''],
    ['Kriz durumunda 112 yönlendirmesi', '']
  ], { boyut: 9.5, basDolgu: [YESIL, KIRMIZI] });
  S.push(s1);

  // ===== 2. BENZER SİSTEMLER
  const s2 = yeni(B.benzer, 'Mindway, Hiwell ve Wysa ile karşılaştırma (Hafta 4–5 incelemesinden)',
    "Üç benzer uygulamayı inceledim: Mindway, Hiwell ve Wysa. Mindway uzun bir testle başlıyor ve kitap özetleri sunuyor; Hiwell asıl olarak online terapi platformu; Wysa ise egzersizleri chatbot üzerinden yaptırıyor ama Türkçe desteği zayıf. Benim uygulamam Türkçe, kısa sorularla başlıyor, becerileri oyunla öğretiyor ve gerektiğinde kitaba ya da 112'ye yönlendiriyor. Son satırda kendi zayıf yönlerimi de dürüstçe yazdım.");
  tablo(s2, 40, 124, [120, 170, 150, 170, 270], 52, ['', 'Mindway', 'Hiwell', 'Wysa', 'AI Wellness Asistanı'], [
    ['Başlangıç', 'Uzun, tanımlayıcı test', '—', 'Kısa sorular, alana göre plan', 'Yol arkadaşı + 2 soruluk kişisel plan'],
    ['İçerik', 'Kitap özetleri, hatırlatıcılar', '—', 'Egzersizler chatbot ile', '4 mini oyun: düşünce tuzakları, nefes, bilgi, minnet'],
    ['Chatbot / YZ', 'Var', 'Yok', 'Var (ana özellik)', 'YZ geri bildirimi (altyapı hazır)'],
    ['Uzman desteği', '—', 'Online terapi (ana hizmet)', 'Psikologlarla program', 'Kitap önerisi; krizde 112'],
    ['Zayıf yön', 'Sade, yapay hissettiriyor', 'Günlük öz destek yok', 'Türkçe desteği zayıf', 'YZ kredisi yok, bildirim yok']
  ], { ilkKolonKalin: true, boyut: 9.5, sonKolonDolgu: ACIK });
  S.push(s2);

  // ===== 3. İŞLEVSEL GEREKSİNİMLER
  const IG = [
    ['İG-01', 'Kullanıcı e-posta ve şifreyle, açık rıza vererek hesap açar'],
    ['İG-02', 'Kullanıcı giriş yapar, çıkış yapar, şifresini değiştirir'],
    ['İG-03', 'Kullanıcı yol arkadaşı seçer (Bulut, Yaprak, Yıldız)'],
    ['İG-04', 'Sistem odak ve günlük süreye göre kişisel plan üretir'],
    ['İG-05', 'Düşünce Avcısı: kartın tuzak mı gerçekçi mi olduğu seçilir'],
    ['İG-06', 'Nefes Balonu: 4-7-8 nefes egzersizi yönlendirilir'],
    ['İG-07', 'Bilgi Kulesi: 5 katlı soru, ipucu ve açıklama'],
    ['İG-08', 'Huzur Tepesi: günün iyi giden 3 şeyi yazılır'],
    ['İG-09', 'XP, seviye, jeton, rozet ve günlük görevler hesaplanır'],
    ['İG-10', 'Duygu günlüğü: kayıt ekle, düzenle, sil, listele; 7 günlük grafik'],
    ['İG-11', 'Düşünce Defteri: kullanıcının düşüncesine tuzak geri bildirimi'],
    ['İG-12', 'Bölüm sonunda kitap önerisi gösterilir, tıklama kaydedilir'],
    ['İG-13', 'Yönetici kitap önerisi ekler, düzenler, siler, listeler'],
    ['İG-14', 'Yönetici özet istatistikleri görür (kullanıcı, kayıt, tıklama)'],
    ['İG-15', 'Kriz ifadesinde yapay zeka durur, 112 ekranı açılır'],
    ['İG-16', 'Kullanıcı hesabını ve tüm verilerini kalıcı olarak siler'],
    ['İG-17', 'Jetonla oda süsleme dükkânı'],
    ['İG-18', 'Yapay zeka (Claude Haiku 5.5) ile kişisel geri bildirim'],
    ['İG-19', 'Takip kodlu affiliate bağlantıyla komisyon'],
    ['İG-20', 'E-postayla şifre sıfırlama ve günlük hatırlatma bildirimi']
  ];
  const s3 = yeni(B.ig, 'Sistemin yapması gerekenler: 20 numaralı gereksinim (durumları 5. bölümde)',
    "Projenin işlevsel gereksinimlerini numaralandırdım. İlk on yedisi kullanıcı hesabı, oyunlar, duygu günlüğü, kitap önerileri, yönetici paneli ve güvenlikle ilgili. Son üçü yapay zeka, affiliate komisyonu ve e-posta bildirimleri; bunlar dış bir adım bekliyor. Hangisinin tamamlandığını Analiz ve Ürün Uyumu bölümünde gösteriyorum.");
  tablo(s3, 50, 122, [56, 370], 33, ['No', 'Gereksinim'], IG.slice(0, 10), { ilkKolonKalin: true, boyut: 9.5 });
  tablo(s3, 486, 122, [56, 370], 33, ['No', 'Gereksinim'], IG.slice(10), { ilkKolonKalin: true, boyut: 9.5 });
  S.push(s3);

  // ===== 3. İŞLEVSEL OLMAYAN
  const s4 = yeni(B.iog, 'Ölçülebilir kalite gereksinimleri ve ölçüm sonucu',
    "İşlevsel olmayan gereksinimleri ölçülebilir yazdım; her birinin yanında nasıl ölçtüğümü ve sonucu var. Örneğin her tabloda satır düzeyinde güvenlik açık, veriler AB'de, 360 piksellik telefon ekranında 13 sayfanın hiçbirinde yatay kaydırma çıkmıyor, yapay zeka 15 saniyede cevap vermezse hazır cevaba dönülüyor.");
  tablo(s4, 40, 122, [64, 300, 400, 116], 40, ['No', 'Gereksinim', 'Ölçüt / nasıl ölçüldü', 'Sonuç'], [
    ['İOG-01', 'Güvenli bağlantı', 'Tüm sayfalar ve istekler HTTPS (Vercel, Supabase)', 'Karşılandı'],
    ['İOG-02', 'Yetkilendirme', '5 veri tablosunun 5\'inde satır düzeyinde güvenlik (RLS) açık', 'Karşılandı'],
    ['İOG-03', 'Mobil uyum', '360 px genişlikte 13 ekranın 13\'ünde yatay kaydırma yok', 'Karşılandı'],
    ['İOG-04', 'Yanıt süresi sınırı', 'Yapay zeka 15 sn içinde cevap vermezse hazır cevap gösterilir', 'Karşılandı'],
    ['İOG-05', 'Veri yeri (KVKK)', 'Veritabanı AB bölgesinde (Frankfurt)', 'Karşılandı'],
    ['İOG-06', 'Otomatik kayıt', 'Değişiklik 1,5 sn sonra hesaba kaydedilir', 'Karşılandı'],
    ['İOG-07', 'Veri sınırı', 'Günlük notu en fazla 300 karakter', 'Karşılandı'],
    ['İOG-08', 'Süreklilik', 'Site 7/24 yayında + yedek adres; veritabanı her gün otomatik uyandırılır', 'Karşılandı']
  ], { ilkKolonKalin: true, boyut: 9.5, sonKolonDolgu: YESIL });
  S.push(s4);

  // ===== 3. SENARYOLAR
  const s5 = yeni(B.senaryo, 'Kullanıcının adım adım kullanımı ve ters giden durumda sistemin davranışı',
    "Üç senaryo yazdım. Birincisi yeni bir kullanıcının ilk günü: yol arkadaşı seçiyor, plan alıyor, oyun oynuyor, ödül ekranında kitap önerisini görüyor ve günlüğe yazıyor. İkincisi hesapla başka cihazda devam etmek: kayıtlar geri geliyor, eski bir kaydı düzenleyip siliyor. Üçüncüsü yöneticinin yeni kitap önerisi eklemesi. Her senaryonun altında ters giden durumda sistemin ne yaptığı var: yanlış cevapta ceza yok, yanlış şifrede hata mesajı, yetkisiz kişi panele giremiyor.");
  const sen = [
    ['Senaryo 1 · Yeni kullanıcının ilk günü', '1. Uygulamayı açar, yol arkadaşını seçer.\n2. Odak ve günlük süre seçer; plan çıkar.\n3. Düşünce Avcısı\'nda 3 kartı cevaplar.\n4. Ödül ekranında XP, jeton ve kitap önerisini görür.\n5. Duygu Günlüğü\'ne ruh hâlini yazar (+10 XP).', 'Ters giden durum: Kartı yanlış cevaplar → ceza yok, +5 XP ve doğru açıklama gösterilir. İnternet yoksa veriler cihazda kalır.'],
    ['Senaryo 2 · Hesapla başka cihazda devam', '1. Hesabım\'dan, açık rıza kutusunu işaretleyip hesap açar.\n2. İlerlemesi hesaba aktarılır.\n3. Başka cihazda giriş yapar; günlükleri gelir.\n4. Eski bir günlük kaydını düzenler, birini siler.\n5. Çıkış yapar; veriler cihazdan silinir, hesapta kalır.', 'Ters giden durum: Yanlış şifre → "E-posta ya da şifre hatalı." Rıza kutusu işaretsiz → hesap açılmaz, uyarı çıkar.'],
    ['Senaryo 3 · Yönetici öneri ekler', '1. Yönetici hesabıyla girer; "Rol: Yönetici" görünür.\n2. Yönetici paneline girer, istatistikleri görür.\n3. "Yeni öneri ekle": bölüm, başlık, mağaza, bağlantı.\n4. Kaydeder; öneri listede ve bölüm sonunda görünür.\n5. Bir öneriyi düzenler, birini onaylayarak siler.', 'Ters giden durum: Kullanıcı rolündeki biri paneli açarsa "yalnızca yöneticiler" mesajı çıkar; veritabanı da yazmaya izin vermez.']
  ];
  const sw = 280, sa = 20, sx0 = (960 - (3 * sw + 2 * sa)) / 2;
  sen.forEach((x, i) => {
    const cx = sx0 + i * (sw + sa) + sw / 2;
    kutu(s5, cx, 232, sw, 210, x[0] + '\n\n' + x[1], { sekil: 'ROUND_RECTANGLE', dolgu: ACIK, cizgi: MAVI, kalinlik: 1.2, boyut: 10, sola: true, ust: true, ilkKalin: true });
    kutu(s5, cx, 395, sw, 96, x[2], { sekil: 'ROUND_RECTANGLE', dolgu: KIRMIZI, cizgi: '#DC2626', boyut: 9.5, sola: true });
  });
  S.push(s5);

  // ===== 4. ÇALIŞAN ÜRÜN
  const s6 = yeni(B.urun1, 'Canlı uygulamadan: harita, oyun, günlük kayıtları ve bölüm sonu',
    "Bunlar canlı uygulamanın ekranları. Birincisi ana ekran Huzur Adası haritası ve günlük görevler. İkincisi Düşünce Avcısı oyunu; kullanıcı cevap verince açıklama çıkıyor. Üçüncüsü Duygu Günlüğü'nün Kayıtlarım bölümü; burada kayıt eklenebiliyor, düzenlenebiliyor, silinebiliyor ve listeleniyor. Dördüncüsü bölüm sonu; XP, jeton, öğrenilen tuzaklar ve kitap önerisi var.");
  telefonlar(s6, [['harita', '1 · Harita ve görevler'], ['dusunce-avcisi', '2 · Düşünce Avcısı'], ['kayitlarim', '3 · Günlük: Kayıtlarım'], ['kitap-onerisi', '4 · Bölüm sonu']], 122, 306);
  S.push(s6);
  const s7 = yeni(B.urun2, 'İki rol farklı ekranlar görüyor: kullanıcı ve yönetici',
    "Uygulamada iki rol var. Kullanıcı rolünde Hesabım ekranında 'Rol: Kullanıcı' yazıyor ve yönetici paneli düğmesi yok; adresi elle açsa bile 'Bu sayfa yalnızca yöneticiler içindir' mesajı çıkıyor ve veritabanı yazmaya izin vermiyor. Yönetici rolünde paneli açan bir düğme var; panelde kullanıcı, günlük ve tıklama sayıları görünüyor, kitap önerileri eklenip düzenlenip silinebiliyor.");
  telefonlar(s7, [['hesap-kullanici', '1 · Kullanıcı rolü'], ['yetki-yok', '2 · Kullanıcı panele giremez'], ['hesap-yonetici', '3 · Yönetici rolü'], ['yonetici-panel', '4 · Yönetici paneli'], ['oneri-formu', '5 · Öneri ekle / düzenle']], 122, 296);
  S.push(s7);
  const s8 = yeni(B.tekno, 'Uygulamada kullanılan teknolojiler ve geliştirmede kullanılan yapay zeka araçları',
    "Ön yüz React ile yazıldı ve PWA; telefonda uygulama gibi yükleniyor. Veriler ve kullanıcı girişi Supabase'de, yani PostgreSQL veritabanında. Site Vercel'de yayında, yedeği GitHub Pages'te. Geliştirme sürecinde yapay zeka aracı olarak Claude'u kullandım: kod yazımı, hata ayıklama, test senaryoları ve sunum taslaklarında yardım aldım. Uygulamanın içindeki yapay zeka özelliği için Claude Haiku 5.5 seçildi; altyapısı hazır, kredi alınınca açılacak.");
  tablo(s8, 50, 124, [130, 190, 240], 32, ['Katman', 'Teknoloji', 'Ne için'], [
    ['Ön yüz', 'React 19 + Vite', 'Ekranlar ve oyunlar'],
    ['Mobil', 'PWA', 'Telefona "Ana ekrana ekle"'],
    ['Veritabanı', 'Supabase (PostgreSQL)', 'Hesap, günlük, öneriler, roller'],
    ['Güvenlik', 'Satır düzeyinde güvenlik', 'Herkes yalnızca kendi verisini görür'],
    ['Sunucu fonksiyonu', 'Vercel Functions', 'Yapay zeka isteği, kriz kontrolü'],
    ['Yayın', 'Vercel + GitHub Pages', 'Canlı adres ve yedek adres'],
    ['Kod deposu', 'GitHub + GitHub Actions', 'Otomatik yayın, günlük bakım görevi'],
    ['Test', 'Playwright', 'Otomatik tarayıcı testleri']
  ], { ilkKolonKalin: true, boyut: 9.5 });
  yazi(s8, 630, 124, 280, 20, 'Yapay zeka araçları', { boyut: 12, kalin: true, sola: true });
  tablo(s8, 630, 148, [110, 170], 66, ['Araç', 'Kullanım'], [
    ['Claude (Anthropic)', 'Geliştirmede: kod yazımı, hata ayıklama, test senaryoları, sunum ve rapor taslakları'],
    ['Claude Haiku 5.5', 'Uygulama içinde: düşünce analizi ve kişisel plan (altyapı hazır, kredi alınınca açılır)'],
    ['Hazır cevaplar', 'Yapay zeka kapalıyken kurallara dayalı yedek']
  ], { ilkKolonKalin: true, boyut: 9.5, basDolgu: [SARI, SARI] });
  S.push(s8);

  // ===== 5. ANALİZ VE ÜRÜN UYUMU
  const DURUM = ['Tamamlandı', 'Tamamlandı', 'Tamamlandı', 'Tamamlandı', 'Tamamlandı', 'Tamamlandı', 'Tamamlandı', 'Tamamlandı', 'Tamamlandı', 'Tamamlandı',
    'Tamamlandı (yedek)', 'Tamamlandı', 'Tamamlandı', 'Tamamlandı', 'Tamamlandı', 'Tamamlandı', 'Tamamlandı', 'Kısmen', 'Kaldı', 'Kaldı'];
  const s9 = yeni(B.uyum, '20 işlevsel gereksinimin 17\'si tamamlandı, 1\'i kısmen, 2\'si kaldı',
    "Bu tabloda her gereksinimin durumu var. Yirmi gereksinimden on yedisi tamamlandı ve canlı uygulamada görülebiliyor; Düşünce Defteri şu an yapay zeka yerine yedek kurallarla çalışıyor. Yapay zeka geri bildirimi kısmen tamam: altyapı hazır, kredi alınınca açılacak. Affiliate komisyonu ile e-postalı şifre sıfırlama ve bildirim kaldı; bunlar ortaklık başvurusu ve e-posta servisi gibi dış adımlar bekliyor. İşlevsel olmayan sekiz gereksinimin sekizi de karşılandı.");
  const satir = (a, b) => IG.slice(a, b).map((r, i) => [r[0], r[1].length > 46 ? r[1].slice(0, 44) + '…' : r[1], DURUM[a + i]]);
  const renk = (a, b) => DURUM.slice(a, b).map(d => d.indexOf('Tamam') === 0 ? YESIL : d === 'Kısmen' ? SARI : KIRMIZI);
  tablo(s9, 40, 120, [52, 270, 110], 31, ['No', 'Gereksinim', 'Durum'], satir(0, 10), { ilkKolonKalin: true, boyut: 8.5, ilkKolonDolgu: renk(0, 10) });
  tablo(s9, 488, 120, [52, 270, 110], 31, ['No', 'Gereksinim', 'Durum'], satir(10, 20), { ilkKolonKalin: true, boyut: 8.5, ilkKolonDolgu: renk(10, 20) });
  yazi(s9, 40, 462, 880, 30, 'Tamamlandı: 17 · Kısmen: 1 · Kaldı: 2  —  İşlevsel olmayan gereksinimler: 8 / 8 karşılandı  ·  Yeşil: tamamlandı, sarı: kısmen, kırmızı: kaldı', { boyut: 9.5, kalin: true, sola: true });
  S.push(s9);

  // ===== 6. TESTLER
  const s10 = yeni(B.test, '14 test senaryosu: ne denendi, ne bekleniyordu, sonuç',
    "Testleri Playwright ile otomatik tarayıcıda, telefon ekran boyutunda yaptım; hesap sistemini ayrıca canlı sitede gerçek hesabımla denedim. On dört testin on dördü de geçti. Rol testlerinde kullanıcı rolündeki birinin yönetici paneline giremediğini ve veritabanının bu kişiyi yönetici saymadığını doğruladım. Kayıt işlemlerinde ekleme, düzenleme, silme ve listelemeyi hem kullanıcının günlüğünde hem yöneticinin önerilerinde denedim.");
  tablo(s10, 40, 120, [34, 330, 410, 86], 24.5, ['#', 'Test', 'Beklenen sonuç', 'Sonuç'], [
    ['1', 'Oyun akışı: yol arkadaşı → plan → oyun → ödül', 'Ödül ekranı XP, jeton, kitap önerisiyle açılır', 'Geçti'],
    ['2', 'Günlüğe kayıt ekleme', 'Kayıt listede görünür, +10 XP', 'Geçti'],
    ['3', 'Geçmiş günlük kaydını düzenleme', 'Ruh hâli güncellenir', 'Geçti'],
    ['4', 'Günlük kaydını silme (onaylı)', 'Listeden ve sunucudan silinir', 'Geçti'],
    ['5', 'Hesap aç → çıkış → tekrar giriş', 'Veriler geri gelir', 'Geçti (canlı)'],
    ['6', 'Rıza kutusu işaretsiz hesap açma', 'Hesap açılmaz, uyarı çıkar', 'Geçti'],
    ['7', 'Kullanıcı rolüyle yönetici panelini açma', '"Yalnızca yöneticiler" mesajı', 'Geçti'],
    ['8', 'Veritabanında normal kullanıcının yetkisi', 'Yönetici sayılmaz (false)', 'Geçti'],
    ['9', 'Yönetici: öneri ekle, düzenle, sil, listele', 'Liste her işlemde güncellenir', 'Geçti'],
    ['10', 'Bölüm sonu önerisi veritabanından', 'Yöneticinin eklediği öneri görünür', 'Geçti'],
    ['11', 'Hesabı ve verileri silme', 'Tüm kayıtlar silinir, başkası etkilenmez', 'Geçti'],
    ['12', 'Kriz ifadesi yazma', 'Yapay zeka çağrılmaz, 112 ekranı açılır', 'Geçti'],
    ['13', 'Yapay zeka anahtarı yokken analiz', '"Hazır cevap" etiketiyle yedek cevap', 'Geçti'],
    ['14', '360 px telefon ekranında 13 sayfa', 'Yatay kaydırma yok', 'Geçti']
  ], { boyut: 8.5, sonKolonDolgu: YESIL });
  S.push(s10);

  // ===== 7. HAFTALIK İLERLEME (bölüm girişi)
  const s11 = yeni(B.hafta, 'Her hafta yapılan çalışma: en yeni hafta en üstte (Hafta 14 → Hafta 1)',
    "Bundan sonraki slaytlar haftalık ilerleme. En yeni hafta en üstte, en eski hafta en altta. Her haftada o hafta ne yaptığımı anlatan bir yazı ve en az bir görsel var.");
  tablo(s11, 60, 124, [80, 330], 32, ['Hafta', 'Çalışma'], [
    ['14', 'İkinci rol, kayıt işlemleri, testler, sonuç'], ['13', 'Yapay zeka katmanı, Düşünce Defteri, öneriler'], ['12', 'Hesap, veritabanı, KVKK, veri akışı'], ['11', 'Uygulamanın geliştirilmesi ve yayını'], ['10', 'Mimari, teknoloji ve model seçimi'], ['9', 'Arayüz tasarımı (2/2)'], ['8', 'Arayüz tasarımı (1/2)']
  ], { ilkKolonKalin: true, boyut: 10 });
  tablo(s11, 490, 124, [80, 330], 32, ['Hafta', 'Çalışma'], [
    ['7', 'Gereksinimlerin önceliklendirilmesi'], ['6', 'Gereksinim analizi'], ['5', 'Rakip karşılaştırması'], ['4', 'Benzer uygulamalar'], ['3', 'Fizibilite değerlendirmesi'], ['2', 'Fizibilite analizi'], ['1', 'Konu belirleme']
  ], { ilkKolonKalin: true, boyut: 10 });
  S.push(s11);

  // ===== HAFTA 14 · yeni slayt
  const s12 = yeni(B.h14, 'Uygulamaya yönetici rolü, öneri yönetimi ve günlük kaydı düzenleme / silme eklendi',
    "Bu hafta uygulamaya ikinci bir rol ekledim: yönetici. Rol veritabanındaki ayrı bir tablodan geliyor ve yetki sunucuda kontrol ediliyor. Yönetici kitap önerilerini ekleyip düzenleyip silebiliyor ve özet istatistikleri görüyor; öneriler artık koddan değil veritabanından geliyor. Kullanıcılar da Duygu Günlüğü'nde tüm kayıtlarını listeleyip eski bir kaydı düzenleyebiliyor ya da silebiliyor. Hepsini otomatik testlerle denedim.");
  kutu(s12, 205, 300, 310, 336, 'Bu hafta yapılanlar\n\n• Yönetici rolü: veritabanında "yoneticiler" tablosu, yetki RLS ile sunucuda\n\n• Yönetici paneli: kitap önerisi ekle, düzenle, sil, listele; kullanıcı, günlük ve tıklama sayıları\n\n• Öneriler artık veritabanından okunuyor\n\n• Duygu Günlüğü: Kayıtlarım listesi, eski kaydı düzenle ve onaylı sil\n\n• 14 testin tamamı geçti', { sekil: 'ROUND_RECTANGLE', dolgu: ACIK, cizgi: MAVI, kalinlik: 1.2, boyut: 10, sola: true, ust: true, ilkKalin: true });
  [['silme-onayi', 'Kayıt silme onayı'], ['oneri-formu', 'Öneri ekleme'], ['yetki-yok', 'Kullanıcı rolü engeli']].forEach((e, i) => {
    const H = 300, W = H * 780 / 1688, x = 390 + i * (W + 26);
    resim(s12, e[0], x, 130, H); yazi(s12, x - 20, 436, W + 40, 20, e[1], { boyut: 9.5, kalin: true });
  });

  // ===== Eski haftalara görsel (yalnızca yazısı olan haftalar)
  const hafta = t => p.getSlides().filter(x => bas(x) === t)[0];
  const h1 = hafta('Hafta 1 · Konu Belirleme');
  if (h1) { temizle(h1); const n = h1.getPageElements().length;
    const a = kutu(h1, 190, 400, 230, 76, 'Problem\nBDT egzersizleri sıkıcı, siteler pasif', { sekil: 'ROUND_RECTANGLE', dolgu: KIRMIZI, cizgi: '#DC2626', boyut: 10, ilkKalin: true });
    const b = kutu(h1, 480, 400, 230, 76, 'Çözüm\nOyunlaştırılmış wellness asistanı', { sekil: 'ROUND_RECTANGLE', dolgu: ACIK, cizgi: MAVI, boyut: 10, ilkKalin: true });
    const c = kutu(h1, 770, 400, 230, 76, 'Gelir modeli\nAffiliate kitap önerileri', { sekil: 'ROUND_RECTANGLE', dolgu: YESIL, cizgi: '#16A34A', boyut: 10, ilkKalin: true });
    ok(h1, a, b, {}); ok(h1, b, c, {});
    yazi(h1, 60, 340, 840, 20, 'Seçilen proje konusu: Proje 02 · AI Wellness Asistanı', { boyut: 11, kalin: true, sola: true });
    isaretle(h1, n); }
  const h2 = hafta('Hafta 2 · Fizibilite Analizi');
  if (h2) { temizle(h2); const n = h2.getPageElements().length;
    tablo(h2, 60, 320, [250, 590], 34, ['Risk', 'Önlem'], [
      ['Sağlık verisi (KVKK)', 'Açık rıza, korunan veri, silme hakkı'],
      ['Yapay zeka maliyeti', 'Küçük ve ucuz model, kredi yokken hazır cevap'],
      ['Kullanıcının uygulamayı bırakması', 'Oyunlaştırma, günlük görevler, seri'],
      ['Tıbbi tavsiye sanılması', '"Terapi yerine geçmez" uyarısı, krizde 112']
    ], { ilkKolonKalin: true, boyut: 10, basDolgu: [KIRMIZI, YESIL] });
    isaretle(h2, n); }
  const h4 = hafta('Hafta 4 · Benzer Uygulamaların İncelenmesi');
  if (h4) { temizle(h4); const n = h4.getPageElements().length;
    [['Mindway', 'Güçlü: kitap özetleri, hatırlatıcılar', 'Zayıf: sade, yapay hissettiriyor'], ['Hiwell', 'Güçlü: online terapi', 'Zayıf: günlük öz destek yok'], ['Wysa', 'Güçlü: chatbot ile egzersiz', 'Zayıf: Türkçe desteği zayıf']].forEach((u, i) => {
      kutu(h4, 190 + i * 290, 400, 260, 100, u[0] + '\n\n' + u[1] + '\n' + u[2], { sekil: 'ROUND_RECTANGLE', dolgu: i === 1 ? GRI : ACIK, cizgi: MAVI, boyut: 10, sola: true, ilkKalin: true });
    });
    isaretle(h4, n); }
  const h6 = hafta('Hafta 6 · Gereksinim Analizi');
  if (h6) { temizle(h6); const n = h6.getPageElements().length;
    const a = kutu(h6, 140, 400, 160, 60, 'Rakip analizi\n(Hafta 4–5)', { sekil: 'ROUND_RECTANGLE', dolgu: GRI, cizgi: CIZGI, boyut: 10, ilkKalin: true });
    const b = kutu(h6, 340, 400, 160, 60, 'Bulgular\nboşluklar, fırsatlar', { sekil: 'ROUND_RECTANGLE', dolgu: '#FFFFFF', cizgi: CIZGI, boyut: 10, ilkKalin: true });
    const c = kutu(h6, 560, 360, 190, 50, 'İşlevsel\ngereksinimler', { sekil: 'ROUND_RECTANGLE', dolgu: ACIK, cizgi: MAVI, boyut: 10, ilkKalin: true });
    const d = kutu(h6, 560, 440, 190, 50, 'İşlevsel olmayan\ngereksinimler', { sekil: 'ROUND_RECTANGLE', dolgu: ACIK, cizgi: MAVI, boyut: 10, ilkKalin: true });
    const e = kutu(h6, 800, 400, 160, 60, 'Önceliklendirme\n(Hafta 7, MoSCoW)', { sekil: 'ROUND_RECTANGLE', dolgu: YESIL, cizgi: '#16A34A', boyut: 10, ilkKalin: true });
    ok(h6, a, b, {}); ok(h6, b, c, {}); ok(h6, b, d, {}); ok(h6, c, e, {}); ok(h6, d, e, {});
    isaretle(h6, n); }

  // ===== Sıra: kapak, bölümler 2–7, sonra Hafta 14 yeni slaytı, sonra diğer haftalar
  S.forEach((s, i) => s.move(1 + i));
  s12.move(1 + S.length);
  Logger.log('SIRA\n' + p.getSlides().map((s, i) => (i + 1) + ': ' + bas(s).slice(0, 60)).join('\n'));
}

