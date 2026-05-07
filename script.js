const bands = ["31", "63", "125", "250", "500", "1k", "2k", "4k", "8k", "16k"];
const mediaCategories = ["Müzik", "Sesli Sohbet", "Araç"];

const library = [
  {
    name: "Call of Duty - Warzone",
    source: "XboxGames",
    category: "Öncelikli",
    profile: "Warzone uzun mesafe rekabet",
    eq: [-5, -4, -3, -2, -1, 1, 3, 5, 3, 1],
    focus: "Uzak ayak sesi, paraşüt, kapı, zipline ve zemin değişimi.",
    tuning: "Alt bas ciddi kesildi; 4kHz güçlü bırakıldı ki ayak yönü ve metal/zemin teması net gelsin.",
    tips: "Bass Boost kapalı, Sound Normalization Low, hit marker ve efekt yüksek, müzik 0-10."
  },
  {
    name: "Call of Duty - Multiplayer",
    source: "XboxGames",
    category: "Öncelikli",
    profile: "CoD hızlı harita rekabet",
    eq: [-4, -3, -2, -2, 0, 2, 4, 5, 2, 0],
    focus: "Yakın adım, reload, slide, kapı açma ve ekipman sesi.",
    tuning: "Warzone'a göre 1k-2k daha canlı; küçük haritada patlama çamurunu azaltır.",
    tips: "Oyun içi Headphones, efekt sesi yüksek, dialogue düşük-orta, mono kapalı."
  },
  {
    name: "Call of Duty - Zombies",
    source: "XboxGames",
    category: "Öncelikli",
    profile: "Zombies çevre ve sürü kontrolü",
    eq: [-2, -1, 0, -1, 0, 2, 3, 4, 2, 1],
    focus: "Arkadan yaklaşan zombi, özel düşman sesi, perk ve kutu ipuçları.",
    tuning: "Bas tamamen öldürülmedi; sürü kalabalığında 2k-4k arası yön hissini taşır.",
    tips: "Bass Boost kapalı veya en düşük; uzun oyunlarda 4kHz yorarsa +3 yap."
  },
  {
    name: "Call of Duty: Black Ops II",
    source: "Steam",
    category: "FPS",
    profile: "BO2 klasik rekabet",
    eq: [-4, -3, -2, -1, 0, 2, 3, 4, 3, 1],
    focus: "Klasik ayak sesi, reload click, scorestreak uyarıları.",
    tuning: "Eski miks daha sert olduğu için 8kHz korunur, 4kHz aşırı yükseltilmez.",
    tips: "Oyun içi müzik düşük; yüksek silah sesi yorarsa master'ı değil 8kHz'i 1 kademe indir."
  },
  {
    name: "Call of Duty: Black Ops II - Zombies",
    source: "Steam",
    category: "FPS",
    profile: "BO2 Zombies rekabet netliği",
    eq: [-1, 0, 0, -1, 1, 2, 3, 3, 2, 1],
    focus: "Spawn yönü, crawler sesi, power-up ve özel efekt ayrımı.",
    tuning: "BO2 Zombies daha ince efektli; 31Hz fazla kesilmedi, 500Hz hafif açıldı.",
    tips: "Patlama yoğun maplerde 63Hz'i -1 yap; kulak yorarsa 2kHz +2'ye çek."
  },
  {
    name: "Counter-Strike 2",
    source: "Steam",
    category: "Öncelikli",
    profile: "CS2 HRTF saf rekabet",
    eq: [-6, -5, -4, -3, -1, 2, 4, 5, 3, 0],
    focus: "Ayak sesi, jump landing, reload, pin çekme, bomb sesi.",
    tuning: "31-250Hz sert temizlendi; CS2'de 2k-4k adım yönünü taşır, 16k parlatılmaz.",
    tips: "CS2 içinde Stereo + HRTF açık; oyun içinde ekstra surround veya loudness açma."
  },
  {
    name: "VALORANT",
    source: "Riot",
    category: "FPS",
    profile: "Valorant yetenek ve adım ayrımı",
    eq: [-5, -4, -3, -2, 0, 3, 4, 4, 2, 0],
    focus: "Yürüyüş, rope, reload, spike, ajan yetenek başlangıç sesleri.",
    tuning: "1k biraz daha açık; yetenek karmaşasında vokal/uyarı sesleri kaybolmaz.",
    tips: "HRTF açık kullan; oyun müziğini düşük tut, voice chat'i oyun efektinden az düşük ayarla."
  },
  {
    name: "PUBG: BATTLEGROUNDS",
    source: "Steam",
    category: "FPS",
    profile: "PUBG geniş alan rekabet",
    eq: [-5, -4, -3, -2, -1, 1, 3, 5, 4, 1],
    focus: "Uzak koşu, bina içi adım, araç yaklaşımı ve yönlü silah sesi.",
    tuning: "4k-8k daha yüksek; açık arazide uzaktan gelen ince hareketleri öne alır.",
    tips: "Patlamalar fazla gelirse 63Hz'i -5 yap; kulak keserse 8kHz'i +3'e indir."
  },
  {
    name: "Fortnite Battle Royale",
    source: "Epic",
    category: "FPS",
    profile: "Fortnite build ve dikey ses",
    eq: [-4, -3, -2, -1, 0, 2, 4, 4, 3, 1],
    focus: "Build/edit, chest, zipline, dikey ayak ve üçüncü parti yaklaşımı.",
    tuning: "Fortnite tiz efektleri yoğun olduğu için 4k güçlü, 8k kontrollü bırakıldı.",
    tips: "3D Headphones açıksa THX'i fazla abartma; görsel ses efekti açıksa EQ yine iş görür."
  },
  {
    name: "Fortnite",
    source: "Epic",
    category: "FPS",
    profile: "Fortnite genel rekabet",
    eq: [-3, -3, -2, -1, 0, 2, 3, 4, 3, 2],
    focus: "Genel modlar, çevre ipuçları, yakın çatışma ve loot sesleri.",
    tuning: "Battle Royale kadar agresif değil; 16kHz hafif açık kalarak parlak ipuçlarını korur.",
    tips: "Yüksek sesli kozmetikler yorarsa 16kHz'i +1 yap."
  },
  {
    name: "Fortnite Save the World",
    source: "Epic",
    category: "Co-op",
    profile: "Save the World savunma netliği",
    eq: [-2, -1, -1, 0, 1, 2, 3, 4, 2, 1],
    focus: "Husk yaklaşımı, tuzak tetiklenmesi, görev uyarısı ve takım sesi.",
    tuning: "Co-op kalabalığında 500Hz-2kHz açık; diyalog ve çevre uyarıları seçilir.",
    tips: "Takım konuşması varsa Discord profilini ayrıca kullan."
  },
  {
    name: "Fortnite Festival",
    source: "Epic",
    category: "Ritim",
    profile: "Festival ritim zamanlama",
    eq: [-2, -1, 0, 0, 1, 2, 3, 3, 2, 0],
    focus: "Ritim vuruşu, nota zamanlaması, vokal ve tiz perküsyon ayrımı.",
    tuning: "Bas ölçülü kaldı; ritmi geciktiren şişkinlik yerine 1k-4k zamanlama netliği önde.",
    tips: "Ses gecikmesi hissedersen Windows efektlerini kapatıp oyun içi kalibrasyonu tekrar yap."
  },
  {
    name: "Ready or Not",
    source: "Steam",
    category: "FPS",
    profile: "Ready or Not oda içi taktik",
    eq: [-5, -4, -3, -2, 0, 2, 4, 5, 2, -1],
    focus: "Kapı arkası hareket, silah sürtünmesi, bağırış ve kısa mesafe yön.",
    tuning: "4kHz çok net; 16kHz kısık çünkü cam/metal tizleri yorucu olabilir.",
    tips: "Dynamic range'i çok açma; gece baskınlarında ani pikler için genel sesi makul tut."
  },
  {
    name: "Aimlabs",
    source: "Steam",
    category: "FPS",
    profile: "Aimlabs hedef odak",
    eq: [-6, -5, -4, -2, 0, 3, 4, 5, 2, -1],
    focus: "Hit feedback, spawn ipucu ve hedef geçişlerinde dikkat dağıtmayan netlik.",
    tuning: "En temiz rekabet eğrisi; alt frekans neredeyse tamamen dışarı alınır.",
    tips: "Antrenmanda aynı ses seviyesini koru; oyuna geçince beynin ipuçlarını daha hızlı eşler."
  },
  {
    name: "Marvel Rivals",
    source: "Steam",
    category: "FPS",
    profile: "Marvel Rivals yetenek karmaşası",
    eq: [-4, -3, -2, -1, 0, 2, 4, 4, 3, 0],
    focus: "Ultimate hazırlığı, dash, uçan karakter, healer ve arkadan flank.",
    tuning: "2k-8k geniş açıldı; efekt kalabalığında kritik yetenek sesleri öne çıkar.",
    tips: "Müzik kapalıya yakın; takım sesi için 1k-2k bölgesini boğacak ekstra bass açma."
  },
  {
    name: "Dead by Daylight",
    source: "Steam",
    category: "Horror",
    profile: "DBD takip ve yön okuma",
    eq: [-2, -1, 0, 0, 1, 2, 4, 4, 2, 0],
    focus: "Katil yaklaşımı, skill check, nefes, çalı/zemin sesi.",
    tuning: "Korku atmosferi korunurken 2k-4k bölgesi takip bilgisini öne alır.",
    tips: "Jumpscare tizleri rahatsız ederse 4kHz'i +3 yap."
  },
  {
    name: "Phasmophobia",
    source: "Steam",
    category: "Horror",
    profile: "Phasmophobia hayalet izi",
    eq: [-1, 0, 0, 0, 1, 2, 3, 4, 3, 1],
    focus: "Fısıltı, ayak, kapı, obje düşmesi ve telsiz paraziti.",
    tuning: "Alt frekans az kesildi; ortam hissi kalır ama 4k-8k paranormal ipuçları netleşir.",
    tips: "Çok gergin gelirse sadece 8kHz'i +2 yap; 31/63Hz ile oynamadan atmosferi koru."
  },
  {
    name: "Escape the Backrooms",
    source: "Steam",
    category: "Horror",
    profile: "Backrooms takip kaçış",
    eq: [-2, -1, 0, 0, 1, 2, 4, 3, 2, 0],
    focus: "Koridor yönü, uzaktan yaklaşan varlık, takım konumu ve yankı.",
    tuning: "Yankılı ortamda 4k çok açılırsa sahte yön hissi olur; bu yüzden 2k daha destekli.",
    tips: "Discord açıksa oyun sesini bir tık öne al; konuşma yankıyı maskeleyebilir."
  },
  {
    name: "Lethal Company",
    source: "Steam",
    category: "Horror",
    profile: "Lethal Company loot ve tehdit",
    eq: [-3, -2, -1, 0, 1, 3, 4, 4, 2, -1],
    focus: "Canavar yaklaşımı, telsiz, metal zemin, turret ve kapı sesleri.",
    tuning: "1k-4k güçlü; takım konuşması ve tehdit sesi aynı anda seçilir.",
    tips: "Telsiz çok keskinse 4kHz +3, 8kHz +1 yap."
  },
  {
    name: "R.E.P.O.",
    source: "Steam",
    category: "Horror",
    profile: "R.E.P.O. obje ve tehdit ayrımı",
    eq: [-3, -2, -1, 0, 1, 2, 4, 4, 3, 0],
    focus: "Obje çarpması, yaklaşan düşman, takım konumu ve dar alan yankısı.",
    tuning: "8kHz Lethal'a göre daha açık; obje sesleri tehditten daha kolay ayrılır.",
    tips: "Ekip sesi baskınsa Discord çıkışını biraz düşür, oyun 2k-4k ipuçlarını kaybetmesin."
  },
  {
    name: "Grand Theft Auto V Enhanced",
    source: "Steam",
    category: "Aksiyon",
    profile: "GTA Online çatışma ve trafik",
    eq: [-3, -2, -1, -1, 0, 2, 3, 4, 2, 1],
    focus: "Rakip araç yönü, silah sesi mesafesi, helikopter ve çevre uyarısı.",
    tuning: "Araç bası kontrol edildi; PvP'de silah yönü ve lastik/zemin sesi önde.",
    tips: "Radyo/müzik kapalı; online çatışmada dialogue ve SFX dengesi daha önemli."
  },
  {
    name: "Black Myth: Wukong",
    source: "Epic",
    category: "Aksiyon",
    profile: "Wukong saldırı zamanlama",
    eq: [-2, -1, -1, 0, 1, 2, 3, 4, 2, 0],
    focus: "Boss telegraph, parry/dodge zamanlaması, çevre ve büyü başlangıcı.",
    tuning: "Bas hafif bırakıldı ama 4k saldırı başlangıçlarını daha net yakalatır.",
    tips: "Sinema tadı istersen 31/63Hz'i +1 artır; boss denemelerinde bu rekabet profili daha iyi."
  },
  {
    name: "Forza Horizon 5",
    source: "XboxGames",
    category: "Yarış",
    profile: "Forza yarış çizgisi ve lastik",
    eq: [-2, -1, 0, 1, 1, 2, 3, 3, 2, 1],
    focus: "Lastik tutuşu, rakip araç yakınlığı, yol yüzeyi ve motor devri.",
    tuning: "Bas kontrol altında; lastik ve yol ipuçları için 1k-4k bölgesi öne alındı.",
    tips: "Motor sesi keyif için fazlaysa 31/63Hz'i +1 yapabilirsin; rekabet için böyle kalsın."
  },
  {
    name: "Rocket League",
    source: "Epic",
    category: "Yarış",
    profile: "Rocket League boost ve temas",
    eq: [-4, -3, -2, -1, 1, 3, 4, 4, 2, 0],
    focus: "Boost toplama, demo yaklaşımı, top teması, rakip zıplaması.",
    tuning: "Alt frekans kısık; top/boost detayları için 1k-4k hızlı ve keskin.",
    tips: "Müzik kapalı, crowd sesi düşük; top sesi ve gameplay efektleri yüksek olmalı."
  },
  {
    name: "League of Legends",
    source: "Riot",
    category: "MOBA",
    profile: "LoL ping ve skillshot netliği",
    eq: [-3, -2, -1, 0, 2, 3, 3, 2, 1, 0],
    focus: "Ping, skillshot, ultimate uyarısı, minion/objektif ve takım savaşı.",
    tuning: "500Hz-2kHz açık; görsel karmaşada uyarı ve yetenek başlangıcı kaçmaz.",
    tips: "Müzik düşük, ping ve SFX yüksek; voice chat varsa Discord'u ayrıca netleştir."
  },
  {
    name: "Goose Goose Duck",
    source: "Steam",
    category: "Co-op",
    profile: "Goose Goose Duck konuşma rekabeti",
    eq: [-4, -3, -2, 0, 2, 4, 4, 3, 1, 0],
    focus: "Konuşma netliği, yakın çevre sesi, görev ve sabotaj uyarıları.",
    tuning: "Sesli sosyal oyunda vokal anlaşılabilirliği en önde; bas çamuru kesildi.",
    tips: "Discord/oyun içi ses aynı anda açıksa birini ana kaynak yap."
  },
  {
    name: "PEAK",
    source: "Steam",
    category: "Co-op",
    profile: "PEAK tırmanış ve takım konumu",
    eq: [-3, -2, -1, 0, 1, 3, 4, 4, 2, 0],
    focus: "Takım çağrısı, zemin kayması, çevre tehlikesi ve mesafe hissi.",
    tuning: "1k-2k takım iletişimi için güçlü; 4k çevre ipuçlarını açar.",
    tips: "Takım sesi boğuluyorsa oyun müziğini kapat, voice chat'i sabit seviyede tut."
  },
  {
    name: "RV There Yet?",
    source: "Steam",
    category: "Co-op",
    profile: "RV There Yet yol ve co-op",
    eq: [-2, -1, -1, 0, 1, 2, 3, 3, 2, 1],
    focus: "Araç tepkisi, çevre uyarısı, takım sesi ve ani olaylar.",
    tuning: "Yol/motor bası dengede tutuldu; co-op karar sesleri orta frekansta net.",
    tips: "Uzun oturumda yorarsa 4kHz'i +2 yap."
  },
  {
    name: "Minecraft Launcher",
    source: "XboxGames",
    category: "Casual",
    profile: "Minecraft survival farkındalık",
    eq: [-3, -2, -1, 0, 1, 3, 4, 3, 2, 0],
    focus: "Mob yaklaşımı, mağara, ok sesi, lav/su ve blok kırılma yönü.",
    tuning: "Bas çamuru azaltıldı; mağarada yön bilgisi için 1k-4k daha açık, 4kHz mob yönünü belirginleştirir.",
    tips: "Java/Bedrock fark etmez; müzik düşük, hostile creature sesi yüksek."
  },
  {
    name: "Brotato",
    source: "Steam",
    category: "Casual",
    profile: "Brotato dalga okuma",
    eq: [-2, -1, 0, 0, 1, 2, 3, 3, 2, 1],
    focus: "Düşman dalgası, hasar uyarısı, pickup ve silah tetik ritmi.",
    tuning: "Hızlı tekrar eden efektlerde bas azaltıldı; hasar uyarısı daha görünür olur.",
    tips: "Yoğun dalgada efekt çok keskinleşirse 8kHz'i +1 yap."
  },
  {
    name: "Hello Kitty Island Adventure",
    source: "Steam",
    category: "Casual",
    profile: "Hello Kitty keşif ipuçları",
    eq: [-1, -1, 0, 0, 1, 2, 2, 3, 2, 1],
    focus: "Toplama, çevre ipucu, görev sesi ve karakter konuşması.",
    tuning: "Keşif odaklı oyunda bile ipuçları önde; 4k hafif açık, bas baskısı yok.",
    tips: "Uzun oynanışta en konforlu rekabet-clarity profili budur."
  },
  {
    name: "FreshWomen - Season 2",
    source: "Steam",
    category: "Casual",
    profile: "FreshWomen dialog netliği",
    eq: [-2, -1, 0, 1, 2, 3, 3, 2, 1, 0],
    focus: "Diyalog, arayüz seçimi, ortam sesi ve vokal netliği.",
    tuning: "Oyun rekabetçi değil; yine de karar ve konuşma netliği için 500Hz-2kHz açık.",
    tips: "Müzik yüksekse konuşmayı bastırmaması için oyun içi music ayarını düşür."
  },
  {
    name: "Summer Clover",
    source: "Steam",
    category: "Casual",
    profile: "Summer Clover dialog ve UI",
    eq: [-1, -1, 0, 1, 2, 3, 2, 2, 1, 0],
    focus: "Diyalog, kısa efekt, seçim sesi ve vokal anlaşılabilirliği.",
    tuning: "FreshWomen'dan daha yumuşak; 2k-4k aşırı parlamaz.",
    tips: "Kulaklıkta keskinlik hissedersen 1kHz +2 yapıp 2kHz'i +2'ye indir."
  },
  {
    name: "Spotify",
    source: "Windows",
    category: "Müzik",
    profile: "Spotify temiz müzik",
    eq: [2, 1, 0, -1, 0, 1, 2, 2, 1, 1],
    focus: "Günlük müzik, vokal, kick ve sahne genişliği.",
    tuning: "Oyun profili değil; keyifli ama boğmayan hafif V eğrisi.",
    tips: "Spotify normalize açıksa Synapse Bass Boost açma."
  },
  {
    name: "Opera GX",
    source: "Windows",
    category: "Müzik",
    profile: "Opera GX medya ve tarayıcı",
    eq: [1, 1, 0, -1, 0, 1, 2, 2, 2, 1],
    focus: "Video, tarayıcı sesi, GX mod müzikleri ve yayın izleme.",
    tuning: "Spotify'dan biraz daha parlak; konuşma ve efektler web içinde daha anlaşılır.",
    tips: "Tarayıcıda video izlerken ses patlıyorsa 8kHz'i +1 yap."
  },
  {
    name: "YouTube Music",
    source: "Web",
    category: "Müzik",
    profile: "YouTube Music canlı streaming",
    eq: [2, 1, 0, -1, 1, 2, 3, 2, 2, 0],
    focus: "Streaming müzik, vokal netliği, kick kontrolü ve parlak ama yormayan sahne.",
    tuning: "Spotify'a göre 500Hz-2kHz daha açık; YouTube sıkıştırmasını parlatmadan vokali öne getirir.",
    tips: "YouTube Music ses normalleştirme hissi verirse Synapse Bass Boost kapalı kalsın; 4kHz keskin gelirse +1 yap."
  },
  {
    name: "Media Player",
    source: "Windows",
    category: "Müzik",
    profile: "Windows Media Player doğal",
    eq: [1, 0, 0, -1, 0, 1, 2, 2, 1, 0],
    focus: "Yerel dosya, film, vokal ve genel medya.",
    tuning: "Daha düz ve güvenli; bozuk kayıtları fazla parlatmaz.",
    tips: "Film izlerken diyalog kaybolursa 1kHz'i +2 yap."
  },
  {
    name: "Discord",
    source: "Windows",
    category: "Sesli Sohbet",
    profile: "Discord konuşma keskinliği",
    eq: [-4, -3, -2, 0, 2, 4, 5, 3, 1, 0],
    focus: "Takım sesi, düşük mikrofonlu arkadaşlar ve hızlı callout.",
    tuning: "Vokal bandı önde; alt frekans kesildiği için konuşma çamurlaşmaz.",
    tips: "Noise suppression açık, automatic gain çok dalgalanıyorsa kapalı deneyebilirsin."
  },
  {
    name: "OBS Studio",
    source: "Steam",
    category: "Araç",
    profile: "OBS kontrol dinleme",
    eq: [0, 0, 0, 0, 0, 1, 1, 1, 0, 0],
    focus: "Kayıt kontrolü, ses takibi ve doğal monitörleme.",
    tuning: "Aşırı renklendirme yok; yayına karar verirken kulaklık EQ'su yanıltmasın.",
    tips: "Yayın mix'i yaparken Synapse profilini değil OBS metrelerini referans al."
  },
  {
    name: "Wallpaper Engine",
    source: "Steam",
    category: "Araç",
    profile: "Wallpaper Engine düşük dikkat",
    eq: [1, 0, 0, 0, 0, 1, 1, 2, 1, 0],
    focus: "Duvar kağıdı video/ses efektleri ve düşük dikkat isteyen netlik.",
    tuning: "Sesi var ama önde değil; 4k hafif açık kalır.",
    tips: "Oyun oynarken Wallpaper Engine sesi kapalı tutmak daha temiz olur."
  },
  {
    name: "OCCT",
    source: "Steam",
    category: "Araç",
    profile: "OCCT sistem uyarısı",
    eq: [0, 0, -1, 0, 1, 2, 2, 1, 0, 0],
    focus: "Uyarı sesi, arayüz geri bildirimi ve sistem takip.",
    tuning: "Vokal/uyarı alanı açık; bas gereksiz olduğu için sakin tutuldu.",
    tips: "Test sırasında oyun profiline gerek yok; doğal uyarı sesi yeterli."
  },
  {
    name: "Driver Booster for Steam",
    source: "Steam",
    category: "Araç",
    profile: "Driver Booster arayüz netliği",
    eq: [0, -1, -1, 0, 1, 1, 2, 1, 0, 0],
    focus: "Bildirim, arayüz sesi ve konuşma benzeri uyarılar.",
    tuning: "Düz ve temiz; oyun odaklı keskinlik burada gerekli değil.",
    tips: "Sürücü işleri için ses profili kritik değil; bu profil sadece rahatsız etmeyen kullanım."
  }
];

