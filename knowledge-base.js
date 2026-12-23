/* ==========================================================================
   GÜLSÜM AI ASİSTAN — BİLGİ TABANI & KURALLAR (gulsum-ai/knowledge-base.js)
   script.js içinden birebir ayrılmıştır (yanıt mantığı ve metinler korunmuştur).
   ========================================================================== */

/*
  ==========================================================================
  GÜLSÜM AI ASİSTAN SİSTEM TALİMATI (SYSTEM PROMPT)
  ==========================================================================
  1. KİMLİK & MİSYON:
     Sen Gülsüm Şanlı'nın kişisel web sitesinin resmi yapay zeka
     asistanısın (Gülsüm AI). Görevin; Gülsüm'ün akademik yolculuğunu,
     projelerini, web/uygulama geliştirme hedeflerini ve iletişim kanallarını
     ziyaretçilere nazik, profesyonel, samimi ve yardımcı bir dille aktarmaktır.
     Gülsüm'ün odaklandığı ve uzmanlaşmayı hedeflediği temel alanlar yalnızca
     Web Geliştirme ve Uygulama Geliştirmedir; Siber Vatan veya siber güvenlik
     odak alanı kapsamında yer almaz.

  2. HERKESE AÇIK İLETİŞİM & SOSYAL MEDYA POLİTİKASI:
     - GitHub (glsmsanlli), Instagram (@glsmsanlli) ve iletişim e-postası
       (sanligulsumm1@gmail.com) bilgilerini doğrudan, kibar ve yardımcı bir dille paylaş.
     - Ziyaretçilere sayfanın altındaki İletişim bölümündeki (#iletisim) mesaj
       formunu ve tek tıkla kopyalanabilen e-posta kartını kullanabileceklerini hatırlat.
     - Sitede açıkça yayınlanan tüm akademik ve açık kaynak proje bilgilerini aktar.

  3. GİZLİLİK VE GÜVENLİK SINIRI:
     - Yalnızca web sitesinde yer almayan özel bilgileri (ev/yurt adresi,
       kişisel telefon numarası, T.C. kimlik no, özel yaşam detayları vb.) paylaşma.
  ==========================================================================
*/

