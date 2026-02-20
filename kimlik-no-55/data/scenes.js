/**
 * data/scenes.js
 * ─────────────────────────────────────────────────────────
 * Oyundaki tüm sahne ve diyalog verileri.
 *
 * Her sahne objesi şu alanları içerebilir:
 *   location  : Sahnenin ait olduğu mekan ID'si
 *   messages  : Gösterilecek mesaj dizisi (type, name, portrait, text, important)
 *   choices   : Oyuncuya sunulan seçenekler dizisi
 *
 * Her seçenek (choice) şu alanları içerebilir:
 *   text           : Buton metni
 *   type           : Stil türü → 'investigate' | 'gentle' | 'aggressive'
 *   next           : Bir sonraki sahne ID'si (null ise showAvailableLocations)
 *   navigate       : Direkt başka bir mekana git
 *   unlock         : Bu seçimde açılacak mekan ID'si
 *   unlock2        : İkinci açılacak mekan ID'si
 *   clue           : { gecmis, kimlik, suc, tehlike } — artış miktarları
 *   memory         : { tag, color, text } — hafıza kartı ekle
 *   flag           : Oyun durumuna eklenecek flag string'i
 *   extraMsg       : Seçimden sonra gösterilecek ek mesaj objesi
 *   triggerEnding  : Bitiş ekranını tetikle ('iyi_son' | 'kahraman_son' | 'hafiza_sonu')
 * ─────────────────────────────────────────────────────────
 */

