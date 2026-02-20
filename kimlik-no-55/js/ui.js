/**
 * js/ui.js
 * ─────────────────────────────────────────────────────────
 * Tüm DOM güncelleme ve render fonksiyonları.
 * Oyun mantığı (engine.js) bu fonksiyonları çağırır.
 *
 * Dışa aktarılan fonksiyonlar:
 *   renderLocations()
 *   renderChoices(choices)
 *   addMessage(msg)
 *   addTypingIndicator() → element döner
 *   removeElement(el)
 *   addMemory(mem)
 *   updateClueUI()
 *   updateClock()
 *   showEndingScreen(endingId)
 *   addUnlockNotification(loc)
 * ─────────────────────────────────────────────────────────
 */

/* ─── DOM Referansları ─── */
const DOM = {
  locationName:  () => document.getElementById('locationName'),
  dayCounter:    () => document.getElementById('dayCounter'),
  dialogueArea:  () => document.getElementById('dialogueArea'),
  choicesArea:   () => document.getElementById('choicesArea'),
  locList:       () => document.getElementById('locList'),
  memoriesList:  () => document.getElementById('memoriesList'),
  clueCount:     () => document.getElementById('clueCount'),
  endingScreen:  () => document.getElementById('endingScreen'),
};

/* ─────────────────────────────────────────────
   MEKAN LİSTESİ
   ───────────────────────────────────────────── */

/**
 * Sağ paneldeki mekan listesini LOCATIONS verisinden yeniden oluşturur.
 * Aktif mekan, kilitli mekanlar ve "yeni" badge durumlarını gösterir.
 */
function renderLocations() {
  const list = DOM.locList();
  list.innerHTML = '';

  for (const loc of LOCATIONS) {
    const isActive  = loc.id === G.currentLocation;
    const isLocked  = !loc.unlocked;

    const div = document.createElement('div');
    div.className = [
      'loc-item',
      isActive  ? 'active'  : '',
      isLocked  ? 'locked'  : ''
    ].filter(Boolean).join(' ');
    div.id = 'loc_' + loc.id;

    div.innerHTML = `
      <div class="loc-item-icon">${loc.icon}</div>
      <div class="loc-item-name">${loc.name}</div>
      <div class="loc-item-desc">${loc.desc}</div>
      ${loc.isNew && loc.unlocked ? '<div class="loc-new-badge"></div>' : ''}
    `;

    if (loc.unlocked && !isActive) {
      div.onclick = () => navigateTo(loc.id);
    }

    list.appendChild(div);
  }
}

/* ─────────────────────────────────────────────
   MESAJLAR
   ───────────────────────────────────────────── */

/**
 * Diyalog alanına tek bir mesaj baloncuğu ekler.
 * @param {Object} msg — { type, name, portrait, text, important }
 */
function addMessage(msg) {
  const area = DOM.dialogueArea();

  const div = document.createElement('div');
  div.className = `msg ${msg.type}${msg.important ? ' important' : ''}`;

  const nameHtml     = msg.name    ? `<div class="msg-name">${msg.name}</div>` : '';
  const portraitHtml = (msg.portrait && msg.type === 'npc')
                       ? `<div class="npc-portrait">${msg.portrait}</div>` : '';

  div.innerHTML = `${portraitHtml}${nameHtml}<div class="msg-bubble">${msg.text}</div>`;
  area.appendChild(div);
  area.scrollTop = area.scrollHeight;
  return div;
}

/**
 * "Yazıyor..." animasyonu gösterir.
 * @returns {HTMLElement} — removeElement() ile silinmek üzere
 */
function addTypingIndicator() {
  const area = DOM.dialogueArea();
  const el = document.createElement('div');
  el.className = 'typing-indicator';
  el.innerHTML = `
    <div class="typing-dot"></div>
    <div class="typing-dot"></div>
    <div class="typing-dot"></div>
  `;
  area.appendChild(el);
  area.scrollTop = area.scrollHeight;
  return el;
}

/** DOM'dan bir elementi güvenle kaldırır. */
function removeElement(el) {
  if (el && el.parentNode) el.parentNode.removeChild(el);
}

/* ─────────────────────────────────────────────
   SEÇENEKLER
   ───────────────────────────────────────────── */

/**
 * Choices alanını temizler ve yeni seçenek butonlarını oluşturur.
 * @param {Array} choices — Sahne seçenek dizisi
 */
function renderChoices(choices) {
  const area = DOM.choicesArea();
  area.innerHTML = '<div class="choice-hint">— SEÇENEKLER —</div>';

  for (const choice of choices) {
    const btn = document.createElement('button');
    btn.className = 'choice-btn ' + (choice.type || '');
    btn.textContent = choice.text;
    btn.onclick = () => selectChoice(choice);
    area.appendChild(btn);
  }
}

