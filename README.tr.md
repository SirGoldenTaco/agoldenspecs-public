<!-- source-sha256: 241ed2a3ad5c9da6d14244a5ca019924191cb110039c06ab3346427b584075ef -->
> Bu sayfa makine çevirisidir ve hatalar içerebilir. Esas alınan sayfa İngilizce olandır: [README.md](README.md).

# aGoldenSpecs

Çalıştığı cihazın – Windows ve Linux PC'ler, Android telefonlar ve tabletler, ve Android TV / Google TV – özelliklerinin bir raporu.

Ücretsiz ve açık kaynaklıdır. İndirmeler, bu depodaki koddan GitHub tarafından oluşturulmuştur ve bunu kendiniz doğrulayabilirsiniz (bkz. [Kendiniz Doğrulama](#checking-it-yourself)).

## Diller

[English](README.md) · [Français](README.fr.md) · [Español](README.es.md) · [Deutsch](README.de.md) · [Português (Brasil)](README.pt-BR.md) · [Italiano](README.it.md) · [Nederlands](README.nl.md) · [Polski](README.pl.md) · [Русский](README.ru.md) · [Українська](README.uk.md) · [Türkçe](README.tr.md) · [日本語](README.ja.md) · [한국어](README.ko.md) · [简体中文](README.zh-CN.md) · [繁體中文](README.zh-TW.md)

aGolden, şu dillerde kullanılabilir: İngilizce, Fransızca, İspanyolca, Almanca, Brezilya Portekizcesi, İtalyanca, Felemenkçe, Lehçe, Rusça,
Ukraynaca, Türkçe, Japonca, Korece, Basitleştirilmiş Çince ve Geleneksel Çince. Fransızca elle yazıldı; diğerleri yapay zeka modelleriyle (yerel bir model ve 2.0'da yeni olan satırlar için Claude) çevrildi ve ardından
kontrol edildi: birkaç satır biraz sert okunabilir. Düzeltmeler bekliyoruz (bir sorun açın).

The app opens in your device's language if available, otherwise in English. **Settings → Language** ile istediğiniz zaman değiştirebilirsiniz: katlanabilir bir menü, bir arama kutusu ve her dil kendi adıyla yazılı. Tüm metinler uygulamanın içinde bulunur (`web/lang/`): hiçbir şey çevrimiçi çevrilmez ve hiçbir şey indirilmez. Ekrandaki rapor, hem resimler hem de .txt raporu dili takip eder (başlıklar, etiketler ve değerler; model adları aynı kalır). Android'de, birkaç parçadan oluşan bazı değerler hala İngilizce görünebilir.

## Özel Teşekkürler

- **Leyley** ([@blankedblaze-a11y](https://github.com/blankedblaze-a11y)): insan beyni, testler ve fikirler
- **ryuuko-kryoto** ([@ryuuko-kryoto](https://github.com/ryuuko-kryoto)): insan beyni, testler ve fikirler
- **licorecoil** ([@licorecoil](https://github.com/licorecoil)): insan beyni, testler ve fikirler
- **paranoid.K** ([@ParanoidKryoTo](https://github.com/ParanoidKryoTo)): insan beyni, testler ve fikirler

## Önizleme

<table>
<tr><td align="center" valign="top"><a href="docs/screenshots/specs-specs-dark.png"><img src="docs/screenshots/specs-specs-dark.png" width="420" alt="Özellikler ekranı"></a><br><b>Özellikler ekranı</b></td><td align="center" valign="top"><a href="docs/screenshots/specs-build-dark.png"><img src="docs/screenshots/specs-build-dark.png" width="420" alt="Sistem düzenleyici"></a><br><b>Sistem düzenleyici</b></td></tr>
<tr><td align="center" valign="top"><a href="docs/screenshots/specs-specs-light.png"><img src="docs/screenshots/specs-specs-light.png" width="420" alt="Son derece detaylı (açık)"></a><br><b>Son derece detaylı (açık)</b></td><td align="center" valign="top"><a href="docs/screenshots/specs-settings-dark.png"><img src="docs/screenshots/specs-settings-dark.png" width="420" alt="Ayarlar"></a><br><b>Ayarlar</b></td></tr>
<tr><td align="center" valign="top" colspan="2"><a href="docs/screenshots/specs-phone-amoled.png"><img src="docs/screenshots/specs-phone-amoled.png" width="220" alt="Telefon görünümü (AMOLED)"></a><br><b>Telefon görünümü (AMOLED)</b></td></tr>
</table>

<sub>Ekran görüntüleri, uydurma bir PC ve uydurma bir telefonla (gerçek parça adları, kimsenin cihazı değil) uygulamanın kendi ekranlarını göstermektedir: içlerindeki hiçbir şey gerçek bir bilgisayardan okunmadı. Telefon resmi, aynı sayfanın telefon boyutundaki halidir.</sub>

## İlk Başlatma

Uygulamayı ilk açtığınızda (ve bir güncellemeden sonra bir kez), kısa bir **Başlangıç Ayarı** her ayarı size sunar. Değiştirmediğiniz sürece hiçbir şey değişmez; **Her şeyi koru ve başla** her şeyi olduğu gibi bırakır ve Ayarlar → Başlangıç Ayarı → **Başlangıç Ayarını Tekrar Çalıştır** tekrar gösterir. Bilgisayarda adımlar, üstte bir yol boyunca dizilmiş simgelerdir (herhangi birine tıklayarak o adıma atlayabilirsiniz), her adım değiştirdiklerinizi **Geri al** ile birlikte gösterir ve Geri ile İleri hep görünür kalır. Tablette tek bir hızlı gözden geçirme ekranıdır, telefonda ise her ekranda bir grup. **Çıkışta Onayla** (Ayarlar, kapalı) X ve Çıkış'ın önce sormasını sağlar.

## Ne İşe Yarar

- **Özellikler ekranı:** cihazınız, ana parçaları ve genel bir puanla birlikte bir afiş olarak; geniş bir bilgisayar penceresinde ayrıca **Şu anda** (işlemcinin, ekran kartının ve belleğin ne kadar meşgul olduğu ve sistem sürücüsünün ne kadar dolu olduğu; ekran açıkken bu bilgisayardan her 3 saniyede bir okunur) ve her ana parça için puanıyla birlikte bir kart.
- **Dört seviye:** Minimal, Genel, Detaylı ve Çok Detaylı.
- **Her parça için bir kart:** sistem, işlemci, grafik, bellek, anakart, sürücüler, ekranlar, ağ, ses, pil, kameralar, işletim sistemi…
- **Dört sekme daha (Windows ve Linux):**
  - **Sistem düzenleyici:** parçalarınız solda; birini seçin ve tam listeden başka birini seçin (arama, sıralama, **Yalnızca uyanlar**); düzenlenen PC'nin oyunlar, iş ve günlük kullanım için alacağı puanı, **Satın almadan önce** kontrollerini (soket ve anakart, bellek türü, güç kaynağı, kartın kasanıza göre uzunluğu, kartı yavaşlatacak bir işlemci) ve 12 oyun için bir fps tahminini görün. Windows güç kaynağını, kasayı veya soğutucuyu okuyamaz, bu yüzden bunları bir kez girersiniz. **Sistem olarak kaydet**, **Paylaşım kodunu al**, **PC'mle karşılaştır**, **PC'me sıfırla**.
  - **Karşılaştır:** kaydettiğiniz sistemler (yeniden adlandırma, kaldırma) ve paylaşım kodları. Bir kod (örneğin `AGS1-0400-800N-…`) yalnızca parçaları içerir: ad yok, seri numarası yok. İki puan yan yana, parça parça ve kullanıma göre.
  - **Sıralama:** PC'nizin 5.000 tipik PC arasındaki yeri; arama ve filtrelerle, en zayıf parçanız ve bir değişikliğin sizi nereye taşıyacağıyla birlikte. Tipik PC'ler, her parçanın ne kadar yaygın olduğuna göre oluşturulur (uygulamanın içinde saklanan Steam Hardware Survey payları): gerçek kişilerin PC'leri değildir.
  - **Kontroller:** uyarılar (dolmakta olan sürücüler, sürücü sağlığı, anma hızının altında çalışan bellek veya tek bir bellek modülü, eski bir BIOS, sabit diskler, pil yıpranması), **Hâlâ neler takılabilir** (bellek yuvaları, sürücüler, ekranlar, USB, güç), önceki bir taramadan **beri değişenler** (günde bir tarama saklanır, en yeni 30 tanesi) ve **Bu oyunu çalıştırabilir mi?** (bkz. *İnternet Üzerinden Ne Gönderir*).
  - Puanlar, uygulamanın içindeki bir parça listesinden gelir (`web/parts.js`); **Tekrar getir** bu dosyanın en yeni kopyasını bu depodan alır.
- **JPEG + TXT olarak kaydet:** `C:\Users\<you>\aGolden\aGoldenSpecs\Files` (Windows) veya `~/aGolden/aGoldenSpecs/Files` (Linux), ya da seçtiğiniz klasör ( *Nereye kaydeder* bölümüne bakın); Android'de `Documents/aGoldenApps/aGoldenSpecs`: tüm donanımın bir resmi ve aynı listenin metin hali.
- **Hızlı özet resmi:** paylaşmak için tek bir resim. Geniş bir pencerede raporun yanında oturur, tam olarak kaydedileceği gibi, **Resmi kaydet** ve **Resmi kopyala** (sadece tıkladığınızda panoya kopyalar) ile birlikte. Üzerinde dört seviye, dört küçük resim olarak bulunur: seviyeyi seçmek için birine basın. Dar bir pencerede **Hızlı özet resmi** butonu kaydeder. Seçtiğiniz seviyeyi takip eder ve raporun o seviyedeki içeriğini tutar: Minimal yalnızca adıyla altı ana parçayı gösterir; diğer seviyeler her parçayı ve her öğeyi (her sürücü, her ekran) kendi gerçekleriyle gösterir. Hiçbir şey kesilmez veya özetlenmez, bu nedenle resim seviyeyle birlikte büyür. Seviye resmin altına yazılır.
- **Paylaşmaya güvenli:** cihaza verdiğiniz ad (örneğin "Alex'in PC'si") ve Bluetooth cihazlarının adları sayfa, kaydedilen dosyalar, dosya adları ve özet resminden çıkarılır; üretici ve modeli gösterilir. Bunlar, Özellikler ekranında **Kişisel bilgileri göster**'e tıkladığınızda veya **Ayarlar → Gizlilik → Kişisel bilgileri göster (cihaz, kullanıcı ve Bluetooth adları)**'nı açana kadar gizli kalır, başlangıçta kapalıdır.
- **"Şununla oluşturuldu" bağlantısı ekle (isteğe bağlı, kapalı):** Özellikler ekranında bir onay kutusu. İşaretlendiğinde, kaydedilen resim ve metin bu depoya bir bağlantıyla sona erer; işaretlenmediğinde, uygulamanın adını ve sürümünü belirtir ancak herhangi bir bağlantı taşımaz.
- **↗ Ara:** her parçanın yanında: onun için bir arama (üretici biliniyorsa kendi web sitesinde), tarayıcınızda.
- **✨ Açıkla (isteğe bağlı, AI Kapalı olarak başlar):** cihazın nerede iyi ve zayıf olduğu ve öncelikle ne yükseltmeniz gerektiği, seçtiğiniz AI'den.
- **İnternet kapalı başlar.** Ayarlar → AI/İnternet → **İnternet** uygulamayı ilk açtığınızda kapalıdır: siz açana kadar **Tekrar getir** görünmez ve **Bu oyunu çalıştırabilir mi?** *Bu uygulamada internet kapalı* der. Tekrar kapatmak, önce durdurduğu her şeyi listeler. Bundan etkilenmeyen: *Güncellemeleri kontrol et* (Güncellemeler altında kendi anahtarları var).
- **AI Kapalı olarak başlar.** Ayarlar → AI/İnternet → **✨ için kim yanıt verir** **Kapalı** olarak başlar: ✨ düğmesi görünmez ve hiçbir şey asla bir AI'ye gönderilmez. Seçenekler: **Claude** (kendi Claude API anahtarınız), **OpenRouter** (kendi OpenRouter anahtarınız; ücretsiz veya ücretli modeller), **Diğer hizmet** (girdiğiniz herhangi bir OpenAI uyumlu adres ve anahtar) ve **Bu PC'de (Ollama)** (bu bilgisayardaki bir model: hiçbir şey dışarı çıkmaz). İnternet kapalıyken yalnızca Ollama yanıt verebilir.
- **Yedekleme (isteğe bağlı, kapalı, Windows ve Linux):** Ayarlar'ın yanındaki kaydet simgesi. Uygulamanın ayarlarının bir kopyası (anahtarlarınız yalnızca parolayla kilitlenmiş bir kopyada) seçtiğiniz yerlere gider: **bir klasör** (OneDrive, Google Drive veya Dropbox klasörleri de olur), **bir USB bellek** (takıldığında kopyalanır) veya **WebDAV / Nextcloud** (girdiğiniz bir adres; yalnızca İnternet açıkken). **Her değişiklikte**, **Günde bir kez** veya **Yalnızca ben basınca**; her yerde son 10 kopya saklanır ve her kopya ayrıca `C:\Users\<you>\aGolden\aGoldenSpecs\Backups` içinde de saklanır. **Parolayla kilitle**: kopya şifrelenir (AES-256-GCM, parolanızdan scrypt ile üretilen bir anahtarla); parola kurtarılamaz. **Karşılaştır** bir kopyanın neyi değiştireceğini gösterir ve **Geri getir** onu geri yükler (önce şu anki durumun bir kopyası alınır). Her kopya cihazı uydurma bir etiketle (örneğin *PC 4F2A*) adlandırır, asla PC'nizin adıyla değil.
- **Geniş pencerede Ayarlar:** her grup, 2 veya 3 sütun halinde bir karttır; üstte tek bir arama vardır, Güncellemeler ve Tehlike alanı ise altta boydan boya uzanır.
- **Dokunmatik ekranlar:** sekme değiştirmek için sola veya sağa kaydırın.
- **Seri numaraları, MAC adresleri, IP adresleri, Wi-Fi adları yok:** bunlar asla toplanmaz. Windows'un hızını bildirmediği bir ağ bağdaştırıcısı bunun yerine **Bilinmiyor** gösterir.
- **Raporu tek başına kaydet (isteğe bağlı, kapalı):** bir şey değiştiğinde yeni bir rapor kaydeder. Kapalı: raporlar yalnızca Kaydet'e tıkladığınızda kaydedilir.
- **Güncellemeler:** *Güncellemeleri kontrol et* (üstte ve Ayarlar → Güncellemeler'de; Android: aşağı çek) her adımı gösteren bir ekran açar; yalnızca Güncelle'ye tıkladığınızda yüklenir. *Uygulama açıldığında güncellemeleri kontrol et* isteğe bağlıdır. *Güncellemeleri kontrol ettiğimde hemen yükle* (Ayarlar → Güncellemeler, kapalı) başlattığınız bir kontrolün bulduğu bir sürümü yükler.
- **Görünümünüz:** Açık, Koyu ve AMOLED temaları, metin boyutu, sistem tepsisi seçenekleri ve *Windows ile başlat* (Linux: *Oturum açtığımda başlat*), hepsi kapalı. Linux'ta sistem tepsisi simgesi AppIndicator desteği gerektirir (GNOME'da bir uzantı).

**Her şey kapalı başlar.** Ayarlardaki her anahtar, uygulamayı ilk açtığınızda kapalıdır (İnternet de kapalıdır, AI da Kapalı'dadır) ve uygulama siz İnternet'i açıp bir şeye basana (veya *Güncellemeleri kontrol et*'e basana) kadar çevrimiçi olmaz. Tema, bir tane seçene kadar cihazınızın açık/koyu ayarını izler.

## İndirin ve çalıştırın

### Windows 10 / 11 (64-bit)
1. En son sürümü [indirin](https://github.com/SirGoldenTaco/agoldenspecs-public/releases/latest) **`aGoldenSpecs.exe`** dosyasını.
2. Çalıştırın. Kurulum gerektirmez.
3. Dosya kod imzalı değil (her yıl para tutuyor), bu yüzden Windows *"Windows bilgisayarınızı korudu"* uyarısı verebilir*: **Daha fazla bilgi → Yine de çalıştır**'a tıklayın. Dosyanın gerçekten bu koddan oluşturulduğundan emin olmak için [kendiniz kontrol edin](#checking-it-yourself).

### Linux (64-bit)
1. **`aGoldenSpecs.AppImage`** dosyasını [en son sürümden](https://github.com/SirGoldenTaco/agoldenspecs-public/releases/latest) indirin.
2. Çalıştırma izni verin: sağ tıklayın → Özellikler → *Dosyanın program olarak çalışmasına izin ver*, veya `chmod +x aGoldenSpecs.AppImage`.
3. Açın. Kurulum gerektirmez, yönetici hakları gerekmez. Açılmazsa, nedeni görmek için bir terminalden başlatın; bazı sistemlerin AppImage'ler için FUSE 2'ye ihtiyacı vardır (Ubuntu 24.04 veya daha yeni: `sudo apt install libfuse2t64`).

### Android 10 veya daha yeni (telefonlar, tabletler, TV'ler)
1. **`aGoldenSpecs.apk`** dosyasını [en son sürümden](https://github.com/SirGoldenTaco/agoldenspecs-public/releases/latest) telefonunuza indirin.
2. Açın ve Android sorduğunda tarayıcınızın uygulamaları yüklemesine izin verin.
3. Yükleyin. Güncellemeler yalnızca bu depodan gelir.

Veya her aGolden uygulamasını yükleyen ve güncelleyen [aGoldenHub](https://github.com/SirGoldenTaco/agoldenhub-public) üzerinden yükleyin.

.exe ve AppImage, koyduğunuz herhangi bir klasörden çalışır ve istediğiniz zaman taşıyabilirsiniz: uygulamanın sakladığı şeyler kendi
klasöründe (bkz. [Nereye saklar](#where-it-keeps-things)), asla yanında değil.

## Neleri Saklar

- **Windows:** Uygulamanın sakladığı her şey, kendi Windows hesabınızdaki tek bir klasörde bulunur: `C:\Users\<you>\aGolden\aGoldenSpecs`:
  `Settings` (ayarları, pencere konumu, eklerseniz anahtarlarınız, kaydettiğiniz sistemler ve girdiğiniz parçalar, Kontroller için günde bir tarama (en yeni 30, yalnızca parçalar), kontrol ettiğiniz oyunlar ve *Tekrar getir*'e basarsanız parça listesi), `Files` (kaydettiğiniz raporlar, başka bir klasör seçmediğiniz sürece), `Backups` (yalnızca Yedekleme kullanırsanız) ve uygulama yardımcı bir programa ihtiyaç duyarsa `bin` (her başlatmada SHA-256 ile kontrol edilir; hiçbir şey geçici bir klasörden çalıştırılmaz). Sadece hesabınız onu açabilir, bu nedenle paylaşımlı bir bilgisayardaki her hesabın kendi klasörü vardır.
- **Linux:** Aynı şekilde, `~/aGolden/aGoldenSpecs` içinde.
- **Android:** Ayarlar ve anahtarlar uygulama içinde kalır; kaydettiğiniz dosyalar `Documents/aGoldenApps/aGoldenSpecs` konumuna gider (eski klasörler bir kez oraya taşınır; Android'in taşımasına izin vermediği bir dosya olduğu yerde kalır).
- **.exe (veya AppImage) herhangi bir klasörde bulunabilir** ve istediğiniz zaman taşıyabilirsiniz: hiçbir şey bulunduğu yere bağlı değildir. Kendiliğinden hareket etmez.
- **Daha eski bir sürümden geçiş:** Ayarları bir kez `%APPDATA%\aGoldenSpecs` (Linux `~/.config/aGoldenSpecs`) konumundan buraya taşır; eski klasör sadece kopyalama kontrol edildikten sonra kaldırılır. Daha eski bir sürümün hala dosya içerdiği bir dosya klasörü kullanılmaya devam eder (hiçbir şey kendiliğinden hareket etmez).
- **Anahtarlar ve parolalar (AI anahtarlarınız ile WebDAV ve Yedekleme parolaları) şifreli olarak saklanır:** Windows'ta hesabınız için Windows'un kendi korumasıyla (DPAPI), Linux'ta sistem anahtar halkasında (anahtar halkası yoksa: sadece uygulama çalışırken, bu yüzden bir sonraki sefer tekrar girersiniz), Android'de Android Keystore'da. Daha eski bir sürümün düz metin olarak sakladığı anahtar, ilk okunduğunda şifrelenir.

**Ayarlar → Dosyaların kaydedileceği yer → Değiştir…** başka bir klasör seçer; **Varsayılanı kullan** geri döner. Değiştirdiğinizde, uygulama zaten kaydedilmiş olanları taşımak isteyip istemediğinizi sorar: seçtiğiniz bir klasörden hiçbir şey hareket etmez (sadece kendi Dosyalar klasöründen); o klasördeki diğer her şey kalır ve kendi klasörü yoksa hiçbir şey sorulmaz. Ayarlar → **Bu uygulamanın klasörü** → **Aç** uygulamanın kendisinin nerede olduğunu gösterir.

## Bilgisayarınızda Neleri Değiştiriyor

### Windows
| | |
|---|---|
| **Okur** | Donanım ve Windows bilgilerini, açık kaynaklı `systeminformation` kütüphanesi aracılığıyla (WMI ile Windows'a doğrudan sorarak gibi). Hiçbir şey değiştirilmez. Özellikler ekranı **Şu anda**'yı gösterirken, her 3 saniyede bir işlemci, bellek ve sistem sürücüsü yükünü okur. |
| **Çalıştırır** | Yalnızca **Şu anda**'nın grafik göstergesi için ve yalnızca bir NVIDIA kartı varsa: o ekran açıkken, kartın ne kadar meşgul olduğunu okumak için her 3 saniyede bir `nvidia-smi` (NVIDIA'nın sürücüsüyle birlikte yüklenen kendi aracı). Pencere yok, hiçbir şey değiştirilmez; bu araç olmadan gösterge değerin bilinmediğini söyler. |
| **aGoldenHub'dan Notlar** | Uygulama çalışırken, kendi `Settings` klasöründe iki küçük not dosyası ( `quit.txt` ve `raise.txt`) yaklaşık iki saniyede bir kontrol eder: `quit.txt`, [aGoldenHub](https://github.com/SirGoldenTaco/agoldenhub-public) tarafından güncelleme, kaldırma veya uygulamayı kapatmadan önce bırakılır veya siz **Zorla Kapat** seçeneğini seçtiğinizde bu uygulamanın ikinci bir kopyası tarafından bırakılır (açık olan kopya normal şekilde kapanır). `raise.txt` ise, uygulamayı aGoldenHub'dan zaten açıkken tıkladığınızda (öne gelir) bırakılır. Uygulama notu siler ve içinden hiçbir şey okumaz; başlatıldığında da kalan bir notu siler. Hiçbir şey çevrimiçi gitmez. |
| **Yazar** | `C:\Users\<you>\aGolden\aGoldenSpecs\Files` (kaydettiğiniz raporlar) ve `C:\Users\<you>\aGolden\aGoldenSpecs\Settings` (ayarlar, pencere konumu, eklediyseniz anahtarlarınız, şifrelenmiş, kaydedilen sistemler, girilen parçalar, Kontroller için günde bir tarama, kontrol edilen oyunlar). Yalnızca Yedekleme açıkken: kopyaları `C:\Users\<you>\aGolden\aGoldenSpecs\Backups` içinde ve seçtiğiniz klasörde veya USB bellekte. |
| **Windows'ta Değişiklikler** | Yalnızca *Windows ile Başlat* seçeneğini açarsanız: kullanıcı başlatma listesinde bir girdi (Görev Yöneticisi → Başlangıç Uygulamaları), kapatıldığında kaldırılır. |
| **Yönetici Hakları** | Asla istenmez. |

### Linux
| | |
|---|---|
| **Okur** | Donanım ve sistem bilgilerini, açık kaynaklı `systeminformation` kütüphanesi aracılığıyla (ki bu, `/proc`, `/sys` ve `lsblk` gibi Linux'un kendi dosyalarını ve araçlarını okur). Hiçbir şey değiştirilmez. Bazı detaylar (bellek modülleri, anakart ve BIOS) yalnızca sistem yöneticisi tarafından okunabilir, bu yüzden eksik olabilir; uygulama asla yönetici hakları istemez. **Şu anda** gösterildiği sürece yükü her 3 saniyede bir okur ve bir NVIDIA kartında varsa grafik göstergesi için `nvidia-smi` çalıştırır (Windows'taki gibi). |
| **Yazar** | `~/aGolden/aGoldenSpecs/Settings` (ayarlar, pencere konumu, eklerseniz anahtarlarınız, şifrelenmiş, kaydedilen sistemler, girilen parçalar, Kontroller için günde bir tarama, kontrol edilen oyunlar) ve `~/aGolden/aGoldenSpecs/Files` (kaydettiğiniz raporlar). Yalnızca Yedekleme açıkken: kopyaları `~/aGolden/aGoldenSpecs/Backups` içinde ve seçtiğiniz klasörde veya USB bellekte. Seçtiğiniz bir güncelleme sırasında: yeni `.AppImage` çalıştırmakta olduğunuzun yanına indirilir ve onun üzerine yeniden adlandırılır. |
| **Sisteminizdeki değişiklikler** | Yalnızca *Oturum açtığımda başlat* seçeneğini açarsanız: `~/.config/autostart` içindeki bir dosya, kapatıldığında kaldırılır. |
| **Yönetici hakları** | Asla istenmez. |

### Android
| | |
|---|---|
| **Okur** | Android'in donanım ve sistem bilgilerini okur. |
| **Yazar** | `Documents/aGoldenApps/aGoldenSpecs` (kaydettiğiniz raporlar) ve kendi özel depolama alanını. |
| **İzinler** | İnternet; Wi-Fi durumu (Wi-Fi adaptörünün detayları); kendi güncellemelerini yükle (Android sorar). |
| **Root (isteğe bağlı)** | Yalnızca izin verirseniz: Android'in yalnızca root'a gösterdiği detayları ekler (örneğin depolama bölüm boyutları), `cat` / `blockdev` ile okunabilir. Hiçbir şey değiştirilmez. |

## İnternet Üzerinden Ne Gönderir

**Kendi başına:** hiçbir şey. **İnternet** (Ayarlar → AI/İnternet) kapalı başlar: siz açana kadar *Tekrar getir*, *Bu oyunu çalıştırabilir mi?*, WebDAV yedeklemeleri ve çevrimiçi AI seçenekleri internete çıkmaz. Güncellemelerin kendi anahtarları vardır: Sadece *Güncellemeleri Kontrol Et* (Windows ve Linux; veya Android'de aşağı çekme) düğmesine bastığınızda veya uygulamayı açtığınızda *Uygulama açıldığında güncellemeleri kontrol et* seçeneğini etkinleştirdiğinizde güncelleme kontrolü yapar. Kendi kendine yükleme yapmaz: Güncelle düğmesine basarsınız, *Güncellemeleri Kontrol Et* düğmesine bastığımda hemen yükle* seçeneğini etkinleştirmediğiniz sürece (o zaman başlattığınız bir kontrol bulduğu şeyi yükler).

- **Windows'ta,** yerleşik yazım denetleyicisi kapalıdır, bu nedenle uygulama açıldığında herhangi bir yazım sözlüğü indirilmez.

Geri kalan her şey yalnızca özelliği kullandığınızda gerçekleşir:

- **Güncelleme kontrolleri:** Windows ve Linux `github.com`'a sorar: bu deponun "en son sürüm" adresinin işaret ettiği yer (yani en son sürüm) ve Güncelle'ye bastığınızda dosyanın düz indirme bağlantısı. Android, bu deponun en son sürümünü `api.github.com`'a sorar. Windows ve Linux'ta GitHub, ikisini de saatlik sınıra dahil etmez; eğer hiç "çok fazla" derse, uygulama size tekrar denemeniz gereken zamanı söyler.
- **✨ Açıkla (isteğe bağlı, AI Kapalı olarak başlar):** raporu metin olarak (seri numaraları veya MAC adresleri olmadan) seçtiğiniz AI'ye gönderir: `api.anthropic.com` (Claude, anahtarınız), `openrouter.ai` (OpenRouter, anahtarınız), girdiğiniz adres (Diğer hizmet, anahtarınız) veya `127.0.0.1:11434` (bu bilgisayardaki Ollama: hiçbir şey dışarı çıkmaz).
- **Tekrar getir (Sistem düzenleyici, Karşılaştır, Sıralama; İnternet açık):** en yeni parça listesini, bu deponun `web/parts.js` dosyasını, `raw.githubusercontent.com` adresinden indirir. PC'niz hakkında hiçbir şey gönderilmez.
- **Bu oyunu çalıştırabilir mi? (Kontroller; İnternet açık):** **Kontrol et**'e bastığınızda, girdiğiniz ad Steam mağazasının aramasına (`store.steampowered.com`) gider, ardından o oyunun gereksinimleri mağazanın o oyuna ait ayrıntılarından okunur. PC'niz hakkında hiçbir şey gönderilmez: karşılaştırma uygulamanın içinde yapılır.
- **WebDAV / Nextcloud'a yedekleme (isteğe bağlı, kapalı):** her kopya, girdiğiniz adrese kullanıcı adınız ve parolanızla, yalnızca İnternet açıkken gider.
- **Ara ↗:** tıkladığınızda tarayıcınızda `duckduckgo.com` veya parça üreticisinin web sitesini açar.

- **aGoldenHub kartı ve çubuğu** (Ayarlar → aGoldenHub): kart, diğer herkese açık aGolden uygulamalarından birini ve [aGoldenHub](https://github.com/SirGoldenTaco/agoldenhub-public) bağlantısını gösterir; **Uygulamanın alt kısmında aGoldenHub çubuğunu göster** (başlangıçta kapalı) bunların içinden geçen bir çubuk ekler. Her ikisi de
  düz bağlantıdır: hiçbir şey yüklenmez veya tıklayana kadar gönderilmez.

Bu, kodda bulunan adreslerin tam listesidir. Hesap, reklam, analiz veya günlük sunucusu yoktur. Eklemeniz halinde bir AI anahtarı cihazınızda kalır ve yalnızca ait olduğu hizmete gider (Claude ile her yanıt kendi Claude Konsolu hesabınızda birkaç sent tutar).

## Açılır Pencereler ve Komut Penceresi

Her soru ve mesaj, uygulamanın kendi görünümünde kendi açılır penceresidir. Bir komut penceresi yalnızca iki durumda görünür ve uygulama içi bir açılır pencere önce bunun ne yapacağını belirtir: bir güncelleme yüklenirken (**v…'ye Güncelle**, **Zorla Güncelle** veya **Güncellemeleri Kontrol Et'e bastığımda hemen yükle**: Windows'un kendi komut istemi uygulamanın kapanmasını bekler, yeni sürümü eski .exe dosyasının yerine koyar, uygulamayı yeniden açar ve kendisini kapatır) ve Tehlike Bölgesi'ndeki **Uygulamayı Sıfırla** / **Kaldır** seçeneklerinde (işlemi uygulama kapandıktan sonra tamamlar).

**Zorla Kapat** (zaten açık bir tane varken ikinci bir kopya açtığınızda sunulur): açık kopya yönetici olarak çalışıyorsa ve Windows onu kapatmayı reddederse, bir açılır pencere bunu söyler ve önce sorar. Yalnızca **Evet**'e bastıktan sonra uygulama bir kez Windows PowerShell'i penceresiz başlatır, Windows'tan yönetici hakları ister (Windows kendi sorusunu gösterir) ve o kopyayı kapatır; başka hiçbir şey çalıştırılmaz. **Hayır** her şeyi olduğu gibi bırakır.

**Çıkış Yap…?** sorusu (**Çıkış Yapmadan Önce Sor** açık olduğunda gösterilir) bir **Tekrar Sorma** kutusuna sahiptir: bunu işaretleyip **Çıkış Yap**'a basmak **Çıkış Yapmadan Önce Sor**'u kapatır ve Ayarlar onu tekrar açar. Başka hiçbir açılır pencerede böyle bir kutu yoktur; Tehlike Bölgesi ve dosyaları taşıyan veya silen her şey her seferinde sorar.

## Kendi Kontrolünüz

- **Kod:** uygulamanın çalıştığı her şey bu depoda (`desktop/` ve `web/` Windows ve Linux için, `android/` Android için).
- **GitHub tarafından oluşturuldu:** her sürüm, bu koddan ([`.github/workflows/build.yml`](.github/workflows/build.yml)), GitHub'ın kendi makinelerinde GitHub Actions tarafından oluşturulur; hiçbir şey elle yüklenmez. Her sürüm, commit'i adlandırır ve tam derlemeye bağlantı verir.
- **İmzalı onaylar:** GitHub, her dosyayı oluşturan derlemenin kaydını imzalar. [GitHub CLI](https://cli.github.com) ile:

  ```
  gh attestation verify aGoldenSpecs.exe -R SirGoldenTaco/agoldenspecs-public
  gh attestation verify aGoldenSpecs.apk -R SirGoldenTaco/agoldenspecs-public
  gh attestation verify aGoldenSpecs.AppImage -R SirGoldenTaco/agoldenspecs-public
  ```

- **SHA-256 ve VirusTotal:** Her sürüm, her dosyanın SHA-256 değerini listeler ve VirusTotal taramasını (yaklaşık 70 antivirüs motoru) bağlantısını içerir.
- **Günlük sunucusu yok:** Uygulama, günlük veya rapor göndermek için bir adrese sahip değildir.
- **Android imzalama anahtarı** yalnızca aGolden genel sürümlerine aittir; sertifikası hiçbir kişiyi (`CN=aGolden public edition`) belirtmez.
- **Kendiniz oluşturun:** Depoyu çatallayın ve *Uygulamaları Oluştur* iş akışını çalıştırın veya bilgisayarınızda:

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

## Removing it

> ⚠️ **Uygulamayı Sıfırla** ve **Kaldır** geri alınamaz: ayarlarınızı, anahtarlarınızı, kaydedilen sistemleri ve saklanan taramaları silerler. **Kaydettiğiniz dosyalar**, aşağıdaki kutuyu işaretlemediğiniz sürece kalır; Yedekleme'nin kopyaları da (`Backups` ve seçtiğiniz yerler) kalır: gitmelerini istiyorsanız onları kendiniz silin.

**Uygulamadan:** Ayarlar → **Tehlike Bölgesi** (koyu kırmızı, açılana kadar katlanmış). Bir düğmeye 3 kez basın, ardından uygulama bir kez daha sorar ve nelerin gideceğini, nelerin kalacağını tam olarak gösterir; Evet demediğiniz sürece hiçbir şey olmaz.

- **Uygulamayı Sıfırla**, `Settings` klasörünü boşaltır ve yeniden açar.
- **Kaldır**, `Settings` ve `bin` klasörlerini, kısayollarını ve Windows ile birlikte başlatılmasını (Linux: oturum açmada) kaldırır, ardından .exe dosyasının nerede olduğunu söyler (o da yalnızca uygulamanın klasörü içinde oturuyorsa silinir; aksi takdirde kendiniz silin). **Kaydettiğiniz raporlar kalır**, **Ayrıca kaydedilmiş dosyalarımı sil (N dosya, X MB)** (başlangıçta işaretli değil) kutusunu işaretlemediğiniz sürece. Kendi seçtiğiniz bir klasör her zaman kalır. Uygulamanın klasörü yalnızca içinde hiçbir şey kalmadığında gider.

**Elle:**

**Windows:** Kapatın (görev çubuğundan da) ve nereye koyduysanız `aGoldenSpecs.exe` dosyasını silin, ardından `C:\Users\<you>\aGolden\aGoldenSpecs` (içindeki `Files` klasörü kaydettiklerinizi tutar: isterseniz saklayın). *Windows ile birlikte başlatmayı* etkinleştirdiyseniz, önce kapatın.

**Linux:** Kapatın (görev çubuğundan da) ve `aGoldenSpecs.AppImage` dosyasını silin, ardından `~/aGolden/aGoldenSpecs`. *Oturum açarken başlatmayı* etkinleştirdiyseniz, önce kapatın (veya `~/.config/autostart` içindeki dosyasını silin). Sistem anahtar zincirinizde saklanan bir anahtar, masaüstünüzün anahtar zinciri uygulamasıyla silene kadar orada kalır.

**Android:** Ayarlar → Tehlike Bölgesi → **Kaldır** (aynı kutuyla: işaretlendiğinde, `Documents/aGoldenApps/aGoldenSpecs` içindeki kaydedilmiş dosyalarınız hemen silinir, hatta Android'in kendi kaldırma işlemini iptal etseniz bile), veya herhangi bir uygulamayı kaldırdığınız gibi kaldırın (simgeye uzun basın → Kaldır): ayarlarınız ve anahtarlarınız onunla birlikte gider; `Documents/aGoldenApps/aGoldenSpecs` içinde kaydettiğiniz dosyalar kalır.

## Notlar

- Windows 10 / 11 (64-bit), Linux (64-bit), Android 10 veya daha yeni, Android TV / Google TV.
- Bazı detaylar donanımın bildirdiği bilgilere bağlıdır (dizüstü bilgisayarlar, sanal makineler ve TV'ler daha az bilgi verir).
- Kişisel bir proje olup, olduğu gibi, herhangi bir garanti olmaksızın sunulmaktadır.
- Bir hata buldunuz mu? [Yeni bir sorun açın](../../issues/new/choose) (kişisel bilgilerinizi paylaşmayın). Bir güvenlik sorunu mu? [SECURITY.md](.github/SECURITY.md) dosyasına bakın.

## Ne değişti

[CHANGELOG.md](CHANGELOG.md) adresine bakın. Her sürüm, önceki sürüme göre değişen dosyaları ve satır satır karşılaştırma bağlantısını da listeler.

## Lisans

[MIT](LICENSE).

## Hakkında

Çalıştığı cihazın (Windows ve Linux PC'ler, Android telefonlar, tabletler ve TV'ler) özellik raporu, bir resim ve bir metin dosyası olarak kaydedilir. Hesap gerekmez, izleme yapılmaz.