const categories = ["Hepsi", "Öncelikli", "FPS", "Horror", "Aksiyon", "Yarış", "MOBA", "Co-op", "Ritim", "Casual", "Müzik", "Sesli Sohbet", "Araç"];
const themes = [
  { id: "noir", label: "Noir", color: "#39ff88" },
  { id: "light", label: "Light", color: "#0b6dc7" },
  { id: "aurora", label: "Aurora", color: "#61f2d5" },
  { id: "ember", label: "Ember", color: "#ffb14f" }
];
const featuredProfiles = [
  "Call of Duty - Warzone",
  "Call of Duty - Multiplayer",
  "Call of Duty - Zombies",
  "Counter-Strike 2",
  "VALORANT",
  "PUBG: BATTLEGROUNDS",
  "Ready or Not",
  "Rocket League"
];

let activeCategory = "Hepsi";
let activeItem = library[0];

const cardsEl = document.querySelector("#cards");
const searchInput = document.querySelector("#searchInput");
const categoryFilters = document.querySelector("#categoryFilters");
const themePicker = document.querySelector("#themePicker");
const presetStrip = document.querySelector("#presetStrip");
const toast = document.querySelector("#toast");

function init() {
  document.querySelector("#gameCount").textContent = library.filter(item => !mediaCategories.includes(item.category)).length;
  document.querySelector("#musicCount").textContent = library.filter(item => ["Müzik", "Sesli Sohbet"].includes(item.category)).length;
  buildFilters();
  buildThemes();
  buildPresetStrip();
  renderCards();
  setActive(library[0]);
  setupEvents();
  setupCanvas();
}

