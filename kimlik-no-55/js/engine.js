/**
 * js/engine.js
 * ─────────────────────────────────────────────────────────
 * Oyunun çekirdek mantığı.
 * Sahne yükleme, mesaj kuyruğu, seçim işleme ve mekan
 * geçişleri bu dosyada yönetilir.
 *
 * Temel akış:
 *   loadScene(sceneId)
 *     → showMessages(messages, callback)
 *       → addTypingIndicator + setTimeout döngüsü
 *     → renderChoices(choices)  [ui.js]
 *
 *   selectChoice(choice)        [ui.js butonları bu fonksiyonu çağırır]
 *     → applyClues / addMemory / setFlag / unlockLocation
 *     → showMessages([extraMsg]) [varsa]
 *     → handleChoiceAftermath(choice)
 *       → triggerEnding | navigateTo | loadScene | showAvailableLocations
 *
 *   navigateTo(locId)
 *     → loadScene(firstUnvisitedScene)
 * ─────────────────────────────────────────────────────────
 */

/* ─── Mesaj gösterim gecikmeleri (ms) ─── */
const DELAY = {
  NARRATOR_WAIT:  200,   // narrator tipi için bekleme (typing yok)
  NARRATOR_SHOW:  600,   // narrator sonrası sonraki mesaja geçiş
  NPC_TYPING:     700,   // typing indicator gösterim süresi
  NPC_AFTER:      900,   // mesaj gösterildikten sonraki bekleme
};

/* ─────────────────────────────────────────────
   SAHNE YÜKLEME
   ───────────────────────────────────────────── */

/**
 * Verilen ID'ye göre sahneyi SCENES'ten alır ve ekrana basar.
 * @param {string} sceneId
 */
function loadScene(sceneId) {
  const scene = SCENES[sceneId];
  if (!scene) {
    console.warn(`[engine] Sahne bulunamadı: ${sceneId}`);
    return;
  }

  // Aktif mekanı güncelle
  G.currentLocation = scene.location;

  const loc = LOCATIONS.find(l => l.id === scene.location);
  updateLocationHeader(loc ? loc.name : '?');
  updateClock();
  renderLocations();

  // Mesajları sıraya göre göster, ardından seçenekleri sun
  showMessages(scene.messages, () => {
    renderChoices(scene.choices);
  });
}

/* ─────────────────────────────────────────────
   MESAJ KUYRUĞU
   ───────────────────────────────────────────── */

/**
 * Mesaj dizisini birer birer, animasyonlu şekilde gösterir.
 * @param {Array}    messages — Mesaj objeleri dizisi
 * @param {Function} callback — Tüm mesajlar gösterildikten sonra çalışır
 */
function showMessages(messages, callback) {
  let i = 0;

  function showNext() {
    if (i >= messages.length) {
      if (callback) callback();
      return;
    }

    const msg = messages[i++];

    if (msg.type === 'narrator') {
      // Narrator: typing gösterme, doğrudan ekle
      setTimeout(() => {
        addMessage(msg);
        setTimeout(showNext, DELAY.NARRATOR_SHOW);
      }, DELAY.NARRATOR_WAIT);

    } else {
      // NPC / player: önce typing indicator göster
      const typingEl = addTypingIndicator();

      setTimeout(() => {
        removeElement(typingEl);
        addMessage(msg);
        setTimeout(showNext, DELAY.NPC_AFTER);
      }, DELAY.NPC_TYPING);
    }
  }

  showNext();
}

/* ─────────────────────────────────────────────
   SEÇİM İŞLEME
   ───────────────────────────────────────────── */

/**
 * Oyuncu bir seçenek butonuna tıkladığında çalışır.
 * @param {Object} choice — Sahne seçenek objesi
 */
function selectChoice(choice) {
  G.choices++;
  clearChoices();

  // Oyuncunun seçimini diyalog alanına yaz
  addMessage({ type: 'player', name: 'SEN', text: choice.text });

  // İpucu barlarını güncelle
  if (choice.clue) {
    applyClues(choice.clue);
  }

  // Hafıza kartı ekle
  if (choice.memory) {
    addMemory(choice.memory);
  }

  // Flag set et
  if (choice.flag) {
    G.flags.add(choice.flag);
  }

  // Mekan(ları) aç
  if (choice.unlock)  unlockLocation(choice.unlock);
  if (choice.unlock2) unlockLocation(choice.unlock2);

  // Extra mesaj varsa önce onu göster, sonra aftermath
  if (choice.extraMsg) {
    setTimeout(() => {
      showMessages([choice.extraMsg], () => {
        handleChoiceAftermath(choice);
      });
    }, 400);
  } else {
    setTimeout(() => {
      handleChoiceAftermath(choice);
    }, 400);
  }
}

/**
 * Seçim sonrasındaki yönlendirme mantığı.
 * @param {Object} choice
 */
function handleChoiceAftermath(choice) {
  // Bitiş tetikle
  if (choice.triggerEnding) {
    setTimeout(() => showEndingScreen(choice.triggerEnding), 1500);
    return;
  }

  // Başka mekana git
  if (choice.navigate) {
    setTimeout(() => navigateTo(choice.navigate), 800);
    return;
  }

  // Sonraki sahneye geç
  if (choice.next) {
    setTimeout(() => loadScene(choice.next), 800);
    return;
  }

  // next yoksa mevcut açık mekanları listele
  showAvailableLocations();
}

/* ─────────────────────────────────────────────
   MEKAN GEÇİŞİ
   ───────────────────────────────────────────── */

/**
 * Oyuncuyu bir mekana yönlendirir.
 * O mekandaki ilk ziyaret edilmemiş sahneyi yükler.
 * @param {string} locId
 */
function navigateTo(locId) {
  const loc = LOCATIONS.find(l => l.id === locId);
  if (!loc || !loc.unlocked) return;

  loc.isNew = false;
  G.currentLocation = locId;
  G.visitedLocations.add(locId);

  // İlk ziyaret edilmemiş sahneyi bul
  const sceneId = loc.scenes.find(s => !G.flags.has('visited_' + s))
                  || loc.scenes[loc.scenes.length - 1];

  G.flags.add('visited_' + sceneId);

  renderLocations();
  loadScene(sceneId);
}

/**
 * Seçimden sonra mevcut açık mekanları gezinti olarak sunar.
 */
function showAvailableLocations() {
  renderNavigationChoices();
}

/* ─────────────────────────────────────────────
   MEKAN AÇMA
   ───────────────────────────────────────────── */

/**
 * Bir mekanı açar ve bildirim mesajı ekler.
 * @param {string} locId
 */
function unlockLocation(locId) {
  const loc = LOCATIONS.find(l => l.id === locId);
  if (!loc || loc.unlocked) return;

  loc.unlocked = true;
  loc.isNew    = true;

  renderLocations();
  addUnlockNotification(loc);
}

/* ─────────────────────────────────────────────
   İPUCU UYGULAMA
   ───────────────────────────────────────────── */

/**
 * Seçimden gelen ipucu değerlerini G.clueValues'a ekler ve UI'ı günceller.
 * @param {Object} clueObj — { gecmis, kimlik, suc, tehlike } (hepsi opsiyonel)
 */
function applyClues(clueObj) {
  for (const [key, val] of Object.entries(clueObj)) {
    if (G.clueValues[key] !== undefined) {
      G.clueValues[key] = Math.min(100, G.clueValues[key] + val);
      G.clues += val / 10;
    }
  }
  updateClueUI();
}
