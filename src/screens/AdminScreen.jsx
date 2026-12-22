// Yönetici paneli (ikinci rol): kitap önerilerini ekle, düzenle, sil, listele ve özet istatistikleri gör.
// Yetki sunucuda kontrol edilir: yönetici olmayan biri bu ekranı açsa bile veritabanı yazmaya izin vermez.
import { useEffect, useState } from 'react';
import { git } from '../router.js';
import { useOyun } from '../state/GameContext.jsx';
import { onerileriGetir, oneriKaydet, oneriSil, yoneticiIstatistik, yoneticiMi } from '../services/supabase.js';
import { onerileriYenile } from '../services/oneriler.js';

const BOLUMLER = [
  { id: 'dusunce', ad: 'Düşünce Avcısı' },
  { id: 'nefes', ad: 'Nefes Balonu' },
  { id: 'bilgi', ad: 'Bilgi Kulesi' },
  { id: 'huzur', ad: 'Huzur Tepesi' }
];
const bolumAdi = (id) => BOLUMLER.find((b) => b.id === id)?.ad || id;
const BOS = { id: '', bolum: 'dusunce', baslik: '', magaza: 'Hepsiburada', url: '', aktif: true };

// Başlıktan kısa bir kimlik üret (örn. "kitap-iyi-hissetmek")
function kimlikUret(baslik) {
  const tr = { ç: 'c', ğ: 'g', ı: 'i', ö: 'o', ş: 's', ü: 'u' };
  const kok = baslik.toLocaleLowerCase('tr').replace(/[çğıöşü]/g, (h) => tr[h]).replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '').slice(0, 40);
  return `kitap-${kok || 'oneri'}-${Date.now().toString(36).slice(-4)}`;
}