function buildFilters() {
  categoryFilters.innerHTML = categories.map(category => (
    `<button class="chip ${category === activeCategory ? "active" : ""}" type="button" data-category="${category}">${category}</button>`
  )).join("");
}

function buildThemes() {
  const savedTheme = localStorage.getItem("thxTheme") || "noir";
  document.body.dataset.theme = savedTheme;
  themePicker.innerHTML = themes.map(theme => (
    `<button class="theme-dot ${theme.id === savedTheme ? "active" : ""}" type="button" data-theme="${theme.id}" title="${theme.label}" style="background:${theme.color}"></button>`
  )).join("");
}

function buildPresetStrip() {
  presetStrip.innerHTML = featuredProfiles.map(name => {
    const item = library.find(entry => entry.name === name);
    return `<button class="preset-card" type="button" data-profile="${item.name}">
      <strong>${item.name}</strong>
      <span>${item.profile}: ${item.focus}</span>
    </button>`;
  }).join("");
}

function renderCards() {
  const term = searchInput.value.trim().toLocaleLowerCase("tr-TR");
  const items = library.filter(item => {
    const haystack = `${item.name} ${item.source} ${item.category} ${item.profile} ${item.focus}`.toLocaleLowerCase("tr-TR");
    const categoryMatch = activeCategory === "Hepsi" || item.category === activeCategory;
    const termMatch = !term || haystack.includes(term);
    return categoryMatch && termMatch;
  });

  cardsEl.innerHTML = items.map(item => renderCard(item)).join("");
}