/**
 * Choices alanını "bekleme" moduna alır (seçim yapıldıktan sonra).
 */
function clearChoices() {
  DOM.choicesArea().innerHTML = '<div class="choice-hint">— — —</div>';
}

/**
 * Mevcut açık mekanları gezinti seçenekleri olarak gösterir.
 */
function renderNavigationChoices() {
  const area = DOM.choicesArea();
  area.innerHTML = '<div class="choice-hint">— NEREYE GİDECEKSİN? —</div>';

  for (const loc of LOCATIONS) {
    if (!loc.unlocked || loc.id === G.currentLocation) continue;

    const btn = document.createElement('button');
    btn.className = 'choice-btn investigate';
    btn.textContent = `${loc.icon} ${loc.name} — ${loc.desc}`;
    btn.onclick = () => navigateTo(loc.id);
    area.appendChild(btn);
  }
}

/* ─────────────────────────────────────────────
   HAFIZA KARTLARI
   ───────────────────────────────────────────── */

/**
 * Sol panele yeni bir hafıza kartı ekler.
 * @param {Object} mem — { tag, color, text }
 */
function addMemory(mem) {
  const list = DOM.memoriesList();

  // Placeholder'ı kaldır (sadece ilk kart eklendiğinde)
  const placeholder = list.querySelector('.memories-placeholder');
  if (placeholder) placeholder.remove();

  G.memories.push(mem);

  const card = document.createElement('div');
  card.className = 'memory-card';
  card.style.setProperty('--memory-color', mem.color);
  card.innerHTML = `
    <div class="memory-tag">${mem.tag}</div>
    <div class="memory-text">${mem.text}</div>
  `;

  list.insertBefore(card, list.firstChild);
}

/* ─────────────────────────────────────────────
   İPUCU BARLARI & SAYAÇ
   ───────────────────────────────────────────── */

/**
 * Sol paneldeki dört ipucu barını ve ipucu sayacını günceller.
 */
function updateClueUI() {
  for (const [key, val] of Object.entries(G.clueValues)) {
    const bar = document.getElementById('bar-' + key);
    const valEl = document.getElementById('val-' + key);

    if (bar) {
      bar.style.width = val + '%';
      // Rengi data-color attribute'undan al
      const color = bar.dataset.color;
      if (color) bar.style.background = color;
    }
    if (valEl) valEl.textContent = Math.round(val) + '%';
  }

  const clueEl = DOM.clueCount();
  if (clueEl) clueEl.textContent = Math.floor(G.clues);
}

/* ─────────────────────────────────────────────
   SAAT & KONUM GÜNCELLEME
   ───────────────────────────────────────────── */

/**
 * Oyun içi saati ilerletir ve header'ı günceller.
 */
function updateClock() {
  G.hour = (G.hour + 1) % 24;
  const timeStr = String(G.hour).padStart(2, '0') + ':00';
  DOM.dayCounter().textContent = `GÜN ${G.day} — SAAT: ${timeStr}`;
}

/**
 * Aktif konum adını header'da günceller.
 * @param {string} locName — Mekan görünen adı
 */
function updateLocationHeader(locName) {
  DOM.locationName().textContent = locName || '?';
}

/* ─────────────────────────────────────────────
   YENİ MEKAN BİLDİRİMİ
   ───────────────────────────────────────────── */

/**
 * Diyalog alanına "Yeni mekan açıldı" bildirimi ekler.
 * @param {Object} loc — Location objesi
 */
function addUnlockNotification(loc) {
  addMessage({
    type: 'narrator',
    text: `— YENİ MEKAN AÇILDI: ${loc.icon} ${loc.name} —`
  });
}

/* ─────────────────────────────────────────────
   BİTİŞ EKRANI
   ───────────────────────────────────────────── */

/**
 * Bitiş ekranını gösterir ve verileri doldurur.
 * @param {string} endingId — ENDINGS nesnesindeki anahtar
 */
function showEndingScreen(endingId) {
  const ending = ENDINGS[endingId];
  if (!ending) return;

  document.getElementById('endingStamp').textContent = ending.stamp;

  const titleEl = document.getElementById('endingTitle');
  titleEl.textContent = ending.title;
  titleEl.style.color = ending.color;

  document.getElementById('endingText').textContent   = ending.text;
  document.getElementById('endClues').textContent     = Math.floor(G.clues);
  document.getElementById('endMems').textContent      = G.memories.length;
  document.getElementById('endChoices').textContent   = G.choices;

  const screen = DOM.endingScreen();
  screen.style.display = 'flex';
}