export default function AdminScreen() {
  const { hesap } = useOyun();
  const [rol, setRol] = useState('bekliyor'); // bekliyor | yonetici | degil
  const [oneriler, setOneriler] = useState([]);
  const [ist, setIst] = useState(null);
  const [form, setForm] = useState(null); // null = kapalı; { ...öneri, yeni: bool }
  const [silinecek, setSilinecek] = useState(null);
  const [mesaj, setMesaj] = useState(null);
  const [bekliyor, setBekliyor] = useState(false);

  const yukle = async () => {
    const [o, i] = await Promise.all([onerileriGetir(), yoneticiIstatistik().catch(() => null)]);
    setOneriler(o || []);
    setIst(i);
  };

  useEffect(() => {
    if (!hesap) return setRol('degil');
    yoneticiMi().then((y) => {
      setRol(y ? 'yonetici' : 'degil');
      if (y) yukle().catch(() => setMesaj({ tur: 'hata', metin: 'Veriler yüklenemedi. İnternet bağlantını kontrol et.' }));
    });
  }, [hesap]);

  const kaydet = async (e) => {
    e.preventDefault();
    setBekliyor(true);
    setMesaj(null);
    const { yeni, ...o } = form;
    const satir = { ...o, id: yeni ? kimlikUret(o.baslik) : o.id, baslik: o.baslik.trim(), magaza: o.magaza.trim(), url: o.url.trim() || null };
    try {
      await oneriKaydet(satir);
      await yukle();
      onerileriYenile();
      setForm(null);
      setMesaj({ tur: 'bilgi', metin: yeni ? 'Yeni öneri eklendi.' : 'Öneri güncellendi.' });
    } catch {
      setMesaj({ tur: 'hata', metin: 'Kaydedilemedi. Bağlantı https:// ile başlamalı; başlık en az 3 karakter olmalı.' });
    }
    setBekliyor(false);
  };

  const sil = async (id) => {
    setBekliyor(true);
    try {
      await oneriSil(id);
      await yukle();
      onerileriYenile();
      setMesaj({ tur: 'bilgi', metin: 'Öneri silindi.' });
    } catch {
      setMesaj({ tur: 'hata', metin: 'Silinemedi. Tekrar dene.' });
    }
    setSilinecek(null);
    setBekliyor(false);
  };

  const alan = (ad) => ({ value: form[ad], onChange: (e) => setForm({ ...form, [ad]: e.target.value }) });

  return (
    <main className="ekran" style={{ background: '#E8E4FF' }}>
      <div className="oyun-ustu">
        <button className="kare-dugme" onClick={() => git('/hesap')} aria-label="Hesabım'a dön">‹</button>
        <div className="oyun-ustu-yazi"><div className="baslik-kucuk">Yönetici paneli</div></div>
      </div>

      <div className="icerik-dolgu" style={{ gap: 14 }}>
        {rol === 'bekliyor' && <div className="govde">Yetki kontrol ediliyor…</div>}

        {rol === 'degil' && (
          <section className="beyaz-panel" style={{ marginTop: 0 }}>
            <h1 className="baslik-orta">Bu sayfa yalnızca yöneticiler içindir</h1>
            <p className="govde" style={{ margin: 0 }}>Kullanıcı rolündeki hesaplar yönetici paneline giremez.</p>
            <button className="dugme beyaz" onClick={() => git('/hesap')}>Hesabım'a dön</button>
          </section>
        )}

        {rol === 'yonetici' && (
          <>
            <div className="ust-etiket" style={{ color: '#5B3FD6' }}>ROL: YÖNETİCİ</div>
            {ist && (
              <div className="istatistikler" aria-label="Özet istatistikler">
                <div className="istatistik"><b>{ist.kullanici}</b><span>kullanıcı</span></div>
                <div className="istatistik"><b>{ist.gunluk_kaydi}</b><span>günlük kaydı</span></div>
                <div className="istatistik"><b>{ist.tiklama}</b><span>öneri tıklaması</span></div>
              </div>
            )}

            {mesaj && <div className={'kucuk-bildirim' + (mesaj.tur === 'hata' ? ' hata' : '')} role={mesaj.tur === 'hata' ? 'alert' : 'status'}>{mesaj.metin}</div>}

            {form ? (
              <form className="beyaz-panel" style={{ marginTop: 0, gap: 10 }} onSubmit={kaydet}>
                <h2 className="baslik-orta">{form.yeni ? 'Yeni kitap önerisi' : 'Öneriyi düzenle'}</h2>
                <label className="legend" htmlFor="o-bolum" style={{ fontSize: 15 }}>Bölüm</label>
                <select id="o-bolum" className="metin-alani" {...alan('bolum')}>
                  {BOLUMLER.map((b) => <option key={b.id} value={b.id}>{b.ad}</option>)}
                </select>
                <label className="legend" htmlFor="o-baslik" style={{ fontSize: 15 }}>Başlık</label>
                <input id="o-baslik" className="metin-alani" required minLength={3} maxLength={200} {...alan('baslik')} placeholder='Merak edersen: Yazar, "Kitap adı"' />
                <label className="legend" htmlFor="o-magaza" style={{ fontSize: 15 }}>Mağaza</label>
                <input id="o-magaza" className="metin-alani" required minLength={2} maxLength={60} {...alan('magaza')} />
                <label className="legend" htmlFor="o-url" style={{ fontSize: 15 }}>Bağlantı <span className="soluk" style={{ fontSize: 13 }}>(https://…)</span></label>
                <input id="o-url" className="metin-alani" type="url" pattern="https://.*" {...alan('url')} />
                <label className="onay-kutusu">
                  <input type="checkbox" checked={form.aktif} onChange={(e) => setForm({ ...form, aktif: e.target.checked })} />
                  <span>Uygulamada göster</span>
                </label>
                <button type="submit" className="dugme birincil" disabled={bekliyor}>{bekliyor ? 'Bekle…' : 'Kaydet'}</button>
                <button type="button" className="dugme beyaz" onClick={() => setForm(null)}>Vazgeç</button>
              </form>
            ) : (
              <button className="dugme birincil" onClick={() => { setMesaj(null); setForm({ ...BOS, yeni: true }); }}>+ Yeni öneri ekle</button>
            )}

            <section className="beyaz-panel" style={{ marginTop: 0 }} aria-labelledby="oneri-baslik">
              <h2 id="oneri-baslik" className="baslik-orta">Kitap önerileri <span className="soluk" style={{ fontSize: 14 }}>({oneriler.length})</span></h2>
              <ul className="kayit-listesi">
                {oneriler.map((o) => (
                  <li key={o.id} className="kayit-satiri" style={{ flexDirection: 'column', alignItems: 'stretch' }}>
                    <div className="govde"><b>{bolumAdi(o.bolum)}</b>{!o.aktif && <span className="soluk"> · gizli</span>} · {ist?.oneri_tiklama?.[o.id] || 0} tıklama</div>
                    <div className="govde kayit-ozet">{o.baslik}</div>
                    <div className="govde soluk kayit-ozet">{o.magaza}</div>
                    {silinecek === o.id ? (
                      <div className="silme-onayi" role="group" aria-label="Öneri silme onayı">
                        <div className="govde">Bu öneri silinsin mi?</div>
                        <button className="dugme tehlike" onClick={() => sil(o.id)} disabled={bekliyor}>Evet, sil</button>
                        <button className="dugme beyaz" onClick={() => setSilinecek(null)}>Vazgeç</button>
                      </div>
                    ) : (
                      <div style={{ display: 'flex', gap: 8 }}>
                        <button className="hap beyaz" onClick={() => { setMesaj(null); setForm({ ...o, url: o.url || '', yeni: false }); window.scrollTo({ top: 0, behavior: 'smooth' }); }}>Düzenle</button>
                        <button className="hap beyaz tehlike-yazi" onClick={() => setSilinecek(o.id)}>Sil</button>
                      </div>
                    )}
                  </li>
                ))}
              </ul>
            </section>
          </>
        )}
      </div>
      <div style={{ flexGrow: 1, minHeight: 24 }} />
    </main>
  );
}