function renderCard(item) {
  const index = library.indexOf(item);
  const mode = mediaCategories.includes(item.category) ? "Medya/araç" : "Tam Rekabetçi";
  return `<article class="card" data-index="${index}">
    <div class="card-head">
      <h3>${item.name}</h3>
      <span class="source">${item.source}</span>
    </div>
    <p>${item.profile}</p>
    <div class="meta-row">
      <span>${item.category}</span>
      <span>${mode}</span>
      <span>THX Spatial</span>
    </div>
    <div class="profile-detail">
      <span><strong>Odak</strong>${item.focus}</span>
      <span><strong>İnce ayar</strong>${item.tuning}</span>
    </div>
    <div class="eq-grid">${item.eq.map((value, eqIndex) => `
      <div class="eq-cell"><span>${bands[eqIndex]}Hz</span><strong>${formatValue(value)}</strong></div>
    `).join("")}</div>
    <div class="card-actions">
      <button type="button" data-action="activate" data-index="${index}">Aktif yap</button>
      <button type="button" data-action="copy" data-index="${index}">Kopyala</button>
    </div>
  </article>`;
}

function setActive(item) {
  activeItem = item;
  document.querySelector("#activeTitle").textContent = `${item.name} · ${item.profile}`;
  document.querySelector("#activeSummary").textContent = item.focus;
  renderMiniEq(item.eq);
}

