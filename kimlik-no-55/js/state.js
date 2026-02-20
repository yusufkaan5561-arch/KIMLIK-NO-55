/**
 * js/state.js
 * ─────────────────────────────────────────────────────────
 * Oyunun tüm dinamik durumu (state) bu dosyada yönetilir.
 *
 * Dışa aktarılan nesne: G (global game state)
 * Tüm diğer JS dosyaları G üzerinden okuma/yazma yapar.
 * ─────────────────────────────────────────────────────────
 */

const G = {

  /** Toplanan ipucu skoru (ondalıklı birikimli) */
  clues: 0,

  /** Eklenen hafıza kartı objeleri */
  memories: [],

  /** Oyuncunun yaptığı toplam seçim sayısı */
  choices: 0,

  /** Aktif mekan ID'si */
  currentLocation: null,

  /**
   * Dört ayrı ipucu barı değerleri (0–100 arası yüzde)
   * gecmis : Geçmişe ait bilgiler
   * kimlik : Kim olduğuna dair bilgiler
   * suc    : Suçla ilgili bilgiler
   * tehlike: Tehlike farkındalığı
   */
  clueValues: {
    gecmis: 0,
    kimlik: 0,
    suc: 0,
    tehlike: 0
  },

  /** Daha önce ziyaret edilen mekan ID'leri kümesi */
  visitedLocations: new Set(),

  /**
   * Oyun boyunca set edilen flag'ler.
   * Kullanım: G.flags.has('flag_adi') / G.flags.add('flag_adi')
   *
   * Mevcut flag'ler:
   *   ses_takip        — Hastanede sesi takip etti
   *   temkinli         — Gizlenerek gözlemledi
   *   doktor_sordu     — Doktora "Kim getirdi?" diye sordu
   *   tehlike_bildi    — 2 saatlik süreyi öğrendi
   *   kahve_gizle      — Kahveden önce camdan izledi
   *   dogrudan_adam    — Yabancıya direkt gitti
   *   ne_gordum        — "Ne gördüm?" diye sordu
   *   yardim_istedi    — Yabancıdan yardım istedi
   *   depo_once        — Limana gelince depoyu seçti
   *   depo_buldu       — Depo kasasını buldu
   *   gizli_giris      — Arşive gizlice girdi
   *   sener_biliyor    — Dedektif Şener planı öğrendi
   *   agresif_plan     — Doğrudan ifşa planı yapıldı
   *   dosya_alindi     — Arşiv dosyası alındı
   *   yuzlesme         — Başsavcıya gitme kararı alındı
   *   hatira_geri      — Hafıza okuma seçildi
   *   tanik_kurtarildi — Tanık kurtarıldı
   *   tanik_konustu    — Tanık konuşturuldu
   *   visited_*        — Ziyaret edilen sahne ID'si (visited_ + sceneId)
   */
  flags: new Set(),

  /** Oyun içi saat (0–23) */
  hour: 6,

  /** Oyun içi gün sayacı */
  day: 1,

  /** Genel gerilim seviyesi (henüz görsel çıktısı yok, ileride kullanılabilir) */
  tension: 0,

  /** Tetiklenen bitiş ID'si (null = oyun devam ediyor) */
  ending: null

};
