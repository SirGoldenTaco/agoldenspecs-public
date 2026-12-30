<!-- source-sha256: 23c2b5531302c3e9dd777c647f5c9e52c701721ee2558e6fc43ca2b1fed642ce -->
> 本頁面為機器翻譯，可能有錯誤。以英文頁面為準：[README.md](README.md)

<p align="center"><img src="docs/screenshots/banner.png" alt="aGoldenSpecs" width="100%"></p>

# aGoldenSpecs

一份關於其運行設備的規格報告：Windows 與 Linux 電腦、Android 手機與平板，以及 Android TV / Google TV。

可用且開源。下載版本由 GitHub 根據此儲存庫中的程式碼建置，您可以自行驗證（請參閱 [自行檢查](#checking-it-yourself)）。

## 語言

[English](README.md) · [Français](README.fr.md) · [Español](README.es.md) · [Deutsch](README.de.md) · [Português (Brasil)](README.pt-BR.md) · [Italiano](README.it.md) · [Nederlands](README.nl.md) · [Polski](README.pl.md) · [Русский](README.ru.md) · [Українська](README.uk.md) · [Türkçe](README.tr.md) · [日本語](README.ja.md) · [한국어](README.ko.md) · [简体中文](README.zh-CN.md) · [繁體中文](README.zh-TW.md)

15 種語言：English、Français、Español、Deutsch、Português (Brasil)、Italiano、Nederlands、Polski、Русский、Українська、Türkçe、日本語、한국어、简体中文 和 繁體中文。法語為手動撰寫；其他語言則透過 AI 模型翻譯（一個本地模型，以及用於 2.0 版本以來新增內容的 Claude），並經過檢查：少數句子可能讀起來略顯生硬。
歡迎提出修正建議（開啟一個 issue）。

應用程式會以裝置的語言開啟（若該語言受支援），否則則以英文開啟。**設定 → 語言** 隨時可變更：這是一個可摺疊的選單，內含搜尋框，每種語言皆以其自身名稱顯示。所有文字皆位於應用程式內部（`web/lang/`）：不會進行線上翻譯，也不會下載任何內容。螢幕上的報告，包括兩張圖片與 .txt 報告，皆會遵循語言設定（標題、標籤與數值；模型名稱保持原樣）。在 Android 上，由多個部分組成的少數數值仍可能以英文顯示。

## 特別感謝

- **Leyley** ([@ThatGirlLeyley](https://github.com/ThatGirlLeyley))：人類大腦、測試與點子
- **ryuuko-kryoto** ([@ryuuko-kryoto](https://github.com/ryuuko-kryoto))：人類大腦、測試與點子
- **licorecoil** ([@licorecoil](https://github.com/licorecoil))：人類大腦、測試與點子
- **paranoid.K** ([@ParanoidKryoTo](https://github.com/ParanoidKryoTo))：人類大腦、測試與點子

## 預覽

<table>
<tr><td align="center" valign="top"><a href="docs/screenshots/specs-specs-dark.png"><img src="docs/screenshots/specs-specs-dark.png" width="420" alt="規格畫面"></a><br><b>規格畫面</b></td><td align="center" valign="top"><a href="docs/screenshots/specs-build-dark.png"><img src="docs/screenshots/specs-build-dark.png" width="420" alt="版本編輯器"></a><br><b>版本編輯器</b></td></tr>
<tr><td align="center" valign="top"><a href="docs/screenshots/specs-specs-light.png"><img src="docs/screenshots/specs-specs-light.png" width="420" alt="高度詳細 （輕量）"></a><br><b>高度詳細 （輕量）</b></td><td align="center" valign="top"><a href="docs/screenshots/specs-settings-dark.png"><img src="docs/screenshots/specs-settings-dark.png" width="420" alt="設定"></a><br><b>設定</b></td></tr>
<tr><td align="center" valign="top"><a href="docs/screenshots/specs-speed-dark.png"><img src="docs/screenshots/specs-speed-dark.png" width="420" alt="速度測試"></a><br><b>速度測試</b></td><td align="center" valign="top"><a href="docs/screenshots/specs-phone-amoled.png"><img src="docs/screenshots/specs-phone-amoled.png" width="220" alt="手機外觀（AMOLED）"></a><br><b>手機外觀（AMOLED）</b></td></tr>
</table>

<sub>截圖顯示的是應用程式自身的畫面，其中包含一台虛構的電腦和一部虛構的手機（使用真實的零件名稱，並非任何人的實際裝置）：畫面中的內容均未從任何真實電腦中讀取。手機圖片是同一頁面在手機尺寸下的呈現。</sub>

## 首次啟動

第一次開啟時（以及更新後一次），簡短的 **Start setup** 會逐一檢查所有設定。除非您進行變更，否則不會有任何改變；**Keep everything and start** 會維持所有現狀，而 設定 → Start setup → **Run the start setup again** 可再次顯示該流程。在電腦上，各步驟為頂部橫跨路徑上的圖示（點擊任一圖示即可跳轉至該步驟），每個步驟都會以 **Undo** 顯示您所做的變更，且「返回」與「下一步」始終保持可見。在平板上為單一快速檢視畫面，在手機上則為每畫面一組。 **Ask before quitting**（設定，關閉）會使 X 與「結束」在執行前先詢問。

## 功能

- **規格畫面：** 以您的裝置作為橫幅，顯示其主要組件與整體評分；在寬螢幕的電腦視窗中，還會顯示 **目前狀態**（處理器、圖形卡與記憶體的使用率，以及系統磁碟的填充程度，在畫面開啟期間每 3 秒從本機讀取一次）以及每個主要組件的卡片及其評分。
- **四個層級：** 最少、一般、詳細與高度詳細。
- **每個組件一張卡片：** 系統、處理器、圖形、記憶體、主機板、磁碟、顯示器、網路、音訊、電池、相機、作業系統……
- **另外四個分頁（Windows 和 Linux）：**
  - **版本編輯器：** 您的組件在左側；選取一個並從完整清單中選擇另一個（搜尋、排序、**僅顯示相容項目**），以查看編輯後的 PC 在遊戲、工作和日常使用中的評分，**購買前檢查**（插槽與主機板、記憶體類型、電源供應器、卡長與機殼的匹配、會限制卡效能的處理器）以及 12 款遊戲的 fps 預估。Windows 無法讀取電源供應器、機殼或散熱器，因此您需要手動輸入一次。**儲存為版本**、**取得其分享代碼**、**與我的 PC 比較**、**重設為我的 PC**。處理器、顯示卡和記憶體可選擇**桌上型電腦零件**、**筆記型電腦零件**或**桌上型與筆記型**：筆記型電腦晶片（Laptop GPU、Max-Q 和 M 型號）與筆記型電腦記憶體（SODIMM）也在清單中，並標明僅限筆記型電腦。
  - **比較：** 您儲存的版本（重新命名、移除）和分享代碼。代碼（例如 `AGS1-0400-800N-…`）僅包含組件：沒有名稱和序號。兩者的評分並排顯示，按組件和用途分類。
  - **排名：** 您的 PC 在 5,000 台典型 PC 中的位置，帶有搜尋和篩選功能，顯示您最弱的組件以及更換後會達到的位置。典型 PC 是根據每個組件的常見程度構建的（Steam 硬體調查的佔比，儲存在應用程式內）：它們不是真實使用者的 PC。
  - **檢查：** 警告（磁碟即將滿、磁碟健康狀況、記憶體低於其標稱速度或單條記憶體、舊版 BIOS、傳統硬碟、電池磨損）、**還能承受什麼**（記憶體插槽、磁碟、螢幕、USB、電源）、**自上次掃描以來的變更**（每天保留一次掃描，保留最新的 30 次）以及**能玩這款遊戲嗎？**（參見 *它透過網路傳送什麼*）。
  - 評分來自應用程式內的組件清單（`web/parts.js`）；**再次獲取** 會從此儲存庫取得該檔案的最新副本。
- **速度測試（獨立的分頁，手機和平板上也有）：** 此連線的延遲、下載和上傳，適合做什麼（視訊通話、4K 電影、線上遊戲、下載 100 GB 遊戲要多久），以清單或圖表顯示的以往測試，以及可分享的圖片或文字。只有在您按下 **開始測試** 時才會執行，並且需要開啟網路（預設為關閉）；關閉時，該按鈕會開啟這項設定。
- **儲存為 JPEG + TXT：** `C:\Users\<you>\aGolden\aGoldenSpecs\Files`（Windows）或 `~/aGolden/aGoldenSpecs/Files`（Linux），或您選擇的資料夾（參見 *它將資料儲存在哪裡*）；Android 上為 `Documents/aGoldenApps/aGoldenSpecs`：一張包含所有硬體的照片以及相同的文字清單。
- **快速摘要圖片：** 一張用於分享的圖片。在寬視窗中，它位於報告旁邊，與儲存時完全相同，並附有 **儲存圖片** 和 **複製圖片**（僅在您按下時複製到剪貼簿）。其上方是四個層級的四張小圖片：按下其中一張以選擇層級。在窄視窗中，**快速摘要圖片** 按鈕會儲存它。它遵循您選擇的層級，並包含該層級報告中的內容：最少層級僅顯示六個主要組件的名稱；其他層級顯示每個組件和每個項目（每個磁碟、每個螢幕）及其各自的事實。沒有內容被截斷或總結，因此圖片會隨層級增長。層級寫在圖片底部。
- **可安全分享：** 裝置本身的名稱（例如「Alex 的電腦」）永遠不會顯示或儲存，而是顯示製造商和型號。藍牙裝置的名稱不會出現在頁面、已儲存的檔案、檔案名稱和摘要圖片中，直到您在**規格**畫面按下**顯示個人資訊**或開啟**設定 → 隱私權 → 顯示個人資訊（藍牙裝置名稱）**（預設關閉）。
- **新增「製作於」連結（選填，關閉）：** 規格 畫面上的一個核取方塊。勾選後，儲存的圖片和文字末尾會附有一個指向此儲存庫的連結；未勾選時，它們會標註應用程式及其版本，但不包含連結。
- **搜尋 ↗：** 位於每個組件旁邊：對其進行搜尋（當製造商已知時，在其製造商自己的網站上），在您的瀏覽器中。
- **✨ 解釋它（選填，AI 預設為關閉）：** 關於裝置的優點和弱點，以及首先升級什麼，來自您選擇的 AI。
- **網路預設為關閉。** 設定 → AI/網路 → **網路** 在您第一次開啟應用程式時是關閉的：**再次獲取** 不可見，**能玩這款遊戲嗎？** 會顯示 *此應用程式中網路已關閉*，直到您開啟它。再次關閉時，會先列出它所停止的一切。不受其影響的項目：*檢查更新*（其自身的更新開關）。
- **AI 預設為關閉。** 設定 → AI/網路 → **誰來回答 ✨** 預設為 **關閉**：✨ 按鈕不可見，且永遠不會向 AI 傳送任何內容。選項包括：**Claude**（您自己的 Claude API 金鑰）、**OpenRouter**（您自己的 OpenRouter 金鑰；免費或付費模型）、**其他服務**（您輸入的任何 OpenAI 相容位址和金鑰）以及 **在本機上（Ollama）**（本機電腦上的一個模型：沒有任何內容離開它）。當網路關閉時，只有 Ollama 可以回答。
- **備份（選填，關閉，Windows、Linux 和 Android）：** 設定旁邊的儲存圖示。應用程式設定的副本（您的金鑰僅在密碼鎖定的副本中）會傳送到您選擇的位置：**一個資料夾**（OneDrive、Google Drive 或 Dropbox 資料夾也可用）、**一個 USB 隨身碟**（插入時複製）或 **WebDAV / Nextcloud**（您輸入的位址；僅在網路開啟時）。**每次變更**、**每天一次** 或 **僅在我按下時**；每個位置保留最近 10 份副本，且每份副本也儲存在 `C:\Users\<you>\aGolden\aGoldenSpecs\Backups` 中。**用密碼鎖定**：副本經過加密（AES-256-GCM，使用由您的密碼透過 scrypt 生成的金鑰）；密碼無法恢復。**比較** 顯示副本會變更什麼，**恢復** 還原它（首先會建立目前狀態的副本）。每份副本使用一個虛構標籤來標註裝置（例如 *PC 4F2A*），絕非您的 PC 名稱。
- **設定 → 日誌（Windows 和 Linux）：** 應用程式僅在本機電腦上保留一份簡短的自身錯誤清單（`Settings\logs\errors.txt`，最多 512 KB，保留一個較舊的檔案；重設會清空它）。不會傳送任何內容。**匯出我的日誌** 會先移除個人詳細資訊（您的使用者名稱、此電腦的名稱、您的主資料夾、電子郵件和網路位址、金鑰）後儲存副本，並在儲存前顯示它。
- **寬視窗中的設定：** 每個群組都是一張卡片，分為 2 或 3 欄，頂部有一個搜尋（也能找到近似匹配），底部橫跨更新和危險區。**應用程式位置** 顯示 .exe（AppImage），並附有 **顯示** 和 **移動…**。
- **觸控螢幕：** 向左或向右滑動以切換分頁。按下圖片預覽會開啟更大的視圖。
- **無序號、無 MAC 位址、無 IP 位址、無 Wi-Fi 名稱：** 它們永遠不會被收集。Windows 未報告速度的網路適配器會顯示 **未知**，而不是虛構的數字。
- **單獨儲存報告（選填，關閉）：** 當有變更時儲存新的報告。關閉時：報告僅在您按下儲存時儲存。
- **更新：** *檢查更新*（在頂部和 設定 → 更新 中；Android：向下拉）會開啟一個顯示每個步驟的畫面；僅在您按下 更新 時安裝。*應用程式啟動時檢查更新* 是選填的。*當我按下檢查更新時立即安裝*（設定 → 更新，關閉）會安裝您啟動的檢查所找到的版本。
- **您的外觀：** 淺色、深色和 AMOLED 主題、文字大小、動態效果、系統匣選項和 *隨 Windows 啟動*（Linux：*登入時啟動*），全部預設為關閉。在 Linux 上，系統匣圖示需要 AppIndicator 支援（在 GNOME 上，需要擴充功能）。

**一切預設為關閉。** 首次開啟時，「設定」中的所有開關均為關閉狀態（網路亦為關閉，AI 設為「關閉」），且除非您開啟網路並按下某個按鈕（或按下 *檢查更新*），否則應用程式不會連線至網路。主題會遵循裝置的淺色／深色設定，直到您自行選擇為止。

## 下載並執行

### Windows 10 / 11 (64-bit)
1. 從 [最新發布版本](https://github.com/SirGoldenTaco/agoldenspecs-public/releases/latest) 下載 **`aGoldenSpecs.exe`**。
2. 執行它。無需安裝。
3. 該檔案未進行程式碼簽章（這每年都需要費用），因此 Windows 可能會顯示 *"Windows 已保護你的電腦"*：請點擊 **更多資訊 → 仍要執行**。若要確認該檔案確實是由此程式碼建置而成，請參閱 [自行檢查](#checking-it-yourself)。

### Linux (64-bit)
1. 從[最新發布](https://github.com/SirGoldenTaco/agoldenspecs-public/releases/latest)下載 **`aGoldenSpecs.AppImage`**。
2. 使其可執行：右鍵 → 屬性 → *允許將檔案執行為程式*，或執行 `chmod +x aGoldenSpecs.AppImage`。
3. 開啟它。無需安裝，也不需要管理員權限。如果無法開啟，請從終端機啟動以查看原因；某些系統需要 FUSE 2 才能執行 AppImage（Ubuntu 24.04 或更新版本：`sudo apt install libfuse2t64`）。

### Android 10 或更新版本（手機、平板、電視）
1. 在您的手機上從[最新發布版本](https://github.com/SirGoldenTaco/agoldenspecs-public/releases/latest)下載 **`aGoldenSpecs.apk`**。
2. 開啟它，並在 Android 詢問時允許您的瀏覽器安裝應用程式。
3. 安裝。更新僅來自此儲存庫。

或者，您可以從 [aGoldenHub](https://github.com/SirGoldenTaco/agoldenhub-public) 安裝，該工具會安裝並更新所有 aGolden 應用程式。

.exe 和 AppImage 可從您放置它們的任何資料夾執行，且您可以隨時移動它們：應用程式保留的內容位於
其自身的資料夾中（請參閱[它存放內容的位置](#where-it-keeps-things)），絕不會放在旁邊。

## 資料存放位置

- **Windows:** 應用程式保留的所有內容都位於您 Windows 帳戶中的單一資料夾：`C:\Users\<you>\aGolden\aGoldenSpecs`：
  `Settings`（其設定、視窗位置、若您新增的任何金鑰、您儲存的建置以及您輸入的部件、Checks 每日一次掃描（僅限部件，最新 30 筆）、您檢查過的遊戲、您的速度測試（最新的 100 次），以及若您按下 *Fetch again* 時的部件清單，還有包含其自身錯誤的 `logs`）、`Files`（您儲存的報告，除非您選擇其他資料夾）、`Backups`（僅當您使用備份時），以及若應用程式需要輔助程式，則為 `bin`（每次啟動前都會針對其
  SHA-256 進行檢查；不會從暫存資料夾執行任何內容）。只有您的帳戶可以開啟它，因此共用電腦上的每個帳戶都有其專屬資料夾。
- **Linux:** 相同內容位於 `~/aGolden/aGoldenSpecs`。
- **Android:** 設定與金鑰保留在應用程式內部；您儲存的檔案會放入 `Documents/aGoldenApps/aGoldenSpecs`（舊資料夾會一次性移至該處；Android 不允許移動的檔案會保留在原位）。
- **.exe（或 AppImage）可以放在任何資料夾**，您可以隨時移動它：沒有任何內容依賴其位置。它絕不會自行移動。
- **來自較早版本：** 其設定會一次性從 `%APPDATA%\aGoldenSpecs`（Linux 為 `~/.config/aGoldenSpecs`）移至此處；
  只有在複製經過檢查後，舊資料夾才會被移除。較早版本使用且仍包含檔案的檔案資料夾會繼續使用（沒有任何內容會自行移動）。
- **金鑰與密碼（您的 AI 金鑰，以及 WebDAV 和備份密碼）會以加密方式儲存：** 在 Windows 上使用 Windows 針對您帳戶的自身保護機制（DPAPI），在 Linux 上使用系統金鑰環（若無金鑰環：僅在應用程式運行期間，因此您下次需重新輸入），在 Android 上使用 Android Keystore。
  較早版本以純文字儲存的任何金鑰，會在首次讀取時進行加密。

**設定 → 檔案儲存位置 → 變更…** 可選擇其他資料夾；**使用預設值** 可返回預設設定。當您變更時，應用程式會詢問是否要移動已儲存的內容：不會從您選擇的資料夾移動任何內容（僅從其自身的 Files 資料夾移動）；該資料夾中的其他內容會保留，且若沒有其自身的內容，則不會詢問。設定 → **此應用程式的資料夾** → **開啟** 會顯示應用程式本身的位置。

## 它在你的電腦上會動什麼

### Windows
| | |
|---|---|
| **讀取** | 透過開源 `systeminformation` 函式庫（該函式庫會向 Windows 本身查詢資訊，例如使用 WMI）讀取硬體與 Windows 資訊。不會進行任何變更。當「規格」畫面顯示「目前狀態」時，處理器、記憶體與系統磁碟負載會每 3 秒更新一次。 |
| **執行** | 僅限於「目前狀態」的圖形效能計，且僅在存在 NVIDIA 顯卡時：當該畫面開啟時，每 3 秒執行一次 `nvidia-smi`（NVIDIA 官方工具，隨其驅動程式安裝），以讀取顯卡的忙碌程度。不會開啟視窗，也不會進行任何變更；若無此工具，計數器將顯示為未知。 |
| **來自 aGoldenHub 的備註** | 在應用程式執行期間，它會每秒約檢查兩次其自身 `設定` 資料夾中的兩個小型備註檔案：`quit.txt`，由 [aGoldenHub](https://github.com/SirGoldenTaco/agoldenhub-public) 在更新、解除安裝或關閉應用程式前留下，或由您選擇其「強制關閉」時的第二份此應用程式副本留下（已開啟的副本將以正常方式結束），以及 `raise.txt`，由 aGoldenHub 在您點擊該應用程式（當它已開啟時）時留下（它會置前顯示）。應用程式會刪除備註且不從中讀取任何內容；啟動時也會刪除殘留的備註。不會有任何資料上傳至網路。 |
| **寫入** | `C:\Users\<you>\aGolden\aGoldenSpecs\Files`（您儲存的報告）以及 `C:\Users\<you>\aGolden\aGoldenSpecs\Settings`（設定、視窗位置、若您新增任何金鑰則為加密儲存的金鑰、已儲存的組建、輸入的部分、每日一次用於檢查的掃描、已檢查的遊戲、速度測試）。僅在開啟備份時：其副本位於 `C:\Users\<you>\aGolden\aGoldenSpecs\Backups` 以及您選擇的資料夾或 USB 隨身碟中。 |
| **開始功能表項目** | 應用程式第一次顯示通知時，Windows 會為它建立一個開始功能表項目。應用程式每次啟動時都會檢查該項目（以及釘選到工作列的副本）是否開啟您保留的 `.exe`，這樣更新後圖示和該項目仍然有效。開始功能表中的其他內容不會被更動。 |
| **對 Windows 的變更** | 僅在您開啟「隨 Windows 啟動」時：在您的使用者啟動清單中新增一個項目（工作管理員 → 啟動應用程式），關閉時會移除。 |
| **管理員權限** | 從不要求。 |

### Linux
| | |
|---|---|
| **Reads** | 透過開源 `systeminformation` 函式庫讀取硬體與系統資訊（該函式庫會讀取 Linux 自身的檔案與工具，例如 `/proc`、`/sys` 和 `lsblk`）。不會進行任何變更。部分詳細資訊（記憶體模組、主機板與 BIOS）僅能由系統管理員讀取，因此可能缺失；應用程式絕不會要求管理員權限。**Right now** 在顯示期間每 3 秒讀取一次負載，若 NVIDIA 顯卡支援（如同在 Windows 上），則執行 `nvidia-smi` 以顯示圖形效能計。 |
| **Writes** | `~/aGolden/aGoldenSpecs/Settings`（設定、視窗位置、若您新增的金鑰（已加密）、已儲存的組建、輸入的部件、Checks 每日一次的掃描、已檢查的遊戲、速度測試），以及 `~/aGolden/aGoldenSpecs/Files`（您儲存的報告）。僅在啟用備份時：其副本位於 `~/aGolden/aGoldenSpecs/Backups` 以及您選擇的資料夾或 USB 隨身碟中。當您選擇的更新正在安裝時：新的 `.AppImage` 會下載至您正在執行的檔案旁並覆蓋重命名。 |
| **Changes to your system** | 僅當您開啟 *Start when I sign in* 時：在 `~/.config/autostart` 中新增一個檔案，關閉時會移除。 |
| **Administrator rights** | 絕不會要求。 |

### Android
| | |
|---|---|
| **Reads** | Android 的硬體與系統資訊。 |
| **Writes** | `Documents/aGoldenApps/aGoldenSpecs`（您儲存的報告）及其自身的私人儲存空間。僅在開啟備份時：其設定的副本保存在您選擇的資料夾中。 |
| **Permissions** | 網路；Wi-Fi 狀態（Wi-Fi 適配器的詳細資訊）；安裝其自身的更新（Android 會詢問）。 |
| **Root (optional)** | 僅在您允許時：新增 Android 僅向 root 顯示的詳細資訊（例如儲存分割區大小），使用 `cat` / `blockdev` 讀取。不會進行任何變更。 |

## 它透過網路傳送什麼

**本身：** 什麼都不傳。**網路**（設定 → AI/網路）預設為關閉：在開啟之前，*再次抓取*、*它能玩這款遊戲嗎？*、*速度測試*、WebDAV 備份以及線上 AI 選項都不會連線到網路。更新有獨立的開關：它只在你按下 *檢查更新*（Windows 和 Linux；或在 Android 上向下滑動）時檢查更新，或者如果你開啟 *應用程式啟動時檢查更新*，則每次開啟時都會檢查。它從不自動安裝：你按下 更新，除非你開啟 *按下檢查更新時立即安裝*（這樣你啟動的檢查就會安裝它找到的內容）。

- **在 Windows 上，** 內建的拼字檢查器是關閉的，因此應用程式開啟時不會下載任何拼字字典。

其他一切僅在你使用該功能時發生：

- **更新檢查：** Windows 和 Linux 會向 `github.com` 查詢：指向此儲存庫「最新發布」位址的地方（即最新版本），以及當你按下 更新 時該檔案的純下載連結。Android 會向 `api.github.com` 查詢此儲存庫的最新發布。在 Windows 和 Linux 上，GitHub 不會將這兩者計入其每小時限制；如果它 ever 顯示「過多」，應用程式會告訴你可以重試的時間。
- **✨ 解釋它（選填，AI 預設為關閉）：** 將報告作為文字（不含序號或 MAC 位址）傳送給你選擇的 AI：`api.anthropic.com`（Claude，你的金鑰）、`openrouter.ai`（OpenRouter，你的金鑰）、你輸入的位址（其他服務，你的金鑰）或 `127.0.0.1:11434`（本機電腦上的 Ollama：什麼都不離開它）。
- **再次抓取（版本編輯器、比較、排名；網路開啟）：** 從 `raw.githubusercontent.com` 下載此儲存庫的最新零件清單 `web/parts.js`。不會傳送任何關於你電腦的資訊。
- **它能玩這款遊戲嗎？（檢查；網路開啟）：** 當你按下 **檢查** 時，你輸入的名稱會傳送到 Steam 商店的搜尋（`store.steampowered.com`），然後從商店中該遊戲的詳細資訊讀取該遊戲的需求。不會傳送任何關於你電腦的資訊：比較是在應用程式內進行的。
- **速度測試（網路開啟）：** 當您按下 **開始測試** 時，應用程式會透過 Cloudflare 的速度測試伺服器（`speed.cloudflare.com`）下載和上傳沒有意義的測試資料：最多 40 MB（小）、260 MB（標準）或 650 MB（長）。Cloudflare 會看到您的網際網路位址，與您開啟的任何網站一樣；應用程式不會附加任何有關您裝置的資訊。它從不讀取、保存或分享您的位址、電信業者或所在位置。**停止** 會立即結束測試。
- **備份到 WebDAV / Nextcloud（選填，關閉）：** 每個副本都會傳送到你輸入的位址，並附上你的使用者名稱和密碼，僅在網路開啟時進行。
- **搜尋 ↗：** 僅在你點擊時，在你的瀏覽器中開啟 `duckduckgo.com` 或零件製造商的網站。

- **aGoldenHub 卡片與列**（設定 → aGoldenHub）：卡片會顯示其他公開的 aGolden 應用程式之一，並附帶連結至
  [aGoldenHub](https://github.com/SirGoldenTaco/agoldenhub-public)；**在應用程式底部顯示 aGoldenHub 列**（預設為關閉）會新增一個可切換這些應用程式的列。兩者皆為
  純連結：在點擊其中一個之前，不會載入或傳送任何內容。

以上就是程式碼中所有位址的完整清單。沒有帳戶、沒有廣告、沒有分析功能，也沒有日誌伺服器。如果您新增了 AI 金鑰，它將保留在您的裝置上，並僅傳送至其對應的服務（使用 Claude 時，每個回答會在您自己的 Claude Console 帳戶上產生幾分錢的費用）。

## 彈出視窗與命令視窗

每個問題與訊息都是應用程式自身的彈出視窗，擁有其獨特的外觀。命令視窗僅在兩種情況下顯示，且應用程式內的彈出視窗會先說明此事及其功能：當更新正在安裝時（**Update to v…**、**Force update**，或**Install right away when I press Check for updates**：Windows 自身的命令提示字元會等待應用程式關閉，將新版本置換舊的 .exe，重新開啟應用程式並自行關閉），以及危險區域中的 **Reset the app** / **Uninstall**（在應用程式關閉後完成任務）。

**Force close**（當已開啟一份副本時再開啟第二份副本時提供）：如果開啟的副本以管理員身分執行且 Windows 拒絕關閉它，彈出視窗會說明此情況並先詢問。只有在按下 **Yes** 後，應用程式才會啟動一次 Windows PowerShell（無視窗），向 Windows 請求管理員權限（Windows 會顯示其自身的詢問）並關閉該副本；不會執行任何其他操作。**No** 則保持一切不變。

**Quit …?** 詢問（在 **Ask before quitting** 開啟時顯示）有一個 **Don't ask again** 方框：勾選它並按下 **Quit** 會關閉 **Ask before quitting**，而設定會將其重新開啟。其他彈出視窗沒有此類方框；危險區域以及任何移動或刪除檔案的操作都會每次都詢問。

## 自行驗證

- **程式碼：** 應用程式執行的所有內容皆位於此儲存庫中（Windows 和 Linux 使用 `desktop/` 和 `web/`，Android 使用 `android/`）。
- **由 GitHub 建置：** 每個版本皆由 GitHub Actions 根據此程式碼（[`​.github/workflows/build.yml`](.github/workflows/build.yml)）在 GitHub 自己的機器上建置；沒有任何檔案是手動上傳的。每個版本都會標註 commit 並連結到確切的建置。
- **簽名證明：** GitHub 會為每個檔案的建置來源簽發記錄。使用 [GitHub CLI](https://cli.github.com)：

  ```
  gh attestation verify aGoldenSpecs.exe -R SirGoldenTaco/agoldenspecs-public
  gh attestation verify aGoldenSpecs.apk -R SirGoldenTaco/agoldenspecs-public
  gh attestation verify aGoldenSpecs.AppImage -R SirGoldenTaco/agoldenspecs-public
  ```

- **SHA-256 與 VirusTotal：** 每個版本都會列出每個檔案的 SHA-256，並連結其 VirusTotal 掃描結果（約 70 個防毒引擎）。
- **無日誌伺服器：** 此應用程式沒有用於傳送日誌或報告的位址。
- **Android 簽章金鑰** 僅屬於 aGolden 公開版本；其憑證未指名任何個人（`CN=aGolden public edition`）。
- **自行建置：** fork 此儲存庫並執行 *Build apps* 工作流程，或在您的電腦上：

  Windows (Node.js 22)：

  ```
  cd desktop
  xcopy /E /I ..\web web
  npm install
  npm run dist
  ```

  Linux（Node.js 22）：

  ```
  cd desktop
  cp -r ../web web
  npm install
  npm run dist:linux
  ```

  Android（JDK 17、Android SDK、Gradle 8.9）：

  ```
  cd android
  gradle :app:assembleRelease
  ```

## 移除它

> ⚠️ **Reset the app** 和 **Uninstall** 無法復原：它們會刪除其設定、您的金鑰、已儲存的建置、速度測試、保留的掃描結果以及錯誤日誌。**您儲存的檔案會保留**，除非您勾選下方的方框，Backup 的副本（`Backups`，以及您選擇的位置）也會保留：如果您希望它們消失，請自行刪除。

**從應用程式：** Settings → **Danger zone**（深紅色，摺疊狀態直到您開啟它）。按下一個按鈕 3 次，然後應用程式
會再次詢問並顯示精確說明哪些會被移除、哪些會保留；除非您選擇 Yes，否則不會發生任何動作。

- **Reset the app** 會清空其 `Settings` 資料夾並重新開啟它。
- **Uninstall** 會移除其 `Settings` 和 `bin`、其捷徑以及隨 Windows 啟動（Linux：登入時），然後告訴您
  .exe 的位置（僅當它位於應用程式資料夾內時才會一併刪除；否則請自行刪除）。
  **您儲存的 Reports 會保留**，除非您勾選 **Also delete my saved files (N files, X MB)**（預設未勾選）。您自行選擇的資料夾
  永遠會保留。應用程式的資料夾僅在裡面沒有剩餘內容時才會被移除。

**手動操作：**

**Windows：** 關閉它（包括從系統匣），並刪除您放置 `aGoldenSpecs.exe` 的位置，然後刪除 `C:\Users\<you>\aGolden\aGoldenSpecs`
（其 `Files` 資料夾包含您儲存的內容：如果您想保留，請保留它）。如果您開啟了 *Start with Windows*，請先將其關閉。

**Linux：** 關閉它（包括從系統匣），並刪除 `aGoldenSpecs.AppImage`，然後刪除 `~/aGolden/aGoldenSpecs`。如果您開啟了 *Start when I sign in*，
請先將其關閉（或刪除 `~/.config/autostart` 中的相關檔案）。儲存在系統金鑰圈中的金鑰會一直保留，直到您使用桌面的金鑰圈應用程式將其移除。

**Android：** Settings → Danger zone → **Uninstall**（使用相同的方框：當勾選時，您在
`Documents/aGoldenApps/aGoldenSpecs` 中儲存的檔案會立即被刪除，即使您隨後取消 Android 自己的解除安裝），或像任何其他應用程式一樣解除安裝它
（長按圖示 → Uninstall）：其設定和金鑰會一併移除；您在
`Documents/aGoldenApps/aGoldenSpecs` 中儲存的檔案會保留。

## 備註

- Windows 10 / 11 (64-bit)、Linux (64-bit)、Android 10 或更新版本、Android TV / Google TV。
- 部分細節取決於硬體回報的內容（筆記型電腦、虛擬機器和電視回報的資訊較少）。
- 這是一個業餘專案，原樣提供，不附帶任何保證。
- 發現錯誤？[開啟一個 issue](../../issues/new/choose)（請勿在其中包含個人資訊）。遇到安全問題？請參閱 [SECURITY.md](.github/SECURITY.md)。在應用程式中：**設定 → 提出建議或回報錯誤**（會開啟此頁面；應用程式本身不傳送任何內容）。

## 更新內容

請參閱 [CHANGELOG.md](CHANGELOG.md)。每個版本也會列出自上一個版本以來變更的檔案，並附上逐行比較的連結。

## 授權

[MIT](LICENSE).

## 關於

一份關於其運行設備（Windows 與 Linux 電腦、Android 手機、平板電腦與電視）的規格報告，儲存為圖片與文字檔案。無需帳號，無追蹤。