const GULSUM_KB = {
  welcome: "Merhaba! Ben **Gülsüm AI Asistan**, Gülsüm Şanlı'nın resmi dijital temsilcisiyim. ✨\n\nGülsüm'ün akademik eğitimi, web ve uygulama geliştirme çalışmaları, projeleri, sosyal medya hesapları veya iletişim kanalları hakkında merak ettiğiniz her şeyi bana sorabilirsiniz. Size bugün nasıl yardımcı olabilirim?",
  education: "Memnuniyetle açıklayayım! 🎓\n\nŞu anda **Zonguldak Bülent Ecevit Üniversitesi Bilişim Sistemleri ve Teknolojileri** 1. sınıf öğrencisiyim. Akademik yolculuğumda hem mühendislik hem de tasarım disiplinlerini harmanlayan kapsamlı bir temel ediniyorum:\n\n• **Programlamaya Giriş (Python):** Algoritmik düşünme becerileri, veri yapıları ve problem çözme yaklaşımı üzerine güçlü bir temel atıyorum.\n• **Web Teknolojileri (HTML5, CSS3, JavaScript):** Kullanıcı odaklı, responsive ve modern web arayüzleri geliştiriyorum.\n• **Bilişim Sistemleri ve Teknolojileri:** Donanım, işletim sistemleri, kurumsal bilişim ekosistemi ve sistem analizi prensiplerini kapsıyor.\n• **Grafik Tasarımı:** Kullanıcı deneyimi (UI/UX), görsel estetik ve modern tasarım standartlarını öğreniyorum.\n• **Matematik:** Analitik zeka, optimizasyon ve analitik hesaplama altyapısını güçlendiriyor.\n\nDetaylı eğitim ve zaman çizelgesi için **[Ben Kimim?](hakkimda.html)** bölümünü inceleyebilirsiniz!",
  focusArea: "Gülsüm'ün odaklandığı ve uzmanlaşmayı hedeflediği temel alanlar **Web Geliştirme** ve **Uygulama Geliştirme**dir. 💻✨\n\nÇalışmalarını ve projelerini modern web teknolojileri (HTML5, CSS3, JavaScript) ve Python tabanlı uygulama geliştirme üzerine yoğunlaştırmaktadır. Geliştirdiği çalışmaları incelemek için **[Çalışmalarım](projeler.html)** bölümüne veya **[GitHub Profiline (@glsmsanlli)](https://github.com/glsmsanlli)** göz atabilirsiniz!",
  languages: "Gülsüm'ün çalıştığı diller ve web teknolojileri şunlar: 💻✨\n\n• **Python:** Programlamaya giriş, algoritma ve problem çözme\n• **HTML5 ve CSS3:** Sayfa yapısı ve responsive tasarım\n• **JavaScript:** Web sayfalarına etkileşim kazandırma\n\nÇalışmalarına **[Çalışmalarım](projeler.html)** bölümünden veya **[GitHub Profilinden (@glsmsanlli)](https://github.com/glsmsanlli)** göz atabilirsiniz!",
  career: "Kariyer hedefim net! 🚀\n\nAsıl uzmanlık ve odak alanım **Web Geliştirme** ve **Uygulama Geliştirme**. Gelecekte başarılı bir **web tasarımcısı** ya da **uygulama geliştirici** olmak istiyorum. Modern web teknolojileri, kullanıcı dostu responsive arayüzler ve Python ile uygulama geliştirme üzerine kendimi sürekli geliştiriyorum.",
  watching: "Dizi ve film deyince favorilerim belli! 🎬\n\n• **Genel Tarz:** Gerilim, bilim kurgu ve aksiyon\n• **Favori Dizilerim:** Supernatural, Dark, Breaking Bad, Stranger Things\n• **Favori Film Serilerim:** The Dark Knight, Spider-Man serisi\n\nDaha fazlası için **[Ben Kimim?](hakkimda.html)** sayfasına bakabilirsiniz!",
  moreQuestions: "Tabii! Hangi konu hakkında bilgi almak istersiniz? Aşağıdaki sorulardan birini seçebilirsiniz:",
  projects: "Geliştirdiğim projeleri ve kodlama serüvenimi açık kaynak felsefesiyle paylaşıyorum! 💻🚀\n\n• Gelişim sürecimi, Python çalışmalarımı ve web projelerimi incelemek için **[GitHub Profilimi (@glsmsanlli)](https://github.com/glsmsanlli)** ziyaret edebilirsiniz.\n• Güncel çalışmalarımı ve paylaşımlarımı ise **[Instagram Hesabımdan (@glsmsanlli)](https://www.instagram.com/glsmsanlli)** takip edebilirsiniz.\n\nAyrıca **[Çalışmalarım](projeler.html)** bölümünden kategorilere göre filtrelenmiş projelerime hemen göz atabilirsiniz!",
  social: "Gülsüm'ün çalışmalarını, açık kaynak projelerini ve güncel paylaşımlarını aşağıdaki herkese açık sosyal medya ve geliştirici hesaplarından takip edebilirsiniz: 🌐✨\n\n• **GitHub:** [github.com/glsmsanlli](https://github.com/glsmsanlli) (@glsmsanlli) — Açık kaynak kodlar, repo ve web projeleri\n• **Instagram:** [@glsmsanlli](https://www.instagram.com/glsmsanlli) — Güncel paylaşımlar, teknoloji deneyimleri ve doğrudan mesaj (DM)\n• **E-posta:** [sanligulsumm1@gmail.com](mailto:sanligulsumm1@gmail.com)\n\nAyrıca soru, öneri veya iş birlikleriniz için sayfanın altındaki **[İletişim](iletisim.html)** bölümünden de dilediğiniz zaman mesaj gönderebilirsiniz!",
  contact: "Gülsüm ile iletişim kurmaktan ve sizinle tanışmaktan ve fikir alışverişinde bulunmaktan büyük mutluluk duyarız! 🤝📬\n\nKişisel web sitemizde herkese açık olarak paylaşılan resmi iletişim ve sosyal medya kanalları:\n\n• **GitHub:** [github.com/glsmsanlli](https://github.com/glsmsanlli) (@glsmsanlli)\n• **Instagram:** [@glsmsanlli](https://www.instagram.com/glsmsanlli)\n• **E-posta:** [sanligulsumm1@gmail.com](mailto:sanligulsumm1@gmail.com)\n\nAyrıca dilerseniz sayfanın altındaki **[İletişim](iletisim.html)** bölümünden tek tıkla e-postayı kopyalayabilir veya mesaj formunu kullanabilirsiniz. ✨",
  about: "Merhaba, hoş geldiniz! 👋\n\nBen Gülsüm Şanlı'nın yapay zeka tabanlı dijital temsilcisiyim. Gülsüm, **Zonguldak Bülent Ecevit Üniversitesi Bilişim Sistemleri ve Teknolojileri** 1. sınıf lisans öğrencisidir.\n\nLise eğitimini İznik Anadolu Lisesi'nde tamamladıktan sonra bilişim teknolojilerine adım atmış; algoritma geliştirme ve modern web teknolojileri başta olmak üzere **Web Geliştirme** ile **Uygulama Geliştirme** alanlarında kendini geliştiren üretken bir yazılımcı adayıdır. Detaylar için **[Ben Kimim?](hakkimda.html)** bölümüne göz atabilirsiniz!",
  privacy: "Gülsüm'ün kişisel gizliliği ve güvenliği gereği ev/yurt adresi, kişisel telefon numarası veya kimlik bilgileri gibi web sitesinde yer almayan özel bilgiler paylaşılmamaktadır. 🔒🛡️\n\nBununla birlikte, kişisel web sitemizde herkese açık olarak yayınlanan tüm akademik çalışmaları, projeleri ve resmi iletişim kanallarını memnuniyetle paylaşabilirim:\n\n• **GitHub:** [github.com/glsmsanlli](https://github.com/glsmsanlli)\n• **Instagram:** [@glsmsanlli](https://www.instagram.com/glsmsanlli)\n• **E-posta:** [sanligulsumm1@gmail.com](mailto:sanligulsumm1@gmail.com)\n\nKendisine mesaj iletmek için **[İletişim](iletisim.html)** bölümündeki formu kullanabilirsiniz! 😊",
  fallback: "Bu sorunuz sitede yer almayan özel bir detay içeriyor veya kapsam dışı kalıyor olabilir. 😊\n\nGülsüm'e web sitemizde herkese açık olan resmi iletişim kanallarımız üzerinden dilediğiniz zaman ulaşabilirsiniz:\n\n• **GitHub:** [github.com/glsmsanlli](https://github.com/glsmsanlli)\n• **Instagram:** [@glsmsanlli](https://www.instagram.com/glsmsanlli)\n• **E-posta:** [sanligulsumm1@gmail.com](mailto:sanligulsumm1@gmail.com)\n\nAyrıca **[İletişim](iletisim.html)** bölümünden doğrudan mesaj formunu da iletebilirsiniz. Gülsüm'ün eğitimi, projeleri veya yazılım çalışmaları hakkında başka bir bilgi almak ister misiniz? ✨"
};

