# KİMLİK NO: 55

> Bir gizem oyunu. Hafızasını kaybetmiş bir gazeteci olarak kim olduğunu keşfet.

---

## 📁 Proje Yapısı

```
kimlik-no-55/
│
├── index.html              # Ana HTML — tüm ekranlar burada
│
├── css/
│   └── style.css           # Tüm stiller (10 bölüm, açıklamalı)
│
├── data/
│   ├── locations.js        # Mekan tanımları (LOCATIONS sabiti)
│   ├── scenes.js           # Tüm sahne & diyalog verileri (SCENES sabiti)
│   └── endings.js          # Üç farklı oyun sonu (ENDINGS sabiti)
│
└── js/
    ├── state.js            # Global oyun durumu (G objesi)
    ├── ui.js               # DOM render fonksiyonları
    ├── engine.js           # Oyun mantığı & sahne geçişleri
    └── main.js             # Giriş noktası & event bağlantıları
```

---

## 🎮 Nasıl Oynanır

1. `index.html` dosyasını bir tarayıcıda açın (herhangi bir sunucu gerekmez).
2. **UYAN** butonuna tıklayın.
3. Her sahnede sunulan seçeneklerden birini seçin.
4. Sol panelden hafıza parçalarınızı ve ipucu barlarınızı takip edin.
5. Sağ panelden açılan yeni mekanlara geçiş yapın.
6. 3 farklı sondan birine ulaşın.

---

## 🗺️ Mekanlar

| İkon | Mekan | Başlangıç |
|------|-------|-----------|
| 🏥 | Terk Edilmiş Hastane | ✅ Açık |
| ☕ | Gece Kahvesi | 🔒 Kilitli |
| ⚓ | Eski Liman | 🔒 Kilitli |
| 🚔 | Polis Karakolu | 🔒 Kilitli |
| 📁 | Şehir Arşivi | 🔒 Kilitli |
| 🏚️ | Gizemli Ev | 🔒 Kilitli |

---

## 🏁 Sonlar

| Son | Nasıl Ulaşılır |
|-----|----------------|
| **Gerçek Yayınlandı** | Delilleri gazetecilere ilet (Arşiv ya da Gizemli Ev) |
| **Yüzleşme** | Başsavcıya doğrudan git |
| **Hatırlamak** | Dosyayı okuyarak geçmişini hatırla |

---

## 🛠️ Geliştirme Notları

### Yeni Sahne Ekleme

`data/scenes.js` dosyasına yeni bir sahne ekle:

```js
yeni_sahne: {
  location: 'mekan_id',
  messages: [
    { type: 'npc', name: 'KARİK', portrait: '😊', text: 'Merhaba.' }
  ],
  choices: [
    {
      text: 'Cevap ver.',
      type: 'gentle',         // 'gentle' | 'investigate' | 'aggressive'
      next: 'bir_sonraki_sahne',
      clue: { kimlik: 10 },
      memory: { tag: 'ETIKET', color: '#d4a853', text: 'Hafıza metni.' }
    }
  ]
}
```

### Yeni Mekan Ekleme

`data/locations.js` içindeki `LOCATIONS` dizisine ekle ve
`scenes` dizisinde yeni sahne ID'lerini listele.

### Yeni Son Ekleme

`data/endings.js` içindeki `ENDINGS` nesnesine ekle,
bir seçeneğin `triggerEnding` alanına bu ID'yi yaz.

---

## 🎨 Teknik Detaylar

- **Framework yok** — Saf HTML, CSS, JavaScript
- **Bağımlılık yok** — Google Fonts dışında internet bağlantısı gerektirmez
- **Tarayıcı uyumu** — Modern tarayıcılar (Chrome, Firefox, Safari, Edge)
- **Tasarım dili** — Noir / dosya odası estetiği, CRT efekti

---

## 📝 Lisans

MIT — Özgürce kullanabilir, değiştirebilir ve dağıtabilirsiniz.
