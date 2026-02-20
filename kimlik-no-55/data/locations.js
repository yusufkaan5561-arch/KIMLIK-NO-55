/**
 * data/locations.js
 * ─────────────────────────────────────────────────────────
 * Oyundaki tüm mekan tanımları.
 * Her mekanın:
 *   - id       : Benzersiz tanımlayıcı (string)
 *   - name     : Gösterim adı
 *   - icon     : Emoji ikonu
 *   - desc     : Kısa açıklama (sağ panelde gösterilir)
 *   - unlocked : Başlangıçta açık mı?
 *   - isNew    : Yeni bildirim badge'i
 *   - scenes   : Bu mekanda oynanacak sahne ID'leri (sıralı)
 * ─────────────────────────────────────────────────────────
 */

const LOCATIONS = [
  {
    id: 'hastane',
    name: 'Terk Edilmiş Hastane',
    icon: '🏥',
    desc: 'Buraya nasıl geldin?',
    unlocked: true,
    isNew: false,
    scenes: ['hastane_uyanis', 'hastane_koridor', 'hastane_doktor']
  },
  {
    id: 'kahve',
    name: 'Gece Kahvesi',
    icon: '☕',
    desc: 'Işık yanan tek yer.',
    unlocked: false,
    isNew: false,
    scenes: ['kahve_giris', 'kahve_barmen', 'kahve_yabanci']
  },
  {
    id: 'liman',
    name: 'Eski Liman',
    icon: '⚓',
    desc: 'Deniz kokusu tanıdık geliyor.',
    unlocked: false,
    isNew: false,
    scenes: ['liman_giris', 'liman_balikci', 'liman_depo']
  },
  {
    id: 'karakol',
    name: 'Polis Karakolu',
    icon: '🚔',
    desc: 'Tehlikeli mi olur?',
    unlocked: false,
    isNew: false,
    scenes: ['karakol_giris', 'karakol_sorgu']
  },
  {
    id: 'arsiv',
    name: 'Şehir Arşivi',
    icon: '📁',
    desc: 'Kayıtlar yalan söylemez.',
    unlocked: false,
    isNew: false,
    scenes: ['arsiv_giris', 'arsiv_dosya']
  },
  {
    id: 'ev',
    name: 'Gizemli Ev',
    icon: '🏚️',
    desc: 'Anahtarın var...',
    unlocked: false,
    isNew: false,
    scenes: ['ev_giris', 'ev_oda', 'ev_bodrum']
  }
];
