// Hangi adreste hangi ekranın gösterileceği burada belirlenir.
import { useEffect } from 'react';
import { git, useYol } from './router.js';
import { useOyun } from './state/GameContext.jsx';
import AccountScreen from './screens/AccountScreen.jsx';
import BreathGame from './screens/BreathGame.jsx';
import GamesScreen from './screens/GamesScreen.jsx';
import GratitudeGame from './screens/GratitudeGame.jsx';
import JournalScreen from './screens/JournalScreen.jsx';
import MapScreen from './screens/MapScreen.jsx';
import MoodJournalScreen from './screens/MoodJournalScreen.jsx';
import Onboarding from './screens/Onboarding.jsx';
import PlanScreen from './screens/PlanScreen.jsx';
import PrivacyScreen from './screens/PrivacyScreen.jsx';
import AdminScreen from './screens/AdminScreen.jsx';
import QuizGame from './screens/QuizGame.jsx';
import RoomScreen from './screens/RoomScreen.jsx';
import ThoughtGame from './screens/ThoughtGame.jsx';
import WinScreen from './screens/WinScreen.jsx';

const EKRANLAR = {
  '/baslangic': Onboarding,
  '/plan': PlanScreen,
  '/hesap': AccountScreen,
  '/gizlilik': PrivacyScreen,
  '/yonetici': AdminScreen,
  '/defter': JournalScreen,
  '/harita': MapScreen,
  '/oyunlar': GamesScreen,
  '/oda': RoomScreen,
  '/gunluk': MoodJournalScreen,
  '/oyun/dusunce': ThoughtGame,
  '/oyun/nefes': BreathGame,
  '/oyun/bilgi': QuizGame,
  '/oyun/huzur': GratitudeGame,
  '/odul': WinScreen
};

export default function App() {
  const yol = useYol();
  const { durum } = useOyun();

  // Yol arkadaşı seçilmediyse önce başlangıç ekranı; bilinmeyen adresler haritaya gider
  // (Hesap, aydınlatma metni ve yönetici paneli yol arkadaşı seçmeden de açılabilir: başka cihazda açılmış hesaba giriş için)
  const SERBEST = ['/hesap', '/gizlilik', '/yonetici'];
  const hedef = !durum.arkadas && !SERBEST.includes(yol) ? '/baslangic' : EKRANLAR[yol] ? yol : '/harita';
  useEffect(() => {
    if (hedef !== yol) git(hedef);
  }, [hedef, yol]);

  const Ekran = EKRANLAR[hedef];
  return (
    <div className="telefon">
      <Ekran key={hedef} />
    </div>
  );
}
