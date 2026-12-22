// Kitap önerileri: önce kod içindeki liste gösterilir, veritabanından gelince güncellenir.
// Yönetici panelinden eklenen / düzenlenen / silinen öneriler böylece herkese yansır.
import { useEffect, useState } from 'react';
import { ONERILER } from '../data/recommendations.js';
import { onerileriGetir } from './supabase.js';

let liste = null; // veritabanından gelen satırlar
const dinleyiciler = new Set();

export async function onerileriYenile() {
  try {
    liste = await onerileriGetir();
    dinleyiciler.forEach((f) => f(liste));
  } catch {
    /* internet yoksa kod içindeki liste kullanılır */
  }
  return liste;
}

// Bölüm → öneri (bölümün ilk aktif önerisi)
export function bolumOnerisi(satirlar, bolum) {
  if (!satirlar) return ONERILER[bolum] || null;
  const s = satirlar.find((x) => x.bolum === bolum && x.aktif);
  return s ? { id: s.id, baslik: s.baslik, magaza: s.magaza, url: s.url || '' } : null;
}

export function useOneriler() {
  const [satirlar, setSatirlar] = useState(liste);
  useEffect(() => {
    dinleyiciler.add(setSatirlar);
    if (!liste) onerileriYenile();
    return () => dinleyiciler.delete(setSatirlar);
  }, []);
  return satirlar;
}