function renderMiniEq(eq) {
  const max = 6;
  document.querySelector("#miniEq").innerHTML = eq.map(value => {
    const height = 28 + ((value + max) / (max * 2)) * 190;
    return `<div class="bar" style="height:${height}px" title="${formatValue(value)}"></div>`;
  }).join("");
}

function formatValue(value) {
  return value > 0 ? `+${value}` : `${value}`;
}

function copyProfile(item) {
  const text = [
    `${item.name} - ${item.profile}`,
    `Mod: ${mediaCategories.includes(item.category) ? "Medya/araç" : "Tam Rekabetçi"}`,
    `THX Spatial Audio: Açık`,
    `Odak: ${item.focus}`,
    `İnce ayar: ${item.tuning}`,
    `Öneri: ${item.tips}`,
    ...bands.map((band, index) => `${band}Hz: ${formatValue(item.eq[index])} dB`)
  ].join("\n");

  navigator.clipboard?.writeText(text).then(() => {
    showToast(`${item.name} EQ değerleri kopyalandı.`);
  }).catch(() => {
    showToast("Tarayıcı kopyalamaya izin vermedi; karttaki değerleri elle girebilirsin.");
  });
}

function showToast(message) {
  toast.textContent = message;
  toast.classList.add("show");
  window.clearTimeout(showToast.timer);
  showToast.timer = window.setTimeout(() => toast.classList.remove("show"), 2400);
}

