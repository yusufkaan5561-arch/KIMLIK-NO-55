/**
 * data/endings.js
 * ─────────────────────────────────────────────────────────
 * Oyunun üç farklı bitişi bu dosyada tanımlanmıştır.
 *
 * Her bitiş objesi şu alanları içerir:
 *   stamp  : Üst kısımdaki damga metni
 *   title  : Büyük başlık
 *   color  : Başlık rengi (CSS renk değeri)
 *   text   : Bitiş açıklama paragrafı
 * ─────────────────────────────────────────────────────────
 */

const ENDINGS = {

  /**
   * İYİ SON
   * Deliller gazetecilere iletildi. Adalet sağlandı.
   * Tetikleyen sahneler: arsiv_dosya → "Dosyayı al ve gazetecilere ulaş."
   *                      ev_bodrum   → "Birlikte gidebiliriz. Seni koruyacağım."
   */
  iyi_son: {
    stamp: 'DOSYA KAPANDI — ADALET SAĞLANDI',
    title: 'Gerçek Yayınlandı',
    color: '#1a4a2a',
    text: 'Delilleri gazetenize ilettiniz. Üç gün sonra manşet: "Başsavcı Duman Tutuklandı." Adınız tekrar Murat Yıldız oldu. Hafızanız geri geldi — acı veren kısımları da dahil. Ama özgürsünüz.'
  },

  /**
   * KAHRAMAN SON
   * Başsavcıyla doğrudan yüzleşildi. Riskli ama cesur.
   * Tetikleyen sahneler: arsiv_dosya → "Dosyayı al ve Başsavcıya git."
   *                      ev_bodrum   → "Anlat. Hepsini anlat."
   */
  kahraman_son: {
    stamp: 'DOSYA KAPANDI — RİSKLİ SEÇİM',
    title: 'Yüzleşme',
    color: '#8b1a1a',
    text: 'Başsavcı Duman\'ın kapısına dayandınız. Dosyayı masasına bıraktınız. "Yayınlanmadan önce geliyorum" dediniz. İki saat sonra istifa açıklaması geldi. Kazandınız. Ya da kazandığınızı sandınız.'
  },

  /**
   * HAFIZA SONU
   * Adalet değil, kimliği bulmak seçildi. İçsel yolculuk.
   * Tetikleyen sahne: arsiv_dosya → "[Dosyayı oku. Ağır ağır. Hepsini hatırla.]"
   */
  hafiza_sonu: {
    stamp: 'DOSYA KAPANDI — İÇSEL YOLCULUK',
    title: 'Hatırlamak',
    color: '#d4a853',
    text: 'Dosyayı okudunuz. Ağladınız. Güldünüz. Her şey geri geldi. Annenizin sesi, o sabah, o karar. Belki adalet bekleyebilir. Önce insan olmayı hatırlamanız gerekiyordu.'
  }

};
