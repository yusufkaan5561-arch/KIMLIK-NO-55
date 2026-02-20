/**
 * js/main.js
 * ─────────────────────────────────────────────────────────
 * Oyunun giriş noktası.
 * DOM hazır olduğunda çalışır; buton event'leri bağlar
 * ve oyunu başlatma fonksiyonunu tanımlar.
 *
 * Yükleme sırası (index.html'deki script sırası):
 *   1. data/locations.js  → LOCATIONS sabiti
 *   2. data/scenes.js     → SCENES sabiti
 *   3. data/endings.js    → ENDINGS sabiti
 *   4. js/state.js        → G global state objesi
 *   5. js/ui.js           → DOM render fonksiyonları
 *   6. js/engine.js       → Oyun mantığı fonksiyonları
 *   7. js/main.js         → Bu dosya (giriş noktası)
 * ─────────────────────────────────────────────────────────
 */

document.addEventListener('DOMContentLoaded', () => {

  /* ─── Buton Bağlantıları ─── */

  // Intro "UYAN" butonu
  const startBtn = document.getElementById('startBtn');
  if (startBtn) startBtn.addEventListener('click', startGame);

  // Bitiş "YENİDEN BAŞLA" butonu
  const restartBtn = document.getElementById('restartBtn');
  if (restartBtn) restartBtn.addEventListener('click', () => location.reload());

});

/* ─────────────────────────────────────────────
   OYUNU BAŞLAT
   ───────────────────────────────────────────── */

/**
 * Intro ekranını gizler, oyun ekranını gösterir
 * ve ilk sahneyi yükler.
 */
function startGame() {
  // Ekran geçişi
  const intro = document.getElementById('intro');
  const game  = document.getElementById('game');

  intro.style.display = 'none';
  game.style.display  = 'flex';

  // İlk mekan: hastane (zaten unlocked)
  G.currentLocation = 'hastane';
  G.visitedLocations.add('hastane');
  G.flags.add('visited_hastane_uyanis');

  // Sağ paneli başlat
  renderLocations();

  // İlk sahneyi yükle
  loadScene('hastane_uyanis');
}