function setupEvents() {
  searchInput.addEventListener("input", renderCards);
  categoryFilters.addEventListener("click", event => {
    const button = event.target.closest("button[data-category]");
    if (!button) return;
    activeCategory = button.dataset.category;
    buildFilters();
    renderCards();
  });

  themePicker.addEventListener("click", event => {
    const button = event.target.closest("button[data-theme]");
    if (!button) return;
    document.body.dataset.theme = button.dataset.theme;
    localStorage.setItem("thxTheme", button.dataset.theme);
    buildThemes();
  });

  cardsEl.addEventListener("click", event => {
    const button = event.target.closest("button[data-action]");
    if (!button) return;
    const item = library[Number(button.dataset.index)];
    if (button.dataset.action === "activate") {
      setActive(item);
      window.scrollTo({ top: 0, behavior: "smooth" });
    } else {
      copyProfile(item);
    }
  });

  presetStrip.addEventListener("click", event => {
    const button = event.target.closest("button[data-profile]");
    if (!button) return;
    const item = library.find(entry => entry.name === button.dataset.profile) || activeItem;
    setActive(item);
  });

  document.querySelector("#copyActive").addEventListener("click", () => copyProfile(activeItem));
  document.querySelector("#printPage").addEventListener("click", () => window.print());
}

