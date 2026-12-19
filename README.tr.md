<!-- source-sha256: 05af193cb4327428872611c39d2f78653d6b1b92d0fbcb31272176a6cd3aefd3 -->
> Bu sayfa makine çevirisidir ve hatalar içerebilir. Esas alınan sayfa İngilizce olandır: [README.md](README.md).

# aGoldenSpecs

Çalıştığı herhangi bir cihazın özellik raporu: Windows ve Linux bilgisayarlar, Android telefonlar ve tabletler, Android TV / Google TV.

Ücretsiz ve açık kaynak. İndirmeler, bu depodaki kodlardan GitHub tarafından derlenir ve bunu kendiniz kontrol edebilirsiniz (bkz. [Kendiniz kontrol edin](#checking-it-yourself)).

## Diller

[English](README.md) · [Français](README.fr.md) · [Español](README.es.md) · [Deutsch](README.de.md) · [Português (Brasil)](README.pt-BR.md) · [Italiano](README.it.md) · [Nederlands](README.nl.md) · [Polski](README.pl.md) · [Русский](README.ru.md) · [Українська](README.uk.md) · [Türkçe](README.tr.md) · [日本語](README.ja.md) · [한국어](README.ko.md) · [简体中文](README.zh-CN.md) · [繁體中文](README.zh-TW.md)

15 dil: English, Français, Español, Deutsch, Português (Brasil), Italiano, Nederlands, Polski, Русский,
Українська, Türkçe, 日本語, 한국어, 简体中文 ve 繁體中文. Fransızca elle yazılmıştır; diğerleri AI
modelleriyle (yerel bir model ve 2.0'da yeni satırlar için Claude) çevrilmiş ve ardından kontrol edilmiştir: birkaç satır biraz katı okunabilir.
Düzeltmeler memnuniyetle karşılanır (bir issue açın).

Uygulama, cihazınızın diline sahipse o dilde, aksi takdirde İngilizce olarak açılır. **Ayarlar → Dil** bölümü bunu her zaman değiştirir: katlanabilir bir menü, bir arama kutusu ve her dil kendi adıyla yazılmıştır. Tüm metinler uygulamanın kendisinde yer alır (`web/lang/`): çevrimiçi olarak hiçbir şey çevrilmez ve hiçbir şey indirilmez. Ekrandaki rapor, hem resimler hem de .txt raporu dile uyar (başlıklar, etiketler ve değerler; model adları olduğu gibi kalır). Android'de, birkaç parçadan oluşan bazı değerler hâlâ İngilizce görünebilir.

## Özel teşekkürler

- **Leyley** ([@blankedblaze-a11y](https://github.com/blankedblaze-a11y)): insan beyni, test ve fikirler
- **ryuuko-kryoto** ([@ryuuko-kryoto](https://github.com/ryuuko-kryoto)): insan beyni, test ve fikirler
- **licorecoil** ([@licorecoil](https://github.com/licorecoil)): insan beyni, test ve fikirler
- **paranoid.K** ([@ParanoidKryoTo](https://github.com/ParanoidKryoTo)): insan beyni, test ve fikirler

## Önizleme

<table>
<tr><td align="center" valign="top"><a href="docs/screenshots/specs-specs-dark.png"><img src="docs/screenshots/specs-specs-dark.png" width="420" alt="Özellikler ekranı"></a><br><b>Özellikler ekranı</b></td><td align="center" valign="top"><a href="docs/screenshots/specs-build-dark.png"><img src="docs/screenshots/specs-build-dark.png" width="420" alt="Derleme düzenleyici"></a><br><b>Derleme düzenleyici</b></td></tr>
<tr><td align="center" valign="top"><a href="docs/screenshots/specs-specs-light.png"><img src="docs/screenshots/specs-specs-light.png" width="420" alt="Çok detaylı (hafif)"></a><br><b>Çok detaylı (hafif)</b></td><td align="center" valign="top"><a href="docs/screenshots/specs-settings-dark.png"><img src="docs/screenshots/specs-settings-dark.png" width="420" alt="Ayarlar"></a><br><b>Ayarlar</b></td></tr>
<tr><td align="center" valign="top" colspan="2"><a href="docs/screenshots/specs-phone-amoled.png"><img src="docs/screenshots/specs-phone-amoled.png" width="220" alt="Telefon görünümü (AMOLED)"></a><br><b>Telefon görünümü (AMOLED)</b></td></tr>
</table>

<sub>Ekran görüntüleri, uydurma bir PC ve uydurma bir telefonla (gerçek parça adları, kimsenin cihazı değil) uygulamanın kendi ekranlarını göstermektedir: bunların hiçbirinde gerçek bir bilgisayardan okunan bir şey yoktur. Telefon görseli, aynı sayfanın telefon boyutundaki halidir.</sub>

## İlk açılış

İlk açtığınızda (ve bir güncelleme sonrasında bir kez), kısa bir **Kurulumu başlat** akışı tüm ayarları tek tek ele alır. Değiştirmedikçe hiçbir şey değişmez; **Her şeyi koru ve başlat** her şeyi olduğu gibi bırakır ve Ayarlar → Kurulumu başlat → **Kurulumu başlatı tekrar çalıştır** seçeneği akışı yeniden gösterir. Bilgisayarda adımlar, üst kısımda bir yol üzerinde ikonlar halinde sıralanır (herhangi birine tıklayarak o adıma atlayabilirsiniz), her adım **Geri Al** ile ne değiştirdiğinizi gösterir ve Geri ile İleri düğmeleri her zaman görünür kalır. Tablette tek bir hızlı inceleme ekranı, telefonda ise ekranda bir grup gösterilir. **Çıkıştan önce sor** (Ayarlar, kapalı) seçeneği, X ve Çıkış düğmelerinin önce sormasını sağlar.

## Ne yapar

- **Araçlar ekranı:** ana bileşenleri ve genel puanıyla cihazınızın bir banner olarak gösterimi; geniş bir bilgisayar penceresinde ayrıca **Şu an** (işlemcinin, grafik kartının ve belleğin ne kadar meşgul olduğu ve sistem sürücüsünün ne kadar dolu olduğu, ekran açıkken bu bilgisayardan her 3 saniyede bir okunur) ve her ana bileşen için puanıyla bir kart.
- **Dört seviye:** Minimal, Genel, Detaylı ve Çok detaylı.
- **Bileşen başına bir kart:** sistem, işlemci, grafik, bellek, anakart, sürücüler, ekranlar, ağ, ses, pil, kameralar, işletim sistemi…
- **Dört ek sekme (Windows ve Linux):**
  - **Derleme düzenleyici:** bileşenleriniz solda; birini seçin ve tam listeden (arama, sıralama, **Yalnızca uyumlu olanlar**) başka birini seçerek düzenlenmiş PC'nin oyunlar, iş ve günlük kullanım için ne puan alacağını, **Satın almadan önce** kontrollerini (socket ve anakart, bellek türü, güç kaynağı, kartın uzunluğu ile kasanızın karşılaştırılması, kartı geri tutacak bir işlemci) ve 12 oyun için fps tahminini görün. Windows güç kaynağını, kasayı veya soğutucuyu okuyamaz, bu yüzden bunları bir kez elle yazarsınız. **Derleme olarak kaydet**, **Paylaşım kodunu al**, **PC'mle karşılaştır**, **PC'me sıfırla**.
  - **Karşılaştır:** kaydedilmiş derlemeleriniz (yeniden adlandırma, silme) ve paylaşım kodları. Bir kod (örneğin `AGS1-0400-800N-…`) yalnızca bileşenleri içerir: isimler ve seri numaraları yoktur. Her iki puan da yan yana, bileşen bazında ve kullanım bazında gösterilir.
  - **Sıralama:** PC'nizin 5.000 tipik PC arasında nerede durduğu, arama ve filtrelerle, en zayıf bileşeniniz ve bir değişim sizi nereye taşıyacağı. Tipik PC'ler, her bileşenin ne kadar yaygın olduğundan (Steam Donanım Anketi paylaşımları, uygulama içinde tutulur) oluşturulur: bunlar gerçek insanların PC'leri değildir.
  - **Kontroller:** uyarılar (dolu dolan sürücüler, sürücü sağlığı, nominal hızının altında çalışan bellek veya tek çubuk, eski BIOS, sabit diskler, pil aşınması), **Hâlâ alabileceği** (bellek yuvaları, sürücüler, ekranlar, USB, güç), önceki bir taramadan **Değişenler** (günde bir tarama saklanır, en yeni 30) ve **Bu oyunu çalıştırabilir mi?** (bkz. *İnternete ne gönderir*).
  - Puanlar, uygulama içindeki bir bileşen listesinden gelir (`web/parts.js`); **Yeniden al**, bu dosyanın en yeni kopyasını bu depodan getirir.
- **JPEG + TXT olarak kaydet:** `C:\Users\<you>\aGolden\aGoldenSpecs\Files` (Windows) veya `~/aGolden/aGoldenSpecs/Files` (Linux), ya da seçtiğiniz klasör (bkz. *Nerede saklar*); Android'de `Documents/aGoldenApps/aGoldenSpecs`: tüm donanımın bir fotoğrafı ve aynı listenin metin hâli.
- **Hızlı özet fotoğrafı:** paylaşmak için tek bir görsel. Geniş bir pencerede raporun yanında, kaydedileceği gibi durur ve **Fotoğrafı kaydet** ile **Fotoğrafı kopyala** (yalnızca bastığınızda panoya kopyalar) seçenekleri vardır. Üstünde dört seviye dört küçük fotoğraf olarak gösterilir: seviyeyi seçmek için birine basın. Dar bir pencerede **Hızlı özet fotoğrafı** düğmesi onu kaydeder. Seçtiğiniz seviyeyi takip eder ve o seviyede raporun içerdiği şeyleri tutar: Minimal, altı ana bileşeni yalnızca isimleriyle gösterir; diğer seviyeler her bileşeni ve her öğeyi (her sürücü, her ekran) kendi bilgileriyle gösterir. Hiçbir şey kesilmez veya özetlenmez, bu yüzden fotoğraf seviyeyle birlikte büyür. Seviye, fotoğrafın altına yazılır.
- **Paylaşmak için güvenli:** cihaza verdiğiniz ad (örneğin "Alex'in PC") ve Bluetooth cihazlarının adları, sayfadan, kaydedilen dosyalardan, dosya adlarından ve özet fotoğrafından çıkarılır; bunun yerine üretici ve model gösterilir. Bunlar, Araçlar ekranında **Kişisel bilgileri göster** düğmesine basana veya **Ayarlar → Gizlilik → Kişisel bilgileri göster (cihaz, kullanıcı ve Bluetooth adları)** seçeneğini açana kadar gizli kalır; başlangıçta kapalıdır.
- **"Yapıldı" bağlantısı ekle (isteğe bağlı, kapalı):** Araçlar ekranında bir onay kutusu. İşaretliyse, kaydedilen fotoğraf ve metin bu depoya bir bağlantıyla biter; işaretli değilse, uygulamanın adını ve sürümünü belirtir ama bağlantı taşımaz.
- **Ara ↗:** her bileşenin yanında: onun için bir arama (üretici biliniyorsa kendi web sitesinde), tarayıcınızda.
- **✨ Açıkla (isteğe bağlı, AI başlangıçta Kapalı):** cihazın neye iyi ve zayıf olduğu ve önce neyin yükseltilmesi gerektiği, seçtiğiniz AI'dan.
- **İnternet başlangıçta kapalıdır.** Ayarlar → AI/İnternet → **İnternet**, uygulamayı ilk açtığınızda kapalıdır: **Yeniden al** görünmez ve **Bu oyunu çalıştırabilir mi?** onu açana kadar *Bu uygulamada İnternet kapalı* der. Tekrar kapatmak, önce durdurduğu her şeyi listeler. Onunla durdurulmayanlar: *Güncellemeleri kontrol et* (Kendi anahtarları Güncellemeler altında).
- **AI başlangıçta Kapalıdır.** Ayarlar → AI/İnternet → **Kim yanıtlar ✨** başlangıçta **Kapalı**dır: ✨ düğmesi görünmez ve hiçbir şey bir AI'a gönderilmez. Seçenekler: **Claude** (kendi Claude API anahtarınız), **OpenRouter** (kendi OpenRouter anahtarınız; ücretsiz veya ücretli modeller), **Diğer hizmet** (elle yazdığınız herhangi bir OpenAI uyumlu adres ve anahtar) ve **Bu PC'de (Ollama)** (bu bilgisayarda bir model: hiçbir şey dışarı çıkmaz). İnternet kapalıyken, yalnızca Ollama yanıtlayabilir.
- **Yedekleme (isteğe bağlı, kapalı, Windows ve Linux):** Ayarlar'ın yanındaki kayıt simgesi. Uygulamanın ayarlarının bir kopyası (anahtarlarınız yalnızca şifreyle kilitli bir kopyada) seçtiğiniz yerlere gider: **bir klasör** (OneDrive, Google Drive veya Dropbox klasörleri de çalışır), **bir USB anahtar** (takıldığında kopyalanır) veya **WebDAV / Nextcloud** (elle yazdığınız bir adres; yalnızca İnternet açıkken). **Her değişiklikte**, **Günde bir kez** veya **Yalnızca ben bastığımda**; her yerde son 10 kopya saklanır ve her kopya ayrıca `C:\Users\<you>\aGolden\aGoldenSpecs\Backups` içinde de saklanır. **Şifreyle kilitle**: kopya şifrelenir (AES-256-GCM, şifrenizden scrypt ile oluşturulan bir anahtarla); şifre kurtarılamaz. **Karşılaştır**, bir kopyanın neyi değiştireceğini gösterir ve **Geri getir** onu geri yükler (şu anki durumun bir kopyası önce yapılır). Her kopya, cihazı uydurma bir etiketle (örneğin *PC 4F2A*) adlandırır, asla PC'nizin adını kullanmaz.
- **Ayarlar → Kayıtlar (Windows ve Linux):** uygulama, yalnızca bu bilgisayarda kendi hatalarının kısa bir listesini tutar (`Settings\logs\errors.txt`, en fazla 512 KB, bir eski dosya saklanır; Sıfırla onu boşaltır). Hiçbir şey gönderilmez. **Kayıtlarımı dışa aktar**, önce kişisel ayrıntıları (kullanıcı adınız, bu bilgisayarın adı, ana dizininiz, e-posta ve internet adresleri, anahtarlar) çıkararak bir kopya kaydeder ve kaydetmeden önce gösterir.
- **Geniş pencerede ayarlar:** her grup bir karttır, 2 veya 3 sütunda, üstte tek bir arama (yakın eşleşmeleri de bulur) ve altta Güncellemeler ile Tehlike bölgesi. **Uygulamanın yeri**, .exe'yi (AppImage) **Göster** ve **Taşı…** ile gösterir.
- **Dokunmatik ekranlar:** sekmeler arasında geçiş için sola veya sağa kaydırın. Bir fotoğraf önizlemesi, bastığınızda daha büyük açılır.
- **Seri numarası yok, MAC adresi yok, IP adresi yok, Wi-Fi adı yok:** asla toplanmaz. Hızını Windows raporlamayan bir ağ adaptörü, uydurma bir sayı yerine **Bilinmiyor** gösterir.
- **Bir raporu tek başına kaydet (isteğe bağlı, kapalı):** bir şey değiştiğinde yeni bir rapor kaydeder. Kapalı: raporlar yalnızca Kaydet'e bastığınızda kaydedilir.
- **Güncellemeler:** *Güncellemeleri kontrol et* (üstte ve Ayarlar → Güncellemeler'de; Android: aşağı çek) her adımı gösteren bir ekran açar; yalnızca Güncelle'ye bastığınızda yüklenir. *Uygulama açıldığında güncellemeleri kontrol et* isteğe bağlıdır. *Güncellemeleri kontrol et'e bastığımda hemen yükle* (Ayarlar → Güncellemeler, kapalı), sizin başlattığınız bir kontrolün bulduğu bir sürümü yükler.
- **Görünümünüz:** Açık, Koyu ve AMOLED temaları, metin boyutu, tepsisi seçenekleri ve *Windows ile başlat* (Linux: *Giriş yaptığımda başlat*), tümü kapalı. Linux'ta tepsi simgesi AppIndicator desteğine ihtiyaç duyar (GNOME'da bir eklenti).

**Her şey kapalı başlar.** Ayarlar'daki her anahtar, uygulamayı ilk açtığınızda kapalıdır (İnternet de dahil, AI ise Off konumundadır) ve İnternet'i açıp bir şeylere basmadığınızda (veya *Güncelleme kontrol et*'e basmadığınızda) uygulama çevrimiçi olmaz. Tema, bir seçim yapana kadar cihazınızın açık / koyu ayarını takip eder.

## İndir ve çalıştır

### Windows 10 / 11 (64-bit)
1. [En son sürüm](https://github.com/SirGoldenTaco/agoldenspecs-public/releases/latest) adresinden **`aGoldenSpecs.exe`** dosyasını indirin.
2. Çalıştırın. Kurulacak bir şey yok.
3. Dosya kod imzalı değil (bunun için her yıl para ödeniyor), bu nedenle Windows *"Windows bilgisayarınızı korudu"* diyebilir: **Daha fazla bilgi → Yine de çalıştır** seçeneğine tıklayın. Dosyanın gerçekten bu koddan derlendiğinden emin olmak için [Kendiniz kontrol edin](#checking-it-yourself) bölümüne bakın.

### Linux (64-bit)
1. [En son sürüm](https://github.com/SirGoldenTaco/agoldenspecs-public/releases/latest) adresinden **`aGoldenSpecs.AppImage`** dosyasını indirin.
2. Çalıştırılabilir hale getirin: sağ tıklayın → Özellikler → *Dosyayı program olarak çalıştırmaya izin ver* seçeneğini işaretleyin veya `chmod +x aGoldenSpecs.AppImage` komutunu çalıştırın.
3. Dosyayı açın. Kurulum gerektirmez, yönetici yetkisi istemez. Açılmazsa, nedenini görmek için terminalden başlatın; bazı sistemlerde AppImage dosyaları için FUSE 2 gereklidir (Ubuntu 24.04 veya daha yeni sürümler: `sudo apt install libfuse2t64`).

### Android 10 veya daha yeni (telefonlar, tabletler, TV'ler)
1. Telefonunuzda [en son sürüm](https://github.com/SirGoldenTaco/agoldenspecs-public/releases/latest) üzerinden **`aGoldenSpecs.apk`** dosyasını indirin.
2. Dosyayı açın ve Android sorduğunda tarayıcınızın uygulama kurmasına izin verin.
3. Kurun. Güncellemeler yalnızca bu repodan gelir.

Veya her aGolden uygulamasını kuran ve güncelleyen [aGoldenHub](https://github.com/SirGoldenTaco/agoldenhub-public) üzerinden kurabilirsiniz.

.exe ve AppImage, bunları koyduğunuz herhangi bir klasörden çalışır ve istediğiniz zaman taşıyabilirsiniz: uygulamanın sakladığı şeyler kendi klasöründedir (bkz. [Nerede saklar](#where-it-keeps-things)), asla yanında değil.

## Verilerini nerede tutar

- **Windows:** uygulamanın sakladığı her şey, kendi Windows hesabınıza ait tek bir klasörde bulunur: `C:\Users\<you>\aGolden\aGoldenSpecs`:
  `Settings` (ayarları, pencere konumu, eklerseniz anahtarlarınız, kaydettiğiniz derlemeler ve girdiğiniz kısımlar, Checks için günde bir tarama (en yeni 30, yalnızca kısımlar), kontrol ettiğiniz oyunlar ve *Fetch again* düğmesine bastıysanız kısımlar listesi, ayrıca kendi hatalarını içeren `logs`), `Files` (kaydettiğiniz raporlar, başka bir klasör seçmediyseniz), `Backups` (yalnızca Backup kullanıyorsanız) ve uygulama bir yardımcı programa ihtiyaç duyuyorsa `bin` (her başlatmadan önce SHA-256 ile kontrol edilir; geçici bir klasörden hiçbir şey çalıştırılmaz). Bunu yalnızca kendi hesabınız açabilir, bu yüzden paylaşılan bir PC'deki her hesabın kendine ait olanı vardır.
- **Linux:** aynı şey, `~/aGolden/aGoldenSpecs` içinde.
- **Android:** ayarlar ve anahtarlar uygulamanın içinde kalır; kaydettiğiniz dosyalar `Documents/aGoldenApps/aGoldenSpecs` klasörüne gider (eski klasörler bir kez oraya taşınır; Android'in taşımasına izin vermediği bir dosya olduğu yerde kalır).
- **.exe (veya AppImage) herhangi bir klasörde durabilir** ve istediğiniz zaman taşıyabilirsiniz: hiçbir şey konumuna bağlı değildir. Kendiliğinden asla taşınmaz.
- **Daha önceki bir sürümden geliyorsanız:** ayarları bir kez `%APPDATA%\aGoldenSpecs` (Linux `~/.config/aGoldenSpecs`) buraya taşınır;
  eski klasör, kopya kontrol edildikten sonra kaldırılır. Daha önceki bir sürümün kullandığı ve hâlâ dosyalar içeren bir dosya klasörü kullanılmaya devam eder (hiçbir şey kendiliğinden taşınmaz).
- **Anahtarlar ve şifreler (yapay zeka anahtarlarınız, WebDAV ve Backup şifreleri) şifreli olarak saklanır:** Windows'ta hesabınız için Windows'un kendi koruması (DPAPI) ile, Linux'ta sistem anahtarlığında (anahtarlık yoksa: yalnızca uygulama çalışırken, bu yüzden bir sonraki seferde yeniden girmeniz gerekir), Android'de Android Keystore'da.
  Daha önceki bir sürümün düz metin olarak sakladığı bir anahtar, ilk okunduğunda şifrelenir.

**Ayarlar → Dosyaların kaydedildiği yer → Değiştir…** başka bir klasör seçer; **Varsayılanı kullan** geri döner. Değiştirdiğinizde, uygulama zaten kaydedilenlerin taşınmasını isteyip istemediğinizi sorar: seçtiğiniz bir klasörden hiçbir şey taşınmaz (yalnızca kendi Files klasöründen); o klasördeki diğer her şey kalır ve kendi dosyaları yoksa hiçbir şey sorulmaz. Ayarlar → **Bu uygulamanın klasörü** → **Aç**, uygulamanın kendisinin nerede olduğunu gösterir.

## Bilgisayarınızda nelere dokunur

### Windows
| | |
|---|---|
| **Okur** | Donanım ve Windows bilgilerini, açık kaynaklı `systeminformation` kütüphanesi aracılığıyla (Windows'un kendisine WMI gibi yöntemlerle sorarak) okur. Hiçbir şey değiştirilmez. Özellikler ekranı **Şu an** bölümünü gösterirken, işlemci, bellek ve sistem sürücüsü yükü her 3 saniyede bir güncellenir. |
| **Çalıştırır** | Yalnızca **Şu an** bölümündeki grafik göstergesi için ve yalnızca bir NVIDIA kartı varsa: o ekran açıkken, kartın ne kadar meşgul olduğunu okumak için her 3 saniyede bir `nvidia-smi` (sürücüsüyle birlikte kurulan NVIDIA'nın kendi aracı) çalıştırılır. Pencere açılmaz, hiçbir şey değiştirilmez; bu araç yoksa gösterge bilinemiyor olarak görünür. |
| **aGoldenHub'dan Notlar** | Uygulama çalışırken, kendi `Settings` klasöründeki iki küçük not dosyasını saniyede yaklaşık iki kez kontrol eder: `quit.txt`, [aGoldenHub](https://github.com/SirGoldenTaco/agoldenhub-public) uygulamanın güncellenmesi, kaldırılması veya kapatılması öncesinde ya da uygulamanın ikinci bir kopyasını seçtiğinizde **Zorla Kapat** seçeneğini işaretlediğinizde (açık kopya o zaman normal yoldan kapanır) bırakılır ve `raise.txt`, aGoldenHub'da uygulama zaten açıkken orada uygulamanın üzerine tıkladığınızda (ön plana gelir) bırakılır. Uygulama notu siler ve içinden hiçbir şey okumaz; başlangıçta kalan bir notu da siler. Hiçbir şey çevrimiçi gitmez. |
| **Yazar** | `C:\Users\<you>\aGolden\aGoldenSpecs\Files` (kaydettiğiniz raporlar) ve `C:\Users\<you>\aGolden\aGoldenSpecs\Settings` (ayarlar, pencere konumu, eklerseniz şifrelenmiş anahtarlarınız, kaydedilen derlemeler, yazılan bölümler, Kontroller için günde bir tarama, kontrol edilen oyunlar). Yalnızca Yedekleme açıksa: `C:\Users\<you>\aGolden\aGoldenSpecs\Backups` içindeki kopyaları ve seçtiğiniz klasörde veya USB bellekteki kopyaları. |
| **Windows'taki Değişiklikler** | Yalnızca *Windows ile Başlat* seçeneğini açarsanız: kullanıcı başlangıç listenizde (Görev Yöneticisi → Başlangıç uygulamaları) bir giriş eklenir, seçeneği kapattığınızda kaldırılır. |
| **Yönetici hakları** | Hiçbir zaman istenmez. |

### Linux
| | |
|---|---|
| **Okumalar** | Donanım ve sistem bilgileri, açık kaynaklı `systeminformation` kütüphanesi aracılığıyla (bu kütüphane, `/proc`, `/sys` ve `lsblk` gibi Linux'un kendi dosyalarını ve araçlarını okur). Hiçbir şey değiştirilmez. Birkaç ayrıntı (bellek modülleri, anakart ve BIOS) yalnızca sistem yöneticisi tarafından okunabilir, bu nedenle eksik olabilir; uygulama asla yönetici yetkisi istemez. **Şu anda**, gösterildiği sürece yükü her 3 saniyede bir okur ve bir NVIDIA kartın varsa (Windows'taki gibi) grafik göstergesi için `nvidia-smi` çalıştırır. |
| **Yazılar** | `~/aGolden/aGoldenSpecs/Settings` (ayarlar, pencere konumu, eklerseniz anahtarlarınız, şifrelenmiş, kaydedilen derlemeler, yazılan parçalar, Kontroller için günde bir tarama, kontrol edilen oyunlar) ve `~/aGolden/aGoldenSpecs/Files` (kaydettiğiniz raporlar). Yalnızca Yedekleme açıyken: `~/aGolden/aGoldenSpecs/Backups` içindeki kopyaları ve seçtiğiniz klasörde veya USB anahtarında. Seçtiğiniz bir güncelleme yüklenirken: yeni `.AppImage`, çalıştırdığınızın yanına indirilir ve üzerine yeniden adlandırılır. |
| **Sisteminize yapılan değişiklikler** | Yalnızca *Giriş yaptığımda başlat* seçeneğini açarsanız: `~/.config/autostart` içindeki bir dosya, kapattığınızda kaldırılır. |
| **Yönetici yetkileri** | Asla istenmez. |

### Android
| | |
|---|---|
| **Okur** | Android'un donanım ve sistem bilgilerini. |
| **Yazar** | `Documents/aGoldenApps/aGoldenSpecs` (kaydettiğiniz raporlar) ve kendi özel depolama alanı. |
| **İzinler** | İnternet; Wi-Fi durumu (Wi-Fi adaptörünün ayrıntıları); kendi güncellemelerini yükleme (Android sorar). |
| **Root (isteğe bağlı)** | Sadece izin verirseniz: Android'in yalnızca root'a gösterdiği ayrıntıları ekler (örneğin depolama bölümü boyutları), `cat` / `blockdev` ile okunur. Hiçbir şey değiştirilmez. |

## İnternet üzerinden ne gönderir

**Kendi başına:** Hiçbir şey. **İnternet** (Ayarlar → Yapay Zeka/İnternet) başlangıçta kapalıdır: Açmadığınız sürece *Tekrar Al*, *Bu oyunu çalıştırabilir mi?*, WebDAV yedekleri ve çevrimiçi yapay zeka seçenekleri internete çıkmaz. Güncellemelerin kendi anahtarları vardır: Sadece *Güncellemeleri Kontrol Et* düğmesine bastığınızda (Windows ve Linux; veya Android'de aşağı çektiğinizde) veya *Uygulama açıldığında güncellemeleri kontrol et* seçeneğini açtıysanız her açılışta güncelleme kontrolü yapar. Kendi kendine asla kurulum yapmaz: Güncelle düğmesine basarsınız, ancak *Güncellemeleri Kontrol Et'e bastığımda hemen kur* seçeneğini açmadığınız sürece (bu durumda başlattığınız kontrol, bulduğunu kurar).

- **Windows'ta,** yerleşik yazım denetimi kapalıdır, bu nedenle uygulama açıldığında yazım sözlüğü indirilmez.

Diğer her şey yalnızca özelliği kullandığınızda gerçekleşir:

- **Güncelleme kontrolleri:** Windows ve Linux, `github.com`'a sorar: bu depoyun "en yeni sürüm" adresinin işaret ettiği yeri (yani en yeni sürümü) ve Güncelle düğmesine bastığınızda dosyanın düz indirme bağlantısını. Android, bu depoyun en yeni sürümü için `api.github.com`'a sorar. Windows ve Linux'ta GitHub, bunların hiçbirini saatlik limitine dahil etmez; eğer bir gün "çok fazla" derse, uygulama size tekrar denemek için zamanı bildirir.
- **✨ Açıkla (isteğe bağlı, yapay zeka Kapalı'da başlar):** Raporu metin olarak (seri numarası veya MAC adresi olmadan) seçtiğiniz yapay zekaya gönderir: `api.anthropic.com` (Claude, anahtarınız), `openrouter.ai` (OpenRouter, anahtarınız), yazdığınız adres (Diğer hizmet, anahtarınız) veya `127.0.0.1:11434` (Bu bilgisayardaki Ollama: hiçbir şey dışarı çıkmaz).
- **Tekrar Al (Derleme editörü, Karşılaştır, Sıralama; İnternet açık):** Bu depodan, `web/parts.js` dosyasından, en yeni parça listesini `raw.githubusercontent.com` adresinden indirir. Bilgisayarınızla ilgili hiçbir şey gönderilmez.
- **Bu oyunu çalıştırabilir mi? (Kontroller; İnternet açık):** **Kontrol Et** düğmesine bastığınızda, yazdığınız ad Steam mağazasının aramasına (`store.steampowered.com`) gider, ardından o oyunun gereksinimleri mağazanın ona ait detaylarından okunur. Bilgisayarınızla ilgili hiçbir şey gönderilmez: karşılaştırma uygulamada yapılır.
- **WebDAV / Nextcloud'a Yedekle (isteğe bağlı, kapalı):** Her kopya, yazdığınız adrese, kullanıcı adınız ve şifrenizle, yalnızca İnternet açıkken gider.
- **Ara ↗:** Yalnızca tıkladığınızda, tarayıcınızda `duckduckgo.com`'u veya parça üreticisinin web sitesini açar.

- **aGoldenHub kartı ve çubuğu** (Ayarlar → aGoldenHub): kart, diğer herkese açık aGolden uygulamalarından birini, [aGoldenHub](https://github.com/SirGoldenTaco/agoldenhub-public) bağlantısıyla birlikte gösterir; **aGoldenHub çubuğunu uygulamanın altında göster** (ilk başta kapalı) bunlar arasında gezinmenizi sağlayan bir çubuk ekler. İkisi de
  düz bağlantılardır: birine tıklamadan hiçbir şey yüklenmez veya gönderilmez.

Bu, koddaki adreslerin tam listesi. Hesap, reklam, analiz veya günlük sunucusu yok. Eklerseniz bir yapay zekâ anahtarı, cihazınızda kalır ve yalnızca ait olduğu servise gider (Claude ile her yanıt, kendi Claude Console hesabınızda birkaç sent tutar).

## Açılır pencereler ve komut pencereleri

Her soru ve mesaj, uygulamanın kendi açılır penceresidir ve kendi görünümüne sahiptir. Bir komut penceresi yalnızca iki durumda görünür ve uygulama içi bir açılır pencere, ne yaptığını belirterek bunu önceden bildirir: bir güncelleme yüklenirken (**v… sürümüne güncelle**, **Zorla güncelle** veya **Güncellemeleri denetlediğimde hemen yükle**: Windows'un kendi komut istemcisi uygulamanın kapanmasını bekler, yeni sürümü eski .exe'nin yerine koyar, uygulamayı yeniden açar ve kendini kapatır) ve Tehlike bölgesindeki **Uygulamayı sıfırla** / **Kaldır** için (işlem, uygulama kapandıktan sonra tamamlanır).

**Zorla kapat** (zaten açık bir kopya varken ikinci bir kopya açtığınızda sunulur): açık kopya yönetici olarak çalışıyorsa ve Windows kapatmayı reddediyorsa, bir açılır pencere bunu belirtir ve önce sorar. Yalnızca **Evet** seçildikten sonra uygulama, Windows PowerShell'i bir kez, pencere olmadan başlatır, Windows'tan yönetici izinleri ister (Windows kendi sorusunu gösterir) ve o kopyayı kapatır; başka hiçbir şey çalıştırılmaz. **Hayır** her şeyi olduğu gibi bırakır.

**Çıkılsın mı?** sorusu (**Çıkıştan önce sor** açıyken gösterilir) bir **Bir daha sorma** kutusu içerir: bu kutuyu işaretleyip **Çık** düğmesine bastığınızda **Çıkıştan önce sor** kapatılır ve Ayarlar bunu yeniden açar. Başka hiçbir açılır pencerede böyle bir kutu yoktur; Tehlike bölgesi ve dosyaları taşıyan veya silen her şey her seferinde sorar.

## Kendiniz doğrulayın

- **Kod:** Uygulamanın çalıştırdığı her şey bu repoda (`desktop/` ve `web/` Windows ve Linux için, `android/` Android için).
- **GitHub tarafından derlendi:** Her sürüm, bu koddan GitHub Actions tarafından oluşturulur ([`.github/workflows/build.yml`](.github/workflows/build.yml)), GitHub'ın kendi makinelerinde; hiçbir şey elle yüklenmez. Her sürüm, commit'i adlandırır ve tam derlemeye bağlantı verir.
- **İmzalı onaylar:** GitHub, hangi derlemenin her dosyayı oluşturduğunun kaydını imzalar. [GitHub CLI](https://cli.github.com) ile:

  ```
  gh attestation verify aGoldenSpecs.exe -R SirGoldenTaco/agoldenspecs-public
  gh attestation verify aGoldenSpecs.apk -R SirGoldenTaco/agoldenspecs-public
  gh attestation verify aGoldenSpecs.AppImage -R SirGoldenTaco/agoldenspecs-public
  ```

- **SHA-256 and VirusTotal:** her sürüm, her dosyanın SHA-256 değerini listeler ve VirusTotal taramasına (yaklaşık 70 antivirüs motoru) bağlantı verir.
- **Günlük sunucusu yok:** uygulamanın, günlükleri veya raporları göndermek için bir adresi yoktur.
- **Android imzalama anahtarı** yalnızca aGolden halka açık sürümlerine aittir; sertifikası hiçbir kişiyi belirtmez (`CN=aGolden public edition`).
- **Kendiniz derleyin:** repoyu fork'layın ve *Build apps* iş akışını çalıştırın veya bilgisayarınızda:

  Windows (Node.js 22):

  ```
  cd desktop
  xcopy /E /I ..\web web
  npm install
  npm run dist
  ```

  Linux (Node.js 22):

  ```
  cd desktop
  cp -r ../web web
  npm install
  npm run dist:linux
  ```

  Android (JDK 17, Android SDK, Gradle 8.9):

  ```
  cd android
  gradle :app:assembleRelease
  ```

## Kaldırma

> ⚠️ **Uygulamayı sıfırla** ve **Kaldır** işlemleri geri alınamaz: ayarlarını, anahtarlarınızı, kaydedilen derlemeleri, saklanan taramaları ve hata günlüğünü siler. Aşağıdaki kutuyu işaretlememeniz durumunda **kaydettiğiniz dosyalar kalır**; yedekleme kopyaları da (`Backups` ve seçtiğiniz konumlar) kalır: bunları istemiyorsanız kendiniz silin.

**Uygulamadan:** Ayarlar → **Tehlike bölgesi** (koyu kırmızı, açana kadar katlı). Bir düğmeye 3 kez basın, ardından uygulama
bir kez daha sorar ve tam olarak neyin gideceğini neyin kalacağını gösterir; Evet demeniz dışında hiçbir şey olmaz.

- **Uygulamayı sıfırla**, `Settings` klasörünü boşaltır ve yeniden açar.
- **Kaldır**, `Settings` ve `bin` klasörlerini, kısayollarını ve Windows ile başlatma özelliğini (Linux: oturum açarken) kaldırır, ardından
  .exe dosyasının nerede olduğunu söyler (yalnızca uygulama klasörünün içindeyse silinir; değilse kendiniz silin).
  **Kaydettiğiniz raporlar kalır**, **Kaydettiğim dosyaları da sil (N dosya, X MB)** kutusunu işaretlememeniz durumunda (ilk açıldığında işaretli değildir). Kendi
  seçtiğiniz bir klasör her zaman kalır. Uygulama klasörü yalnızca içinde hiçbir şey kalmadıysa gider.

**Manuel olarak:**

**Windows:** Kapatın (görev çubuğundan da) ve `aGoldenSpecs.exe` dosyasını nereye koyduysanız oradan silin, ardından `C:\Users\<you>\aGolden\aGoldenSpecs`
( `Files` klasörü kaydettiğiniz içerikleri barındırır: istiyorsanız saklayın). *Windows ile başlat* özelliğini açtıysanız, önce kapatın.

**Linux:** Kapatın (görev çubuğundan da) ve `aGoldenSpecs.AppImage` dosyasını silin, ardından `~/aGolden/aGoldenSpecs`. *Oturum açtığımda başlat* özelliğini açtıysanız,
önce kapatın (veya `~/.config/autostart` içindeki dosyasını silin). Sistem anahtarlığınızda saklanan bir anahtar, masaüstünüzün anahtarlık uygulamasıyla
kaldırana kadar orada kalır.

**Android:** Ayarlar → Tehlike bölgesi → **Kaldır** (aynı kutuyla: işaretlendiğinde,
`Documents/aGoldenApps/aGoldenSpecs` içindeki kayıtlı dosyalarınız Android'in kendi kaldırma işlemini iptal etseniz bile hemen silinir) veya herhangi bir
uygulama gibi kaldırın (simgesine uzun basın → Kaldır): ayarları ve anahtarları onunla gider;
`Documents/aGoldenApps/aGoldenSpecs` içinde kaydettiğiniz dosyalar kalır.

## Notlar

- Windows 10 / 11 (64-bit), Linux (64-bit), Android 10 veya daha yeni, Android TV / Google TV.
- Bazı detaylar, donanımın bildirdiği bilgilere bağlıdır (dizüstü bilgisayarlar, sanal makineler ve TV'ler daha az bilgi bildirir).
- Bir hobi projesidir, olduğu gibi sunulmakta olup garanti verilmemektedir.
- Bir hata mı buldunuz? [Bir sorun açın](../../issues/new/choose) (kişisel bilgileri içerisine dahil etmeyin). Bir güvenlik sorunu mu var? [SECURITY.md](.github/SECURITY.md) dosyasına bakın.

## Neler değişti

[CHANGELOG.md](CHANGELOG.md) dosyasına bakın. Her sürüm, bir öncekinden bu yana değiştirilen dosyaları da listeler ve satır satır karşılaştırma bağlantısı içerir.

## Lisans

[MIT](LICENSE).

## Hakkında

Çalıştığı cihazın (Windows ve Linux PC'ler, Android telefonlar, tabletler ve TV'ler) bir özellik raporu, görsel ve metin dosyası olarak kaydedilir. Hesap yok, takip yok.