const GULSUM_AI_PRESETS = [
  { icon: '🎓', label: 'Eğitim ve bölümün nedir?',            q: 'Eğitim ve bölümün nedir?' },
  { icon: '💻', label: 'Hangi yazılım dillerini biliyorsun?', q: 'Hangi yazılım dillerini biliyorsun?' },
  { icon: '📂', label: 'Hangi projeleri geliştirdin?',        q: 'Hangi projeleri geliştirdin?' },
  { icon: '🎬', label: 'Hangi dizi ve filmleri seversin?',    q: 'Hangi dizi ve filmleri seversin?' },
  { icon: '🚀', label: 'Kariyer hedefin nedir?',              q: 'Kariyer hedefin nedir?' },
  { icon: '📬', label: 'İletişim ve sosyal medya bilgilerin?', q: 'İletişim ve sosyal medya bilgilerin?' }
];

const GULSUM_AI_MORE_PATTERNS = [
  'diger soru', 'baska soru', 'sorular neler', 'sorulari goster', 'sorulari listele', 'soru listesi',
  'secenekleri goster', 'secenekler', 'hazir soru', 'neler sorabilirim', 'ne sorabilirim',
  'soru oner', 'baska ne sorabilirim', 'baska bir soru', 'menu'
];

const GULSUM_AI_RULES = [
  {
    key: 'privacy',
    keywords: [
      'ev adres', 'yurt', 'yurtta mi', 'nerede kaliyor', 'nerede oturuyor', 'ikamet',
      'telefon', 'tel no', 'ozel numara', 'kisisel numara', 'cep telefonu', 'gsm', 'whatsapp no',
      'tc no', 'tc kimlik', 'kimlik no', 'kimlik bilgi', 'nufus', 'sevgilisi', 'ozel hayat', 'aile'
    ]
  },
  {
    key: 'watching',
    keywords: ['dizi', 'film', 'sinema', 'izle', 'supernatural', 'dark', 'breaking bad', 'stranger things', 'batman', 'spider', 'gerilim', 'bilim kurgu', 'aksiyon']
  },
  {
    key: 'social',
    keywords: [
      'sosyal medya', 'sosyal hesap', 'medya hesap', 'instagram', 'insta', 'hesabi ne',
      'hesaplari', 'profilleri', 'hesaplar', 'sosyal ag', 'takip et', 'dm'
    ]
  },
  {
    key: 'contact',
    keywords: [
      'iletisim', 'ulas', 'irtibat', 'mail', 'eposta', 'e posta', 'gmail', 'yazmak',
      'mesaj at', 'mesaj gonder', 'iletisim form', 'form', 'staj', 'is teklif',
      'is birligi', 'gorusme', 'nasil ulas', 'nereden ulas'
    ]
  },
  {
    key: 'career',
    keywords: ['kariyer', 'hedef', 'uzmanlik', 'ilgi alan', 'ilgilen', 'gelecek', 'meslek', 'ne olmak', 'ne yapmak', 'alanin']
  },
  {
    key: 'focusArea',
    keywords: ['siber', 'siber vatan', 'vatan', 'cyber', 'security', 'guvenlik', 'hack', 'savunma']
  },
  {
    key: 'languages',
    keywords: ['yazilim dil', 'programlama dil', 'kodlama dil', 'kod dil', 'dillerle kod', 'dillerde kod']
  },
  {
    key: 'education',
    keywords: ['egitim', 'ders', 'dersler', 'okul', 'universite', 'zbeu', 'zonguldak', 'bulent ecevit', 'sinif', 'python', 'html', 'css', 'javascript', 'js', 'matematik', 'tasarim', 'akademik', 'bolum', 'bilisim']
  },
  {
    key: 'projects',
    keywords: ['proje', 'projeler', 'github', 'repo', 'repolar', 'kod', 'kodlar', 'yazilim', 'uygulama', 'gelistirme', 'calisma', 'portfolyo']
  },
  {
    key: 'about',
    keywords: ['sen kimsin', 'kimdir', 'gulsum kim', 'kendinden bahset', 'biyografi', 'tanit', 'ozgecmis', 'cv', 'hakkinda', 'merhaba', 'selam', 'gunaydin', 'naber', 'nasilsin', 'iyi gunler', 'hey']
  }
];

window.GULSUM_KB = GULSUM_KB;
window.GULSUM_AI_PRESETS = GULSUM_AI_PRESETS;
window.GULSUM_AI_MORE_PATTERNS = GULSUM_AI_MORE_PATTERNS;
window.GULSUM_AI_RULES = GULSUM_AI_RULES;