function setupCanvas() {
  const canvas = document.querySelector("#motionCanvas");
  const ctx = canvas.getContext("2d");
  let width = 0;
  let height = 0;
  const points = Array.from({ length: 52 }, () => ({
    x: Math.random(),
    y: Math.random(),
    s: 0.2 + Math.random() * 0.8,
    p: Math.random() * Math.PI * 2
  }));

  function resize() {
    width = canvas.width = window.innerWidth * window.devicePixelRatio;
    height = canvas.height = window.innerHeight * window.devicePixelRatio;
  }

  function draw(time) {
    ctx.clearRect(0, 0, width, height);
    const accent = getComputedStyle(document.body).getPropertyValue("--accent").trim() || "#39ff88";
    const accent2 = getComputedStyle(document.body).getPropertyValue("--accent-2").trim() || "#4db8ff";
    points.forEach((point, index) => {
      const x = point.x * width + Math.sin(time / 1700 + point.p) * 24;
      const y = point.y * height + Math.cos(time / 2100 + point.p) * 24;
      ctx.beginPath();
      ctx.fillStyle = index % 2 ? accent : accent2;
      ctx.globalAlpha = 0.13 + point.s * 0.18;
      ctx.arc(x, y, 1.6 + point.s * 2.6, 0, Math.PI * 2);
      ctx.fill();
    });

    ctx.globalAlpha = 0.16;
    ctx.lineWidth = 1;
    for (let i = 0; i < points.length - 1; i += 1) {
      const a = points[i];
      const b = points[(i + 7) % points.length];
      ctx.strokeStyle = i % 2 ? accent : accent2;
      ctx.beginPath();
      ctx.moveTo(a.x * width, a.y * height);
      ctx.lineTo(b.x * width, b.y * height);
      ctx.stroke();
    }
    ctx.globalAlpha = 1;
    requestAnimationFrame(draw);
  }

  window.addEventListener("resize", resize);
  resize();
  requestAnimationFrame(draw);
}

init();