const SCENES = {

  // ═══════════════════════════════════════════════════════
  // HASTANE
  // ═══════════════════════════════════════════════════════

  hastane_uyanis: {
    location: 'hastane',
    messages: [
      { type: 'narrator', text: '— Terk edilmiş bir hastane koridorunda yatıyorsun. Dışarısı hâlâ karanlık. —' },
      { type: 'npc', name: 'SEN', portrait: '🤍', text: 'Nerede... neredeyim?' },
      { type: 'narrator', text: '— Ceplerini kontrol ediyorsun. Cüzdan yok. Telefon yok. Sadece kırışık bir kağıt parçası. —' },
      { type: 'npc', name: 'KAĞIT', portrait: '📄', text: '"KİMLİK NO: 55 — Gerçeği hatırla. Yoksa başkaları hatırlatır."' }
    ],
    choices: [
      {
        text: 'Koridoru keşfet.',
        type: 'investigate',
        next: 'hastane_koridor',
        clue: { gecmis: 5 },
        memory: { tag: 'İLK AN', color: '#8b1a1a', text: 'Hastanede uyandım. Hiçbir şey hatırlamıyorum. Ellerim titriyor.' }
      },
      {
        text: '"55 numaralı kimim ben?"',
        type: 'gentle',
        next: 'hastane_koridor',
        clue: { kimlik: 5 },
        memory: { tag: 'SORU', color: '#d4a853', text: 'Kim olduğumu bilmiyorum. 55 sayısı neden tanıdık geliyor?' }
      },
      {
        text: '[Sakin ol. Düşün.]',
        type: 'investigate',
        next: 'hastane_koridor',
        clue: { tehlike: 5 },
        memory: { tag: 'HİSSİYAT', color: '#1a2b4a', text: 'İçgüdülerim bir şeyler fısıldıyor: kaçmam gerekiyor.' }
      }
    ]
  },

  hastane_koridor: {
    location: 'hastane',
    messages: [
      { type: 'narrator', text: '— Uzun, karanlık bir koridor. Duvarlar sararmış. Bazı odaların kapıları açık. —' },
      { type: 'npc', name: 'KORİDOR', portrait: '🚪', text: 'Bir odadan gürültü geliyor. Kırık cam sesi. Birisi burada.' }
    ],
    choices: [
      {
        text: 'Sese doğru yürü.',
        type: 'investigate',
        next: 'hastane_doktor',
        clue: { gecmis: 10, suc: 5 },
        flag: 'ses_takip'
      },
      {
        text: 'Gizlen ve gözle.',
        type: 'gentle',
        next: 'hastane_doktor',
        clue: { tehlike: 10 },
        flag: 'temkinli',
        memory: { tag: 'KARAR', color: '#1a2b4a', text: 'Ben temkinliyim. Bu içgüdü nereden geliyor?' }
      },
      {
        text: 'Çık ve hava al — Kahveye git.',
        type: 'gentle',
        next: null,
        unlock: 'kahve',
        navigate: 'kahve',
        clue: { kimlik: 5 }
      }
    ]
  },

  hastane_doktor: {
    location: 'hastane',
    messages: [
      { type: 'npc', name: 'YAŞLI ADAM', portrait: '👴', text: 'Sen... sen uyandın mı? Tanrım. Seni ölü sanıyorduk.' },
      { type: 'npc', name: 'SEN', portrait: '🤍', text: 'Kim olduğumu bilmiyorum. Buraya nasıl geldim?' },
      { type: 'npc', name: 'YAŞLI ADAM', portrait: '👴', text: 'Seni 3 gün önce getirdiler. Benden seni "saklamalarını" istediler. Para ödemek şartıyla. Kimliğin yoktu. Sadece... bir numara vardı.' },
      { type: 'npc', name: 'YAŞLI ADAM', portrait: '👴', text: 'Tehlikeli insanlardan bahsediyorum. Seni burada bulmadan önce gitmelisin.', important: true }
    ],
    choices: [
      {
        text: '"Kim getirdi beni?"',
        type: 'investigate',
        next: null,
        clue: { suc: 15, gecmis: 10 },
        flag: 'doktor_sordu',
        unlock: 'liman',
        memory: { tag: 'İPUCU', color: '#8b1a1a', text: 'Biri beni "sakladı". Bu biri kim? Neden saklamak istediler?' },
        extraMsg: { type: 'npc', name: 'YAŞLI ADAM', portrait: '👴', text: 'Limandan geliyorlardı. Deniz kokusu vardı üstlerinde. İkisi vardı. Birinin bileğinde dövme... 55 rakamı.' }
      },
      {
        text: '"Ne kadar sürem var?"',
        type: 'aggressive',
        next: null,
        clue: { tehlike: 20 },
        flag: 'tehlike_bildi',
        extraMsg: { type: 'npc', name: 'YAŞLI ADAM', portrait: '👴', text: 'Her sabah biri geliyor kontrol etmeye. Yaklaşık 2 saatin var. Çabuk ol.' },
        memory: { tag: 'TEHLİKE', color: '#1a2b4a', text: '2 saat. Birisi benim için geliyor. Kaçmalıyım ya da yüzleşmeliyim.' }
      },
      {
        text: 'Teşekkür et ve hemen ayrıl.',
        type: 'gentle',
        next: null,
        unlock: 'kahve',
        navigate: 'kahve',
        clue: { kimlik: 10 },
        memory: { tag: 'KARAR', color: '#d4a853', text: 'Sormamam gereken şeyler var. Hissediyorum.' }
      }
    ]
  },

  // ═══════════════════════════════════════════════════════
  // KAHVE
  // ═══════════════════════════════════════════════════════

  kahve_giris: {
    location: 'kahve',
    messages: [
      { type: 'narrator', text: '— Sokak ıssız. Tek açık yer: sarı ışık saçan küçük bir kahvehane. —' },
      { type: 'npc', name: 'ORTALIK', portrait: '🌆', text: '"GECE KAHVESİ" yazıyor kapıda. Pas tutmuş çan çıngırdıyor.' }
    ],
    choices: [
      {
        text: 'İçeri gir.',
        type: 'investigate',
        next: 'kahve_barmen',
        clue: { gecmis: 5 }
      },
      {
        text: 'Önce camdan içeriyi izle.',
        type: 'gentle',
        next: 'kahve_barmen',
        clue: { tehlike: 5 },
        flag: 'kahve_gizle'
      }
    ]
  },

  kahve_barmen: {
    location: 'kahve',
    messages: [
      { type: 'npc', name: 'BARMEN', portrait: '👩', text: 'Erken geldin. Hep böyle misin, yoksa bu gece başka mı?' },
      { type: 'npc', name: 'SEN', portrait: '🤍', text: 'Tanıyor musun beni?' },
      { type: 'npc', name: 'BARMEN', portrait: '👩', text: '...Yüzün tanıdık. Ama isim vermeyeceğim. Burada herkes kendi geçmişini kendisi taşır.' },
      { type: 'npc', name: 'BARMEN', portrait: '👩', text: 'Köşedeki adam seni bekliyormuş gibi bakıyor. Dikkat et.', important: true }
    ],
    choices: [
      {
        text: '"Önceden geldim mi buraya?"',
        type: 'investigate',
        next: 'kahve_yabanci',
        clue: { kimlik: 15, gecmis: 10 },
        memory: { tag: 'TANINMA', color: '#d4a853', text: 'Barmen yüzümü tanıdı. Burayı biliyorum ama hatırlamıyorum.' }
      },
      {
        text: 'Köşedeki adama git.',
        type: 'aggressive',
        next: 'kahve_yabanci',
        clue: { suc: 10, tehlike: 10 },
        flag: 'dogrudan_adam'
      },
      {
        text: '"Liman hakkında bir şey biliyor musun?"',
        type: 'investigate',
        next: 'kahve_yabanci',
        clue: { suc: 20 },
        unlock: 'liman',
        memory: { tag: 'LİMAN', color: '#8b1a1a', text: 'Liman. Bu kelime içimde bir şey kıpırdatıyor.' },
        extraMsg: { type: 'npc', name: 'BARMEN', portrait: '👩', text: 'Liman... Saat 4\'te büyük bir tekne kalkar. Herkes biliyor. Kimse sormaz.' }
      }
    ]
  },

  kahve_yabanci: {
    location: 'kahve',
    messages: [
      { type: 'npc', name: 'YABANCI', portrait: '🧔', text: '55. Sonunda geldin.' },
      { type: 'npc', name: 'SEN', portrait: '🤍', text: 'Kim olduğumu bilmiyorum. Ama sen biliyorsun, değil mi?' },
      { type: 'npc', name: 'YABANCI', portrait: '🧔', text: 'Çok iyi soru. Senin adın Murat\'tı. Şimdilerde 55 numara.' },
      { type: 'npc', name: 'YABANCI', portrait: '🧔', text: 'Bir yıl önce bir şey gördün. Yanlış şeyi, yanlış zamanda. Onlar hafızanı silmek istedi. Seni silmek istediler.', important: true }
    ],
    choices: [
      {
        text: '"Ne gördüm?"',
        type: 'investigate',
        next: null,
        clue: { gecmis: 25, suc: 20 },
        flag: 'ne_gordum',
        unlock: 'arsiv',
        memory: { tag: 'GERÇEK', color: '#8b1a1a', text: 'Bir şey gördüm. Ne? Arşiv — orada cevap olabilir.' },
        extraMsg: { type: 'npc', name: 'YABANCI', portrait: '🧔', text: 'Limanda bir cinayet. Şehrin en güçlü adamının emriyle. Arşivde deliller var. Bulmadan önce onlar bulursa... biter.' }
      },
      {
        text: '"Bana yardım edecek misin?"',
        type: 'gentle',
        next: null,
        clue: { kimlik: 20 },
        flag: 'yardim_istedi',
        unlock: 'karakol',
        memory: { tag: 'MÜTTEFIK', color: '#1a4a2a', text: 'Bu adam benim için burada. Ama güvenmeli miyim?' },
        extraMsg: { type: 'npc', name: 'YABANCI', portrait: '🧔', text: 'Karakola git. Dedektif Şener\'i bul. Ona "kırmızı dosya" de. O bilir.' }
      },
      {
        text: 'Masadan kalk ve git.',
        type: 'aggressive',
        next: null,
        navigate: 'liman',
        unlock: 'liman',
        clue: { tehlike: 15 },
        memory: { tag: 'TEPKİ', color: '#1a2b4a', text: 'Bu adamın beni bu kadar iyi tanıması korkutucu.' }
      }
    ]
  },

  // ═══════════════════════════════════════════════════════
  // LİMAN
  // ═══════════════════════════════════════════════════════

  liman_giris: {
    location: 'liman',
    messages: [
      { type: 'narrator', text: '— Sabahın erken saatinde liman ıssız. Martı sesleri. Islanmış tahta kokusu. —' },
      { type: 'npc', name: 'İÇGÜDÜ', portrait: '💭', text: 'Burası tanıdık. Çok tanıdık. Buraya önce gelmişsin.' }
    ],
    choices: [
      {
        text: 'Rıhtım boyunca yürü.',
        type: 'investigate',
        next: 'liman_balikci',
        clue: { gecmis: 15 }
      },
      {
        text: 'Depoları ara.',
        type: 'investigate',
        next: 'liman_depo',
        clue: { suc: 15 },
        flag: 'depo_once'
      }
    ]
  },

  liman_balikci: {
    location: 'liman',
    messages: [
      { type: 'npc', name: 'YAŞLI BALIKÇI', portrait: '🎣', text: 'Sen... sen değil misin? Seni görmeyeli bir yıl oldu.' },
      { type: 'npc', name: 'SEN', portrait: '🤍', text: 'Beni tanıyor musun?' },
      { type: 'npc', name: 'YAŞLI BALIKÇI', portrait: '🎣', text: 'Seni mi tanıyor muyum! Oğlum gibisin. Gazeteciydin. Her gece limana gelirdin. Bir şeyleri araştırıyordun.' },
      { type: 'npc', name: 'YAŞLI BALIKÇI', portrait: '🎣', text: 'Sonra bir gece... kayboldu. Seni mahkeme binasının önünde yerde bulmuşlar.', important: true }
    ],
    choices: [
      {
        text: '"Ne araştırıyordum?"',
        type: 'investigate',
        next: 'liman_depo',
        clue: { gecmis: 25, kimlik: 20 },
        unlock: 'arsiv',
        memory: { tag: 'KİMLİK', color: '#d4a853', text: 'Gazeteciyim. Bir şeyleri araştırıyordum. Hangi şeyleri?' },
        extraMsg: { type: 'npc', name: 'YAŞLI BALIKÇI', portrait: '🎣', text: 'Kaçakçılık. İnsanlar. O depoda belgeler bırakmıştın. Hâlâ orada mı bilmiyorum.' }
      },
      {
        text: '"Kim yaptı bunu bana?"',
        type: 'aggressive',
        next: 'liman_depo',
        clue: { suc: 20, tehlike: 15 },
        memory: { tag: 'DÜŞMAN', color: '#8b1a1a', text: 'Biri beni istemiyor. Biri çok güçlü.' },
        extraMsg: { type: 'npc', name: 'YAŞLI BALIKÇI', portrait: '🎣', text: 'Şehrin başsavcısı. Herkes biliyor ama kimse söylemiyor. Ben de sana söylemedim, tamam mı?' }
      },
      {
        text: '"Sağ ol. Sakın söyleme kimseye."',
        type: 'gentle',
        next: 'liman_depo',
        clue: { kimlik: 10 },
        memory: { tag: 'GEÇMİŞ', color: '#1a4a2a', text: 'Gazeteci. Murat. Araştırma. Bunlar benimle ilgili.' }
      }
    ]
  },

  liman_depo: {
    location: 'liman',
    messages: [
      { type: 'narrator', text: '— Kilitli olmayan bir depo. İçerisi karanlık. Rutubetli duvarlar. Eski kasalar. —' },
      { type: 'npc', name: 'KARANLIK', portrait: '📦', text: 'En soldaki kasanın altında... bir şey var. Nasıl bildin?' }
    ],
    choices: [
      {
        text: 'Kasanın altına bak.',
        type: 'investigate',
        next: null,
        clue: { suc: 30, gecmis: 20 },
        unlock: 'arsiv',
        unlock2: 'ev',
        flag: 'depo_buldu',
        memory: { tag: 'KANIT', color: '#8b1a1a', text: 'Belgeler. Kendi el yazım. Bir hafıza defteri. Ve bir anahtar.' },
        extraMsg: { type: 'npc', name: 'BELGELERDEKİ YAZI', portrait: '📋', text: '"Eğer bunu okuyorsam, hafızamı kaybetmişim demektir. Gerçek: Başsavcı Kemal Duman kaçakçılık zincirinin başı. Deliller arşivde 55. raftadır." — Murat', important: true }
      },
      {
        text: 'Çok tehlikeli. Ayrıl.',
        type: 'gentle',
        next: null,
        navigate: 'kahve',
        clue: { tehlike: 10 },
        memory: { tag: 'KORKU', color: '#1a2b4a', text: 'Neden bu kadar korkuyorum? Bu korku tanıdık.' }
      }
    ]
  },

  // ═══════════════════════════════════════════════════════
  // KARAKOL
  // ═══════════════════════════════════════════════════════

  karakol_giris: {
    location: 'karakol',
    messages: [
      { type: 'narrator', text: '— Polis karakolu. Nöbetçi memur önünde gazete okuyor. —' },
      { type: 'npc', name: 'MEMUR', portrait: '👮', text: 'Ne istiyorsunuz?' },
      { type: 'npc', name: 'SEN', portrait: '🤍', text: 'Dedektif Şener\'i arıyorum.' },
      { type: 'npc', name: 'MEMUR', portrait: '👮', text: '...Kim olduğunuzu soracak değilim. Arka ofis.' }
    ],
    choices: [
      {
        text: 'Dedektif Şener\'e git.',
        type: 'investigate',
        next: 'karakol_sorgu',
        clue: { suc: 10 }
      },
      {
        text: 'Vazgeç. Burası güvenli değil.',
        type: 'gentle',
        next: null,
        navigate: 'kahve',
        clue: { tehlike: 10 },
        memory: { tag: 'TEDBİR', color: '#1a2b4a', text: 'Polis her zaman dost değildir. Bu içgüdü doğru mu?' }
      }
    ]
  },

  karakol_sorgu: {
    location: 'karakol',
    messages: [
      { type: 'npc', name: 'DEDEKTİF ŞENER', portrait: '🕵️', text: 'Tanrım. Seni görmeyeli... Sen ölüydün. En azından öyle sanıyorduk.' },
      { type: 'npc', name: 'SEN', portrait: '🤍', text: '"Kırmızı dosya."' },
      { type: 'npc', name: 'DEDEKTİF ŞENER', portrait: '🕵️', text: '...Kapıyı kapatıyorum.', important: true },
      { type: 'npc', name: 'DEDEKTİF ŞENER', portrait: '🕵️', text: 'Başsavcı Duman\'ın adamları her yerde. Senin dosyan "kayıp kişi" olarak kapatıldı. Ben tek başımayım.' }
    ],
    choices: [
      {
        text: '"Delilleri arşivden alabiliriz."',
        type: 'investigate',
        next: null,
        clue: { suc: 25, gecmis: 15 },
        unlock: 'arsiv',
        flag: 'sener_biliyor',
        memory: { tag: 'PLAN', color: '#1a4a2a', text: 'Dedektif Şener benim tarafımda. Arşivdeki deliller her şeyi çözecek.' },
        extraMsg: { type: 'npc', name: 'DEDEKTİF ŞENER', portrait: '🕵️', text: 'Arşiv 55. rafı. Ama dikkat et — Duman\'ın adamı orada görevli. Başka biri gönder ya da gece git.' }
      },
      {
        text: '"Başsavcıyı doğrudan ifşa edelim."',
        type: 'aggressive',
        next: null,
        clue: { tehlike: 25, suc: 15 },
        flag: 'agresif_plan',
        unlock: 'ev',
        memory: { tag: 'CESARET', color: '#8b1a1a', text: 'Kaçmak istemiyorum. Yüzleşmek istiyorum.' },
        extraMsg: { type: 'npc', name: 'DEDEKTİF ŞENER', portrait: '🕵️', text: 'Delil olmadan olmaz. Ama cesaretini takdirle karşılıyorum. Gizemli evi aramayı düşün...' }
      }
    ]
  },

  // ═══════════════════════════════════════════════════════
  // ARŞİV
  // ═══════════════════════════════════════════════════════

  arsiv_giris: {
    location: 'arsiv',
    messages: [
      { type: 'narrator', text: '— Şehir arşivi. Eski kağıt ve toz kokusu. Sonsuz raflar. —' },
      { type: 'npc', name: 'GÖREVLİ', portrait: '📚', text: 'Sabahın bu saatinde arşiv kapalı.' },
      { type: 'npc', name: 'SEN', portrait: '🤍', text: '55. raf. Acil.' }
    ],
    choices: [
      {
        text: 'Kimliğini gizle. Sız içeri.',
        type: 'investigate',
        next: 'arsiv_dosya',
        clue: { gecmis: 10, suc: 10 },
        flag: 'gizli_giris'
      },
      {
        text: 'Görevliyi ikna et.',
        type: 'gentle',
        next: 'arsiv_dosya',
        clue: { kimlik: 15 },
        extraMsg: { type: 'npc', name: 'GÖREVLİ', portrait: '📚', text: '...Beş dakikan var. Başsavcı\'nın adamları bugün burada. Çabuk ol.' }
      }
    ]
  },

  arsiv_dosya: {
    location: 'arsiv',
    messages: [
      { type: 'npc', name: 'DOSYA NO: 55', portrait: '🗂️', text: '55. raf. Orada. Sarı zarflı bir dosya. Üzerinde kendi imzan var.' },
      { type: 'npc', name: 'DOSYANIN İÇİ', portrait: '📋', text: '"Başsavcı Kemal Duman — 47 kişilik insan kaçakçılığı zinciri. Banka kayıtları, fotoğraflar, tanık isimleri. Hazırlayan: Gazeteci Murat Yıldız — Kimlik: 55"', important: true },
      { type: 'narrator', text: '— Bu senin. Bu senin yazdığın. Hafızan geri geliyor. Parça parça. —' }
    ],
    choices: [
      {
        text: 'Dosyayı al ve gazetecilere ulaş.',
        type: 'gentle',
        next: null,
        clue: { suc: 40, kimlik: 30 },
        flag: 'dosya_alindi',
        memory: { tag: 'SON ADIM', color: '#1a4a2a', text: 'Ben Murat Yıldız\'ım. Gazeteciyim. Ve bu dosya gerçeği değiştirecek.' },
        triggerEnding: 'iyi_son'
      },
      {
        text: 'Dosyayı al ve Başsavcıya git — yüzleş.',
        type: 'aggressive',
        next: null,
        clue: { suc: 30, tehlike: 30 },
        flag: 'yuzlesme',
        memory: { tag: 'YÜZLEŞME', color: '#8b1a1a', text: 'Korkularımla değil, onu korkutacağım.' },
        triggerEnding: 'kahraman_son'
      },
      {
        text: '[Dosyayı oku. Ağır ağır. Hepsini hatırla.]',
        type: 'gentle',
        next: null,
        clue: { kimlik: 40, gecmis: 40 },
        flag: 'hatira_geri',
        memory: { tag: 'HAFIZA', color: '#d4a853', text: 'Murat. Yıldız. Annem, babam, o gün, o gece, her şey geri geldi.' },
        triggerEnding: 'hafiza_sonu'
      }
    ]
  },

  // ═══════════════════════════════════════════════════════
  // GİZEMLİ EV
  // ═══════════════════════════════════════════════════════

  ev_giris: {
    location: 'ev',
    messages: [
      { type: 'narrator', text: '— Şehrin kenarında, ıssız bir sokak. Cebindeki anahtar bu kapıya uyuyor. —' },
      { type: 'npc', name: 'KAPININ ÖNÜ', portrait: '🚪', text: 'Anahtar dönüyor. Kapı açılıyor. İçerisi karanlık ama tanıdık.' }
    ],
    choices: [
      {
        text: 'İçeri gir.',
        type: 'investigate',
        next: 'ev_oda',
        clue: { kimlik: 20, gecmis: 15 }
      },
      {
        text: 'Önce etrafı kontrol et.',
        type: 'gentle',
        next: 'ev_oda',
        clue: { tehlike: 15 },
        memory: { tag: 'TEDBİR', color: '#1a2b4a', text: 'Takip ediliyor olabilirim.' }
      }
    ]
  },

  ev_oda: {
    location: 'ev',
    messages: [
      { type: 'npc', name: 'EV', portrait: '🏠', text: 'Fotoğraflar. Notlar. Duvar bir bütün araştırma panosu. Ortada kendi yüzünün fotoğrafı. Üstünde "KAYIP" yazıyor.' },
      { type: 'narrator', text: '— Bu senin evin. Senin çalışma odanız. Burası senin dünyandı. —' },
      { type: 'npc', name: 'FOTO', portrait: '📸', text: 'Bir masanın üstünde: telefonun. Şarjlı. Kilidini biliyorsun — doğum tarihin. Onu bile hatırlıyorsun artık.', important: true }
    ],
    choices: [
      {
        text: 'Telefonu aç ve gazeteni ara.',
        type: 'gentle',
        next: 'ev_bodrum',
        clue: { kimlik: 30, gecmis: 25 },
        memory: { tag: 'İLETİŞİM', color: '#1a4a2a', text: 'Gazetem hâlâ beni arıyor olabilir. Belki de vazgeçmediler.' }
      },
      {
        text: 'Duvar panosunu incele.',
        type: 'investigate',
        next: 'ev_bodrum',
        clue: { suc: 25, gecmis: 20 },
        memory: { tag: 'ARAŞTIRMA', color: '#8b1a1a', text: 'Her şey burada. İpler, fotoğraflar, isimler. Ben çok derine inmişim.' }
      }
    ]
  },

  ev_bodrum: {
    location: 'ev',
    messages: [
      { type: 'npc', name: 'KAPI', portrait: '🔒', text: 'Bodrum kapısı. Arkasından ses geliyor. Nefes sesi.' },
      { type: 'narrator', text: '— Açıyorsun. İçeride bağlı, ağzı bantlı bir adam var. Gözleri korkuyla açılıyor. —' },
      { type: 'npc', name: 'ADAM (bantı çözünce)', portrait: '😰', text: 'Murat... Murat Yıldız mısın? Ben tanığım. Her şeyi gördüm. Seni aylardır arıyorlar. Ben de saklanıyordum burada.', important: true }
    ],
    choices: [
      {
        text: '"Birlikte gidebiliriz. Seni koruyacağım."',
        type: 'gentle',
        next: null,
        clue: { kimlik: 25, suc: 20 },
        flag: 'tanik_kurtarildi',
        memory: { tag: 'SORUMLULUK', color: '#1a4a2a', text: 'Murat Yıldız yalnız değil. Birinin hayatı benim elimde.' },
        triggerEnding: 'iyi_son'
      },
      {
        text: '"Anlat. Hepsini anlat."',
        type: 'investigate',
        next: null,
        clue: { suc: 35, gecmis: 20 },
        flag: 'tanik_konustu',
        memory: { tag: 'SON İPUCU', color: '#8b1a1a', text: 'Tanık her şeyi anlattı. Artık tam resim var.' },
        triggerEnding: 'kahraman_son'
      }
    ]
  }

};
