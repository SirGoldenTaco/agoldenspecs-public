<!-- source-sha256: 23c2b5531302c3e9dd777c647f5c9e52c701721ee2558e6fc43ca2b1fed642ce -->
> Bu sayfa makine çevirisidir ve hatalar içerebilir. Esas alınan sayfa İngilizce olandır: [README.md](README.md).

<p align="center"><img src="docs/screenshots/banner.png" alt="aGoldenSpecs" width="100%"></p>

# aGoldenSpecs

Çalıştığı herhangi bir cihazın özellik raporu: Windows ve Linux bilgisayarlar, Android telefonlar ve tabletler, Android TV / Google TV.

Boş ve açık kaynak. İndirmeler, bu depodaki kodlardan GitHub tarafından derlenir ve bunu kendiniz kontrol edebilirsiniz (bkz. [Kendiniz kontrol edin](#checking-it-yourself)).

## Diller

[English](README.md) · [Français](README.fr.md) · [Español](README.es.md) · [Deutsch](README.de.md) · [Português (Brasil)](README.pt-BR.md) · [Italiano](README.it.md) · [Nederlands](README.nl.md) · [Polski](README.pl.md) · [Русский](README.ru.md) · [Українська](README.uk.md) · [Türkçe](README.tr.md) · [日本語](README.ja.md) · [한국어](README.ko.md) · [简体中文](README.zh-CN.md) · [繁體中文](README.zh-TW.md)

15 dil: English, Français, Español, Deutsch, Português (Brasil), Italiano, Nederlands, Polski, Русский,
Українська, Türkçe, 日本語, 한국어, 简体中文 ve 繁體中文. Fransızca elle yazılmıştır; diğerleri AI
modelleriyle (yerel bir model ve 2.0'dan beri yeni olan satırlar için Claude) çevrilmiş ve ardından kontrol edilmiştir: birkaç satır biraz katı okunabilir.
Düzeltmeler memnuniyetle karşılanır (bir sorun açın).

Uygulama, cihazınızın diline sahipse o dilde, yoksa İngilizce olarak açılır. **Ayarlar → Dil** seçeneği bunu her zaman değiştirir: katlanabilir bir menü, bir arama kutusu ve her dil kendi adıyla yazılmış. Tüm metinler uygulamanın kendisinde (`web/lang/`): çevrimiçi olarak hiçbir şey çevrilmez ve hiçbir şey indirilmez. Ekrandaki rapor, hem resimler hem de .txt raporu dile uyar (başlıklar, etiketler ve değerler; model adları olduğu gibi kalır). Android'de, birkaç parçadan oluşan bazı değerler hâlâ İngilizce görünebilir.

## Özel teşekkürler

- **Leyley** ([@ThatGirlLeyley](https://github.com/ThatGirlLeyley)): insan beyni, test ve fikirler
- **ryuuko-kryoto** ([@ryuuko-kryoto](https://github.com/ryuuko-kryoto)): insan beyni, test ve fikirler
- **licorecoil** ([@licorecoil](https://github.com/licorecoil)): insan beyni, test ve fikirler
- **paranoid.K** ([@ParanoidKryoTo](https://github.com/ParanoidKryoTo)): insan beyni, test ve fikirler

## Önizleme

<table>
<tr><td align="center" valign="top"><a href="docs/screenshots/specs-specs-dark.png"><img src="docs/screenshots/specs-specs-dark.png" width="420" alt="Özellikler ekranı"></a><br><b>Özellikler ekranı</b></td><td align="center" valign="top"><a href="docs/screenshots/specs-build-dark.png"><img src="docs/screenshots/specs-build-dark.png" width="420" alt="Derleme düzenleyici"></a><br><b>Derleme düzenleyici</b></td></tr>
<tr><td align="center" valign="top"><a href="docs/screenshots/specs-specs-light.png"><img src="docs/screenshots/specs-specs-light.png" width="420" alt="Son derece detaylı (açık)"></a><br><b>Son derece detaylı (açık)</b></td><td align="center" valign="top"><a href="docs/screenshots/specs-settings-dark.png"><img src="docs/screenshots/specs-settings-dark.png" width="420" alt="Ayarlar"></a><br><b>Ayarlar</b></td></tr>
<tr><td align="center" valign="top"><a href="docs/screenshots/specs-speed-dark.png"><img src="docs/screenshots/specs-speed-dark.png" width="420" alt="Hız testi"></a><br><b>Hız testi</b></td><td align="center" valign="top"><a href="docs/screenshots/specs-phone-amoled.png"><img src="docs/screenshots/specs-phone-amoled.png" width="220" alt="Telefon görünümü (AMOLED)"></a><br><b>Telefon görünümü (AMOLED)</b></td></tr>
</table>

<sub>Ekran görüntüleri, uydurma bir PC ve uydurma bir telefonla (gerçek parça adları, kimsenin cihazı değil) uygulamanın kendi ekranlarını göstermektedir: bunların hiçbirinde gerçek bir bilgisayardan okunan bir şey yoktur. Telefon görseli, aynı sayfanın telefon boyutunda gösterimidir.</sub>

## İlk açılış

İlk açtığınızda (ve bir güncellemeden sonra bir kez), kısa bir **Start setup** her ayarı gözden geçirir. Değiştirmedikçe hiçbir şey değişmez; **Keep everything and start** her şeyi olduğu gibi bırakır ve Ayarlar → Start setup → **Run the start setup again** bunu tekrar gösterir. Bir bilgisayarda, adımlar üst kısımda bir yol üzerinde ikonlar halinde bulunur (herhangi birine tıklayarak oraya atlayabilirsiniz), her adım **Undo** ile ne değiştirdiğinizi gösterir ve Back ile Next her zaman görünürde kalır. Bir tablette tek bir hızlı inceleme ekranı, bir telefonda ise ekranda bir grup bulunur. **Ask before quitting** (Ayarlar, kapalı) X ve Quit'in önce sormasını sağlar.

## Ne yapar

- **Özellikler ekranı:** ana parçaları ve genel puanıyla birlikte cihazınızın bir banner olarak gösterimi; geniş bir bilgisayar penceresinde ayrıca **Şu an** (işlemcinin, ekran kartının ve belleğin ne kadar meşgul olduğu ve sistem sürücüsünün ne kadar dolu olduğu, ekran açıkken bu bilgisayardan her 3 saniyede bir okunur) ve her ana parça için puanıyla birlikte bir kart.
- **Dört seviye:** Asgari, Genel, Ayrıntılı ve Son derece detaylı.
- **Parça başına bir kart:** sistem, işlemci, grafik, bellek, anakart, sürücüler, ekranlar, ağ, ses, pil, kameralar, işletim sistemi…
- **Dört ek sekme (Windows ve Linux):**
  - **Derleme editörü:** parçalarınız solda; birini seçin ve tam listeden (ara, sırala, **Yalnızca uyumlu olanlar**) başka birini seçerek düzenlenmiş PC'nin oyunlar, iş ve günlük kullanım için ne puan alacağını, **Satın almadan önce** kontrollerini (yuvanın ve anakartın, bellek türünün, güç kaynağının, kartın uzunluğunun kasanızla karşılaştırılması, kartı geri tutacak bir işlemci) ve 12 oyun için fps tahminini görün. Windows güç kaynağını, kasayı veya soğutucuyu okuyamaz, bu yüzden bunları bir kez yazarsınız. **Bir derleme olarak kaydet**, **Paylaşım kodunu al**, **PC'mle karşılaştır**, **PC'me sıfırla**. İşlemciler, ekran kartları ve bellek için **Masaüstü parçaları**, **Dizüstü parçaları** veya **Masaüstü ve dizüstü** seçilebilir: dizüstü yongaları (Laptop GPU, Max-Q ve M modelleri) ve dizüstü belleği (SODIMM) de listede, yalnızca dizüstü olarak işaretli.
  - **Karşılaştır:** kaydedilmiş derlemeleriniz (yeniden adlandır, kaldır) ve paylaşım kodları. Bir kod (örneğin `AGS1-0400-800N-…`) yalnızca parçaları tutar: isimler ve seri numaraları yoktur. Her iki puan yan yana, parça parça ve kullanıma göre.
  - **Sıralama:** PC'nizin 5.000 tipik PC arasında nerede durduğu, arama ve filtrelerle, en zayıf parçanız ve bir değişimin sizi nereye taşıyacağı. Tipik PC'ler, her parçanın ne kadar yaygın olduğundan (Steam Donanım Anketi payları, uygulama içinde tutulur) oluşturulur: bunlar gerçek insanların PC'leri değildir.
  - **Kontroller:** uyarılar (dolu dolan sürücüler, sürücü sağlığı, derecesinin altında çalışan bellek veya tek bir bellek çubuğu, eski BIOS, sabit diskler, pil aşınması), **Hâlâ alabileceği** (bellek yuvaları, sürücüler, ekranlar, USB, güç), önceki bir taramadan **Değişenler** (günde bir tarama tutulur, en yeni 30) ve **Bu oyunu çalıştırabilir mi?** (bkz. *İnternet üzerinden ne gönderir*).
  - Puanlar, uygulamanın içindeki bir parça listesinden gelir (`web/parts.js`); **Yeniden getir**, bu dosyanın en yeni kopyasını bu depodan alır.
- **Hız testi (kendi sekmesi, telefon ve tabletlerde de):** bu bağlantının ping, indirme ve yükleme değerleri, neler için yeterli olduğu (görüntülü aramalar, 4K filmler, çevrimiçi oyunlar, 100 GB'lık bir oyunun ne kadar süreceği), önceki testleriniz liste veya grafik olarak ve paylaşmak için bir resim ya da metin. Yalnızca **Testi başlat**'a bastığınızda çalışır ve İnternet'in açık olmasını gerektirir (başta kapalıdır); kapalıyken düğme bunun yerine o ayarı açar.
- **JPEG + TXT olarak kaydet:** `C:\Users\<you>\aGolden\aGoldenSpecs\Files` (Windows) veya `~/aGolden/aGoldenSpecs/Files` (Linux), ya da seçtiğiniz klasör (bkz. *Nerede tutar*); Android'de `Documents/aGoldenApps/aGoldenSpecs`: tüm donanımın bir resmi ve aynı listeyi metin olarak.
- **Hızlı özet resmi:** paylaşmak için tek bir görüntü. Geniş bir pencerede raporun yanında, kaydedileceği gibi durur ve **Resmi kaydet** ile **Resmi kopyala** (yalnızca bastığınızda panoya kopyalar) bulunur. Üstünde dört seviye dört küçük resimdir: seviyeyi seçmek için birine basın. Dar bir pencerede **Hızlı özet resmi** düğmesi onu kaydeder. Seçtiğiniz seviyeyi takip eder ve o seviyede raporun tuttuğunu tutar: Asgari, her kalemi yalnızca adıyla gösteren altı ana parçayı gösterir; diğer seviyeler her parçayı ve her kalemi (her sürücü, her ekran) kendi gerçekleriyle gösterir. Hiçbir şey kesilmez veya özetlenmez, bu yüzden resim seviyeyle büyür. Seviye, resmin alt kısmında yazılır.
- **Paylaşması güvenli:** cihazın kendi adı (örneğin "Alex'in PC'si") hiçbir zaman gösterilmez veya kaydedilmez: yerine üretici ve model gösterilir. Bluetooth cihazlarının adları, **Özellikler** ekranında **Kişisel bilgileri göster**'e basana veya **Ayarlar → Gizlilik → Kişisel bilgileri göster (Bluetooth cihaz adları)** seçeneğini açana kadar (başta kapalı) sayfanın, kaydedilen dosyaların, dosya adlarının ve özet resmin dışında kalır.
- **"Yapımcı ile" bağlantısı ekle (isteğe bağlı, kapalı):** Özellikler ekranında bir onay kutusu. İşaretliyse, kaydedilen resim ve metin bu depoya bir bağlantıyla biter; işaretli değilse, uygulamanın adını ve sürümünü belirtir ama bağlantı taşımaz.
- **Ara ↗:** her parçanın yanında: onun için bir arama (üretici biliniyorsa üreticinin kendi web sitesinde), tarayıcınızda.
- **✨ Açıkla (isteğe bağlı, AI Off ile başlar):** cihazın neye iyi ve zayıf olduğu ve önce neyin yükseltilmesi gerektiği, seçtiğiniz AI'dan.
- **İnternet kapalı başlar.** Ayarlar → AI/İnternet → **İnternet**, uygulamanın ilk açılışında kapalıdır: **Yeniden getir** görünmez ve **Bu oyunu çalıştırabilir mi?** onu açana kadar *Bu uygulamada İnternet kapalı* der. Tekrar kapatmak, önce durdurduğu her şeyi listeler. Onunla durdurulmayanlar: *Güncellemeleri kontrol et* (Güncellemeler altındaki kendi anahtarları).
- **AI Off ile başlar.** Ayarlar → AI/İnternet → **Kim cevap verir ✨** **Off** ile başlar: ✨ düğmesi görünmez ve hiçbir şey bir AI'a gönderilmez. Seçenekler: **Claude** (kendi Claude API anahtarınız), **OpenRouter** (kendi OpenRouter anahtarınız; ücretsiz veya ücretli modeller), **Diğer hizmet** (yazdığınız herhangi bir OpenAI uyumlu adres ve anahtar) ve **Bu PC'de (Ollama)** (bu bilgisayarda bir model: hiçbir şey dışarı çıkmaz). İnternet kapalıyken, yalnızca Ollama cevap verebilir.
- **Yedekleme (isteğe bağlı, kapalı, Windows, Linux ve Android):** Ayarlar'ın yanındaki kaydet simgesi. Uygulamanın ayarlarının bir kopyası (anahtarlarınız yalnızca şifreyle kilitli bir kopyada) seçtiğiniz yerlere gider: **bir klasör** (OneDrive, Google Drive veya Dropbox klasörleri de işe yarar), **bir USB anahtar** (takıldığında kopyalanır) veya **WebDAV / Nextcloud** (yazdığınız bir adres; yalnızca İnternet açıkken). **Her değişiklikte**, **Günde bir kez** veya **Yalnızca ben bastığımda**; her yerdeki son 10 kopya tutulur ve her kopya ayrıca `C:\Users\<you>\aGolden\aGoldenSpecs\Backups` içinde tutulur. **Şifreyle kilitle**: kopya şifrelenir (scrypt ile şifrenizden üretilen bir anahtarla AES-256-GCM); şifre kurtarılamaz. **Karşılaştır**, bir kopyanın neyi değiştireceğini gösterir ve **Geri getir** onu geri yükler (şu anki durumun bir kopyası önce yapılır). Her kopya, cihazı uydurma bir etiketle (örneğin *PC 4F2A*) adlandırır, asla PC'nizin adıyla değil.
- **Ayarlar → Günlükler (Windows ve Linux):** uygulama, yalnızca bu bilgisayarda kendi hatalarının kısa bir listesini tutar (`Settings\logs\errors.txt`, en fazla 512 KB, bir eski dosya tutulur; Sıfırla onu boşaltır). Hiçbir şey gönderilmez. **Günlüklerimi dışa aktar**, önce kişisel ayrıntılar çıkarılarak (kullanıcı adınız, bu bilgisayarın adı, ana klasörünüz, e-posta ve internet adresleri, anahtarlar) bir kopya kaydeder ve kaydetmeden önce gösterir.
- **Geniş pencerede ayarlar:** her grup bir karttır, 2 veya 3 sütunda, üstte tek bir arama ile (yakın eşleşmeleri de bulur) ve altta Güncellemeler ve Tehlike bölgesi. **Uygulamanın nerede olduğu**, .exe'yi (AppImage) **Göster** ve **Taşı…** ile gösterir.
- **Dokunmatik ekranlar:** sekmeleri değiştirmek için sola veya sağa kaydırın. Bir resim önizlemesi, bastığınızda daha büyük açılır.
- **Seri numarası yok, MAC adresi yok, IP adresi yok, Wi-Fi adı yok:** asla toplanmazlar. Hızını Windows raporlamayan bir ağ adaptörü, uydurma bir sayı yerine **Bilinmiyor** gösterir.
- **Bir raporu tek başına kaydet (isteğe bağlı, kapalı):** bir şey değiştiğinde yeni bir rapor kaydeder. Kapalı: raporlar yalnızca Kaydet'e bastığınızda kaydedilir.
- **Güncellemeler:** *Güncellemeleri kontrol et* (üstte ve Ayarlar → Güncellemeler'de; Android: aşağı çekin), her adımı içeren bir ekran açar; yalnızca Güncelle'ye bastığınızda yüklenir. *Uygulama açıldığında güncellemeleri kontrol et* isteğe bağlıdır. *Güncellemeleri kontrol et'e bastığımda hemen yükle* (Ayarlar → Güncellemeler, kapalı), başlattığınız bir kontrolün bulduğu bir sürümü yükler.
- **Görünümünüz:** Açık, Koyu ve AMOLED temaları, metin boyutu, hareket, sistem tepsisi seçenekleri ve *Windows ile başlat* (Linux: *Giriş yaptığımda başlat*), hepsi kapalı. Linux'ta tepsi simgesi AppIndicator desteğine ihtiyaç duyar (GNOME'da bir eklenti).

**Her şey kapalı başlar.** Ayarlar'daki her anahtar, uygulamayı ilk açtığınızda kapalıdır (İnternet de dahil, AI ise Off konumundadır) ve İnternet'i açıp bir şeye basmadığınızda (veya *Güncelleme kontrol et*'e basmadığınızda) uygulama çevrimiçi olmaz. Tema, siz bir seçim yapana kadar cihazınızın açık / koyu ayarını takip eder.

## İndir ve çalıştır

### Windows 10 / 11 (64-bit)
1. [En son sürüm](https://github.com/SirGoldenTaco/agoldenspecs-public/releases/latest) adresinden **`aGoldenSpecs.exe`** dosyasını indirin.
2. Çalıştırın. Kurulacak bir şey yok.
3. Dosya kod imzalı değil (bu her yıl para maliyeti gerektirir), bu nedenle Windows *"Windows bilgisayarınızı korudu"* mesajını gösterebilir: **Daha fazla bilgi → Yine de çalıştır** seçeneğine tıklayın. Dosyanın gerçekten bu koddan derlendiğinden emin olmak için [Kendiniz kontrol edin](#checking-it-yourself) bölümüne bakın.

### Linux (64-bit)
1. [En son sürüm](https://github.com/SirGoldenTaco/agoldenspecs-public/releases/latest) adresinden **`aGoldenSpecs.AppImage`** dosyasını indirin.
2. Çalıştırılabilir hale getirin: sağ tıklayın → Özellikler → *Dosyayı program olarak çalıştırmaya izin ver*, veya `chmod +x aGoldenSpecs.AppImage` komutunu çalıştırın.
3. Dosyayı açın. Kurulum gerektirmez, yönetici yetkisi istemez. Açmıyorsa, nedenini görmek için terminalden başlatın; bazı sistemlerde AppImage dosyaları için FUSE 2 gereklidir (Ubuntu 24.04 veya daha yeni: `sudo apt install libfuse2t64`).

### Android 10 veya üzeri (telefonlar, tabletler, TV'ler)
1. Telefonunuzda [en son sürüm](https://github.com/SirGoldenTaco/agoldenspecs-public/releases/latest) üzerinden **`aGoldenSpecs.apk`** dosyasını indirin.
2. Açın ve Android sorduğunda tarayıcınızın uygulama kurmasına izin verin.
3. Kurun. Güncellemeler yalnızca bu repodan gelir.

Veya her aGolden uygulamasını kuran ve güncelleyen [aGoldenHub](https://github.com/SirGoldenTaco/agoldenhub-public) üzerinden kurabilirsiniz.

.exe ve AppImage, koyduğunuz herhangi bir klasörden çalışır ve istediğiniz zaman taşıyabilirsiniz: uygulamanın sakladığı şeyler
kendi klasöründedir (bkz. [Nerede saklar](#where-it-keeps-things)), asla yanındaki klasörde değil.

## Verilerini nerede tutar

- **Windows:** uygulamanın sakladığı her şey, kendi Windows hesabınızın tek bir klasöründe bulunur: `C:\Users\<you>\aGolden\aGoldenSpecs`:
  `Settings` (ayarları, pencere konumu, eklerseniz anahtarlarınız, kaydettiğiniz derlemeler ve girdiğiniz kısımlar, Checks için günde bir tarama (en yeni 30, yalnızca kısımlar), kontrol ettiğiniz oyunlar, hız testleriniz (en yeni 100) ve *Fetch again* düğmesine basarsanız parça listesi, kendi hatalarını içeren `logs`), `Files` (kaydettiğiniz raporlar, başka bir klasör seçmediyseniz), `Backups` (yalnızca Backup kullanıyorsanız) ve uygulama bir yardımcı programa ihtiyaç duyarsa `bin` (her başlatmadan önce SHA-256 ile kontrol edilir; geçici bir klasörden hiçbir şey çalıştırılmaz). Bunu yalnızca kendi hesabınız açabilir, bu nedenle paylaşılan bir PC'deki her hesabın kendine ait olanı vardır.
- **Linux:** aynı şey, `~/aGolden/aGoldenSpecs` içinde.
- **Android:** ayarlar ve anahtarlar uygulamanın içinde kalır; kaydettiğiniz dosyalar `Documents/aGoldenApps/aGoldenSpecs` konumuna gider (eski klasörler bir kez oraya taşınır; Android'in taşımasına izin vermediği bir dosya olduğu yerde kalır).
- **.exe (veya AppImage) herhangi bir klasörde durabilir** ve istediğiniz zaman taşıyabilirsiniz: hiçbir şey konumuna bağlı değildir. Kendiliğinden asla taşınmaz.
- **Daha önceki bir sürümden geliyorsanız:** ayarları bir kez `%APPDATA%\aGoldenSpecs` (Linux `~/.config/aGoldenSpecs`) konumundan buraya taşınır;
  eski klasör yalnızca kopya kontrol edildikten sonra kaldırılır. Daha önceki bir sürümün kullandığı ve hâlâ dosyalar içeren bir dosya klasörü kullanılmaya devam eder (hiçbir şey kendiliğinden taşınmaz).
- **Anahtarlar ve şifreler (yapay zekâ anahtarlarınız ve WebDAV ile Backup şifreleri) şifreli olarak saklanır:** Windows'ta hesabınız için Windows'un kendi koruması (DPAPI) ile, Linux'ta sistem anahtarlığında (anahtarlık yoksa: yalnızca uygulama çalışırken, bu yüzden bir sonraki seferde yeniden girmeniz gerekir), Android'de Android Keystore'da.
  Daha önceki bir sürümün düz metin olarak sakladığı bir anahtar, ilk okunduğunda şifrelenir.

**Ayarlar → Dosyaların kaydedildiği yer → Değiştir…** başka bir klasör seçer; **Varsayılanı kullan** geri döner. Değiştirdiğinizde, uygulama zaten kaydedilenlerin taşınıp taşınmayacağını sorar: seçtiğiniz bir klasörden hiçbir şey taşınmaz (yalnızca kendi Files klasöründen); o klasördeki diğer her şey kalır ve kendi dosyaları yoksa hiçbir şey sorulmaz. Ayarlar → **Bu uygulamanın klasörü** → **Aç**, uygulamanın kendisinin nerede olduğunu gösterir.

## Bilgisayarınızda nelere dokunur

### Windows
| | |
|---|---|
| **Okur** | Donanım ve Windows bilgilerini, açık kaynaklı `systeminformation` kütüphanesi aracılığıyla (örneğin WMI ile Windows'un kendisine sorarak) okur. Hiçbir şey değiştirilmez. Özellikler ekranı **Şu an**ı gösterirken, işlemci, bellek ve sistem sürücüsü yükü her 3 saniyede bir güncellenir. |
| **Çalıştırır** | Yalnızca **Şu an** ekranındaki grafik göstergesi için ve yalnızca bir NVIDIA kartı varsa: o ekran açıkken kartın ne kadar meşgul olduğunu okumak için her 3 saniyede bir `nvidia-smi` (sürücüsüyle birlikte kurulan NVIDIA'ın kendi aracı) çalıştırılır. Pencere açılmaz, hiçbir şey değiştirilmez; bu araç yoksa gösterge bilinemiyor olduğunu belirtir. |
| **aGoldenHub'dan Notlar** | Uygulama çalışırken, kendi `Ayarlar` klasöründeki iki küçük not dosyasını yaklaşık saniyede iki kez kontrol eder: `quit.txt`, [aGoldenHub](https://github.com/SirGoldenTaco/agoldenhub-public) uygulamanın güncellenmeden, kaldırılmadan veya kapatılmadan önce bıraktığı veya bu uygulamanın ikinci bir kopyasında **Zorla kapat** seçeneğini seçtiğinizde bıraktığı (açık kopya o zaman normal yoldan kapanır) ve `raise.txt`, aGoldenHub'da zaten açıkken orada uygulamaya tıkladığınızda bıraktığı (ön plana gelir). Uygulama notu siler ve içinden hiçbir şey okumaz; başlangıçta kalan bir notu da siler. Hiçbir şey çevrimiçi gitmez. |
| **Yazar** | `C:\Users\<you>\aGolden\aGoldenSpecs\Files` (kaydettiğiniz raporlar) ve `C:\Users\<you>\aGolden\aGoldenSpecs\Settings` (ayarlar, pencere konumu, eklerseniz anahtarlarınız, şifreli, kaydedilen derlemeler, yazılan kısımlar, Kontroller için günde bir tarama, kontrol edilen oyunlar, hız testleri). Yalnızca Yedekleme açıksa: `C:\Users\<you>\aGolden\aGoldenSpecs\Backups` içindeki kopyaları ve seçtiğiniz klasörde veya USB bellekteki kopyaları. |
| **Başlat menüsü girdisi** | Uygulama ilk kez bir bildirim gösterdiğinde Windows'ta onun için bir girdi oluşur. Uygulama her açılışta bu girdinin (ve görev çubuğuna sabitlenmiş kopyasının) sakladığınız `.exe` dosyasını açtığını denetler; böylece simgesi ve girdi güncellemeden sonra da çalışır. Başlat menüsünde başka hiçbir şeye dokunulmaz. |
| **Windows'taki Değişiklikler** | Yalnızca *Windows ile başlat* seçeneğini açarsanız: kullanıcı başlangıç listenizde bir giriş (Görev Yöneticisi → Başlangıç uygulamaları), kapatınca kaldırılır. |
| **Yönetici yetkileri** | Asla istenmez. |

### Linux
| | |
|---|---|
| **Reads** | Donanım ve sistem bilgileri, açık kaynaklı `systeminformation` kütüphanesi aracılığıyla (bu kütüphane, `/proc`, `/sys` ve `lsblk` gibi Linux'un kendi dosyalarını ve araçlarını okur). Hiçbir şey değiştirilmez. Birkaç ayrıntı (bellek modülleri, anakart ve BIOS) yalnızca sistem yöneticisi tarafından okunabilir, bu nedenle eksik olabilir; uygulama asla yönetici yetkisi istemez. **Şu anda** gösterildiği sürece yükü her 3 saniyede bir okur ve bir NVIDIA kartın varsa (Windows'taki gibi) grafik göstergesi için `nvidia-smi` çalıştırır. |
| **Writes** | `~/aGolden/aGoldenSpecs/Settings` (ayarlar, pencere konumu, eklerseniz anahtarlarınız, şifrelenmiş, kaydedilen derlemeler, yazılan parçalar, Checks için günde bir tarama, kontrol edilen oyunlar, hız testleri) ve `~/aGolden/aGoldenSpecs/Files` (kaydettiğiniz raporlar). Yalnızca Yedekleme açıksa: `~/aGolden/aGoldenSpecs/Backups` içindeki kopyaları ve seçtiğiniz klasörde veya USB anahtarında. Seçtiğiniz bir güncelleme yüklenirken: yeni `.AppImage`, çalıştırdığınızın yanına indirilir ve üzerine yeniden adlandırılır. |
| **Changes to your system** | Yalnızca *Start when I sign in* seçeneğini açarsanız: `~/.config/autostart` içindeki bir dosya, kapattığınızda kaldırılır. |
| **Administrator rights** | Asla istenmez. |

### Android
| | |
|---|---|
| **Reads** | Android donanım ve sistem bilgilerini okur. |
| **Writes** | `Documents/aGoldenApps/aGoldenSpecs` (kaydettiğiniz raporlar) ve kendi özel depolama alanına yazar. Yalnızca Yedekleme açıkken: ayarlarının kopyaları seçtiğiniz klasörde. |
| **Permissions** | İnternet; Wi-Fi durumu (Wi-Fi adaptörünün ayrıntıları); kendi güncellemelerini yükleme (Android sorar). |
| **Kök (isteğe bağlı)** | Yalnızca izin verirseniz: Android'in yalnızca kök yetkisi olanlara gösterdiği ayrıntıları (depolama bölümü boyutları gibi) ekler, `cat` / `blockdev` ile okunur. Hiçbir şey değiştirilmez. |

## İnternet üzerinden ne gönderir

**Kendi başına:** hiçbir şey. **İnternet** (Ayarlar → AI/İnternet) kapalı başlar: açana kadar *Yeniden al*, *Bu oyunu çalıştırabilir mi?*, *Hız testi*, WebDAV yedekleri ve çevrimiçi yapay zeka seçenekleri internete çıkmaz. Güncellemelerin kendi anahtarları vardır: yalnızca *Güncellemeleri kontrol et* düğmesine bastığınızda (Windows ve Linux; veya Android'de aşağı çektiğinizde) güncelleme kontrolü yapar ya da *Uygulama açıldığında güncellemeleri kontrol et* seçeneğini açtıysanız her açılışta yapar. Kendi kendine asla kurulum yapmaz: *Güncellemeleri kontrol et'e bastığımda hemen kur* seçeneğini açmadığınız sürece (o zaman başlattığınız bir kontrol, bulduğunu kurar) Güncelle düğmesine siz basarsınız.

- **Windows'ta,** yerleşik yazım denetimi kapalıdır, bu yüzden uygulama açıldığında yazım sözlüğü indirilmez.

Diğer her şey yalnızca özelliği kullandığınızda gerçekleşir:

- **Güncelleme kontrolleri:** Windows ve Linux, `github.com` adresine sorar: bu repodaki "en yeni sürüm" adresinin işaret ettiği yeri (yani en yeni sürümü) ve Güncelle düğmesine bastığınızda dosyanın düz indirme bağlantısını. Android, bu repodaki en yeni sürüm için `api.github.com` adresine sorar. Windows ve Linux'ta GitHub, bunların hiçbirini saatlik sınırına dahil etmez; eğer bir gün "çok fazla" derse, uygulama size tekrar denemek için zamanı söyler.
- **✨ Açıkla (isteğe bağlı, yapay zeka Kapalı başlar):** raporu metin olarak (seri numaraları veya MAC adresleri olmadan) seçtiğiniz yapay zekaya gönderir: `api.anthropic.com` (Claude, anahtarınız), `openrouter.ai` (OpenRouter, anahtarınız), yazdığınız adres (Diğer hizmet, anahtarınız) veya `127.0.0.1:11434` (bu bilgisayardaki Ollama: hiçbir şey dışarı çıkmaz).
- **Yeniden al (Derleme editörü, Karşılaştır, Sıralama; İnternet açık):** bu repodaki `web/parts.js` dosyasından en yeni parça listesini `raw.githubusercontent.com` adresinden indirir. Bilgisayarınızla ilgili hiçbir şey gönderilmez.
- **Bu oyunu çalıştırabilir mi? (Kontroller; İnternet açık):** **Kontrol et** düğmesine bastığınızda, yazdığınız ad Steam mağazasının aramasına (`store.steampowered.com`) gider, ardından o oyunun gereksinimleri mağazadaki detaylarından okunur. Bilgisayarınızla ilgili hiçbir şey gönderilmez: karşılaştırma uygulamada yapılır.
- **Hız testi (İnternet açık):** **Testi başlat**'a bastığınızda uygulama, Cloudflare'in hız testi sunucularıyla (`speed.cloudflare.com`) hiçbir anlamı olmayan test verileri indirir ve yükler: en çok 40 MB (Küçük), 260 MB (Normal) veya 650 MB (Uzun). Cloudflare, açtığınız her site gibi internet adresinizi görür; uygulama cihazınız hakkında hiçbir şey eklemez. Adresinizi, sağlayıcınızı veya bulunduğunuz yeri asla okumaz, saklamaz ya da paylaşmaz. **Durdur** testi hemen bitirir.
- **WebDAV / Nextcloud'a yedekle (isteğe bağlı, kapalı):** her kopya, yalnızca İnternet açıkken, yazdığınız adrese, kullanıcı adınız ve şifrenizle gider.
- **Ara ↗:** yalnızca üzerine tıkladığınızda, tarayıcınızda `duckduckgo.com` adresini veya parça üreticisinin web sitesini açar.

- **aGoldenHub kartı ve çubuğu** (Ayarlar → aGoldenHub): kart, diğer halka açık aGolden uygulamalarından birini,
  [aGoldenHub](https://github.com/SirGoldenTaco/agoldenhub-public) bağlantısıyla birlikte gösterir; **aGoldenHub çubuğunu uygulamanın altında göster** (ilk olarak kapalı) bunlar arasında gezinmenizi sağlayan bir çubuk ekler. İkisi de
  düz bağlantılardır: birine tıklayana kadar hiçbir şey yüklenmez veya gönderilmez.

Bu, koddaki adreslerin tam listesi. Hesap, reklam, analitik veya günlük sunucusu yok. Eklerseniz bir yapay zeka anahtarı, cihazınızda kalır ve yalnızca ait olduğu servise gider (Claude ile her yanıt, kendi Claude Console hesabınızda birkaç sent tutar).

## Açılır pencereler ve komut pencereleri

Her soru ve mesaj, kendi görünümüne sahip olan uygulamanın kendi açılır penceresidir. Bir komut penceresi yalnızca iki durumda gösterilir ve uygulama içi bir açılır pencere, ne yaptığını belirterek bunu önceden bildirir: bir güncelleme yüklenirken (**Güncelle v…'ye**, **Zorla güncelle** veya **Güncellemeleri kontrol ettiğimde hemen yükle**: Windows'un kendi komut istemcisi uygulamanın kapanmasını bekler, yeni sürümü eski .exe'nin yerine koyar, uygulamayı yeniden açar ve kendini kapatır) ve Tehlike bölgesindeki **Uygulamayı sıfırla** / **Kaldır** için (işlem, uygulama kapandıktan sonra tamamlanır).

**Zorla kapat** (zaten açık bir kopya varken ikinci bir kopya açtığınızda sunulur): açık kopya yönetici olarak çalışıyorsa ve Windows kapatmayı reddediyorsa, bir açılır pencere bunu bildirir ve önce sorar. Yalnızca **Evet** seçildikten sonra uygulama, Windows PowerShell'i bir kez, penceresiz olarak başlatır, Windows'tan yönetici hakları ister (Windows kendi sorusunu gösterir) ve o kopyayı kapatır; başka hiçbir şey çalıştırılmaz. **Hayır** her şeyi olduğu gibi bırakır.

**Çıkış yapılsın mı?** sorusu (**Çıkıştan önce sor** açıyken gösterilir) bir **Bir daha sorma** kutusu içerir: bu kutuyu işaretleyip **Çıkış**'a bastığınızda **Çıkıştan önce sor** kapatılır ve Ayarlar bunu yeniden açar. Başka hiçbir açılır pencerede böyle bir kutu yoktur; Tehlike bölgesi ve dosyaları taşıyan veya silen her şey her seferinde sorar.

## Kendiniz doğrulayın

- **Kod:** Uygulamanın çalıştırdığı her şey bu repoda (`desktop/` ve `web/` Windows ve Linux için, `android/` Android için).
- **GitHub tarafından derlendi:** Her sürüm, bu koddan GitHub Actions tarafından ([`.github/workflows/build.yml`](.github/workflows/build.yml)) oluşturulur; GitHub'ın kendi makinelerinde çalışır ve hiçbir şey elle yüklenmez. Her sürüm, commit'i adlandırır ve tam derlemeye bağlantı verir.
- **İmzalı beyanlar:** GitHub, hangi derlemenin hangi dosyayı oluşturduğunun kaydını imzalar. [GitHub CLI](https://cli.github.com) ile:

  ```
  gh attestation verify aGoldenSpecs.exe -R SirGoldenTaco/agoldenspecs-public
  gh attestation verify aGoldenSpecs.apk -R SirGoldenTaco/agoldenspecs-public
  gh attestation verify aGoldenSpecs.AppImage -R SirGoldenTaco/agoldenspecs-public
  ```

- **SHA-256 and VirusTotal:** her sürüm, her dosyanın SHA-256 değerini listeler ve VirusTotal taramasına bağlantı verir (yaklaşık 70 antivirüs motoru).
- **Log sunucusu yok:** uygulamanın log veya rapor göndermek için bir adresi yoktur.
- **The Android signing key** yalnızca aGolden public editions sürümlerine aittir; sertifikası hiçbir kişiyi isimlendirmez (`CN=aGolden public edition`).
- **Build it yourself:** repoyu fork'la ve *Build apps* iş akışını çalıştır veya bilgisayarında:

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

> ⚠️ **Uygulamayı sıfırla** ve **Kaldır** işlemleri geri alınamaz: ayarlarını, anahtarlarınızı, kaydedilmiş derlemeleri, hız testlerini, saklanan taramaları ve hata günlüğünü siler. Aşağıdaki kutuyu işaretlememeniz koşuluyla **kaydettiğiniz dosyalar kalır**; yedeklemelerin kopyaları da (`Backups` ve seçtiğiniz konumlar) kalır: bunları istemiyorsanız kendiniz silin.

**Uygulamadan:** Ayarlar → **Tehlike bölgesi** (koyu kırmızı, açana kadar katlı). Bir düğmeye 3 kez basın, ardından uygulama
bir kez daha sorar ve tam olarak neyin gideceğini neyin kalacağını gösterir; Evet demeniz dışında hiçbir şey olmaz.

- **Uygulamayı sıfırla**, `Settings` klasörünü boşaltır ve tekrar açar.
- **Kaldır**, `Settings` ve `bin` klasörlerini, kısayollarını ve Windows ile başlatma özelliğini (Linux: oturum açarken) kaldırır, ardından
  .exe dosyasının nerede olduğunu söyler (yalnızca uygulama klasörünün içindeyse o da silinir; değilse kendiniz silin).
  **Kaydettiğiniz Raporlar kalır**, **Kaydettiğim dosyaları da sil (N dosya, X MB)** kutusunu işaretlememeniz koşuluyla (başlangıçta işaretli değildir).
  Kendi seçtiğiniz bir klasör her zaman kalır. Uygulama klasörü yalnızca içinde hiçbir şey kalmadıysa gider.

**Manuel olarak:**

**Windows:** Kapatın (görev çubuğu simgesinden de) ve `aGoldenSpecs.exe` dosyasını nereye koyduysanız oradan silin, ardından `C:\Users\<you>\aGolden\aGoldenSpecs`
( `Files` klasörü kaydettiğiniz şeyleri içerir: istiyorsanız saklayın). *Windows ile başlat* seçeneğini açtıysanız, önce kapatın.

**Linux:** Kapatın (görev çubuğu simgesinden de) ve `aGoldenSpecs.AppImage` dosyasını silin, ardından `~/aGolden/aGoldenSpecs`. *Oturum açtığımda başlat* seçeneğini açtıysanız,
önce kapatın (veya `~/.config/autostart` içindeki dosyasını silin). Sistem anahtarlığınızda saklanan bir anahtar, masaüstünüzün anahtarlık uygulamasıyla
kaldırana kadar orada kalır.

**Android:** Ayarlar → Tehlike bölgesi → **Kaldır** (aynı kutuyla: işaretlendiğinde,
`Documents/aGoldenApps/aGoldenSpecs` içindeki kaydettiğiniz dosyalar, ardından Android'in kendi kaldırma işlemini iptal etseniz bile hemen silinir) veya herhangi bir
uygulama gibi kaldırın (simgesine uzun basın → Kaldır): ayarları ve anahtarları onunla gider;
`Documents/aGoldenApps/aGoldenSpecs` içinde kaydettiğiniz dosyalar kalır.

## Notlar

- Windows 10 / 11 (64-bit), Linux (64-bit), Android 10 veya daha yeni, Android TV / Google TV.
- Bazı detaylar, donanımın bildirdiği bilgilere bağlıdır (dizüstü bilgisayarlar, sanal makineler ve TV'ler daha az bilgi bildirir).
- Bir hobi projesidir, olduğu gibi sağlanmakta olup garanti verilmemektedir.
- Bir hata mı buldunuz? [Bir sorun açın](../../issues/new/choose) (kişisel bilgileri içerisine dahil etmeyin). Bir güvenlik sorunu mu var? [SECURITY.md](.github/SECURITY.md) dosyasına bakın. Uygulamada: **Ayarlar → Fikir öner veya hata bildir** (bu sayfayı açar; uygulamanın kendisi hiçbir şey göndermez).

## Neler değişti

[CHANGELOG.md](CHANGELOG.md) dosyasına bakın. Her sürüm, bir önceki sürümden bu yana değiştirilen dosyaları da listeler ve satır satır karşılaştırma bağlantısı içerir.

## Lisans

[MIT](LICENSE).

## Hakkında

Çalıştığı cihazın (Windows ve Linux PC'ler, Android telefonlar, tabletler ve TV'ler) bir özellik raporu, bir resim ve bir metin dosyası olarak kaydedilir. Hesap yok, takip yok.
