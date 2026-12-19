<!-- source-sha256: 05af193cb4327428872611c39d2f78653d6b1b92d0fbcb31272176a6cd3aefd3 -->
> 本頁面為機器翻譯，可能有錯誤。以英文頁面為準：[README.md](README.md)

# aGoldenSpecs

一份關於其運行設備的規格報告：Windows 與 Linux 電腦、Android 手機與平板電腦，以及 Android TV / Google TV。

免費且開源。下載版本由 GitHub 根據此儲存庫中的程式碼建置，您可以自行驗證（請參閱 [自行檢查](#checking-it-yourself)）。

## 語言

[English](README.md) · [Français](README.fr.md) · [Español](README.es.md) · [Deutsch](README.de.md) · [Português (Brasil)](README.pt-BR.md) · [Italiano](README.it.md) · [Nederlands](README.nl.md) · [Polski](README.pl.md) · [Русский](README.ru.md) · [Українська](README.uk.md) · [Türkçe](README.tr.md) · [日本語](README.ja.md) · [한국어](README.ko.md) · [简体中文](README.zh-CN.md) · [繁體中文](README.zh-TW.md)

15 種語言：English、Français、Español、Deutsch、Português (Brasil)、Italiano、Nederlands、Polski、Русский、Українська、Türkçe、日本語、한국어、簡體中文 和 繁體中文。法語為手動撰寫；其他語言則透過 AI 模型（一個本地模型，以及用於 2.0 版本新增內容的 Claude）進行翻譯，並經過檢查：少數行可能讀起來略顯生硬。
歡迎提出修正建議（開啟一個 issue）。

應用程式會以裝置的語言開啟（若該語言受支援），否則預設為英文。**設定 → 語言** 隨時可變更：這是一個可摺疊的選單，內含搜尋框，每種語言皆以其自身名稱顯示。所有文字皆內建於應用程式中（`web/lang/`）：不會進行線上翻譯，也不會下載任何內容。螢幕上的報告，包括兩張圖片與 .txt 報告，皆會遵循所選語言（標題、標籤與數值；模型名稱保持原樣）。在 Android 上，由多個部分組成的少數數值仍可能顯示為英文。

## 特別感謝

- **Leyley** ([@blankedblaze-a11y](https://github.com/blankedblaze-a11y)): 人類大腦、測試與想法
- **ryuuko-kryoto** ([@ryuuko-kryoto](https://github.com/ryuuko-kryoto)): 人類大腦、測試與想法
- **licorecoil** ([@licorecoil](https://github.com/licorecoil)): 人類大腦、測試與想法
- **paranoid.K** ([@ParanoidKryoTo](https://github.com/ParanoidKryoTo)): 人類大腦、測試與想法

## 預覽

<table>
<tr><td align="center" valign="top"><a href="docs/screenshots/specs-specs-dark.png"><img src="docs/screenshots/specs-specs-dark.png" width="420" alt="規格畫面"></a><br><b>規格畫面</b></td><td align="center" valign="top"><a href="docs/screenshots/specs-build-dark.png"><img src="docs/screenshots/specs-build-dark.png" width="420" alt="建置編輯器"></a><br><b>建置編輯器</b></td></tr>
<tr><td align="center" valign="top"><a href="docs/screenshots/specs-specs-light.png"><img src="docs/screenshots/specs-specs-light.png" width="420" alt="高度詳細（輕量）"></a><br><b>高度詳細（輕量）</b></td><td align="center" valign="top"><a href="docs/screenshots/specs-settings-dark.png"><img src="docs/screenshots/specs-settings-dark.png" width="420" alt="設定"></a><br><b>設定</b></td></tr>
<tr><td align="center" valign="top" colspan="2"><a href="docs/screenshots/specs-phone-amoled.png"><img src="docs/screenshots/specs-phone-amoled.png" width="220" alt="手機外觀（AMOLED）"></a><br><b>手機外觀（AMOLED）</b></td></tr>
</table>

<sub>截圖顯示的是應用程式自身的畫面，其中包含一台虛構的電腦和一部虛構的手機（使用真實的元件名稱，非任何人的實際裝置）：畫面中沒有任何內容是從真實電腦讀取的。手機圖片是同一頁面在手機尺寸下的顯示效果。</sub>

## 首次啟動

首次開啟時（以及更新後一次），簡短的 **Start setup** 會逐步檢查所有設定。除非您進行變更，否則不會有任何改變；**Keep everything and start** 會保持所有設定不變，而 Settings → Start setup → **Run the start setup again** 可再次顯示此流程。在電腦上，各步驟以頂部路徑上的圖示呈現（點擊任一圖示即可跳轉至該步驟），每個步驟都會透過 **Undo** 顯示您所做的變更，且 Back 和 Next 按鈕始終可見。在平板上，這是一個快速檢視畫面；在手機上，則為每畫面一組。 **Ask before quitting**（Settings，預設關閉）會使 X 和 Quit 在執行前先詢問。

## 功能

- **規格畫面**：以您的裝置作為橫幅，顯示其主要組件與整體評分；在寬螢幕的電腦視窗中，還會顯示**目前狀態**（處理器、圖形卡與記憶體的使用率，以及系統磁碟的填充程度，當畫面開啟時每 3 秒從本機讀取一次）以及每個主要組件的評分卡片。
- **四個層級**：精簡、一般、詳細與高度詳細。
- **每個組件一張卡片**：系統、處理器、圖形、記憶體、主機板、磁碟、顯示器、網路、音訊、電池、相機、作業系統……
- **另外四個分頁（Windows 和 Linux）**：
  - **組裝編輯器**：左側顯示您的組件；選取其中一個，然後從完整清單中選擇另一個（搜尋、排序、**僅顯示相容項目**），即可查看編輯後的 PC 在遊戲、工作與日常使用中的評分，**購買前檢查**（插座與主機板、記憶體類型、電源供應器、顯卡長度與機殼的匹配度、會限制顯卡效能的處理器）以及 12 款遊戲的 fps 預估。Windows 無法讀取電源供應器、機殼或散熱器，因此您需要手動輸入一次。**儲存為組裝**、**取得分享代碼**、**與我的 PC 比較**、**重設為我的 PC**。
  - **比較**：您儲存的組裝（重新命名、移除）與分享代碼。代碼（例如 `AGS1-0400-800N-…`）僅包含組件資訊：不含名稱與序號。兩者的評分並排顯示，按組件與用途分類。
  - **排名**：您的 PC 在 5,000 台典型 PC 中的位置，提供搜尋與篩選功能，顯示您最弱的組件以及更換後會達到的位置。典型 PC 是根據每個組件的普及程度（Steam 硬體調查數據，儲存在應用程式內）生成的：它們並非真實使用者的 PC。
  - **檢查**：警告（磁碟空間即將用盡、磁碟健康狀況、記憶體低於標稱速度或僅有一條記憶體、舊版 BIOS、傳統硬碟、電池損耗）、**還能承受多少**（記憶體插槽、磁碟、螢幕、USB、電源）、**自上次掃描以來的變更**（每天保留一次掃描記錄，保留最近 30 次）以及**能玩這款遊戲嗎？**（請參閱*它透過網路傳送什麼*）。
  - 評分來自應用程式內的組件清單（`web/parts.js`）；**再次抓取**會從此儲存庫取得該檔案的最新版本。
- **儲存為 JPEG + TXT**：`C:\Users\<you>\aGolden\aGoldenSpecs\Files`（Windows）或 `~/aGolden/aGoldenSpecs/Files`（Linux），或您選擇的資料夾（請參閱*它儲存在哪裡*）；Android 上為 `Documents/aGoldenApps/aGoldenSpecs`：包含所有硬體的照片以及相同的文字清單。
- **快速摘要圖片**：一張可分享的圖片。在寬視窗中，它位於報告旁邊，與儲存時完全一致，並附有**儲存圖片**與**複製圖片**（僅在您按下時複製到剪貼簿）。上方有四個小圖片代表四個層級：按下其中一個即可選擇層級。在窄視窗中，**快速摘要圖片**按鈕用於儲存。它會遵循您選擇的層級，並包含該層級報告中的內容：精簡層級僅顯示六個主要組件的名稱；其他層級則顯示每個組件與每個項目（每塊磁碟、每個螢幕）及其相關資訊。不會進行刪減或總結，因此圖片會隨層級增加而變大。層級會標註在圖片底部。
- **安全可分享**：您為裝置設定的名稱（例如「Alex 的 PC」）以及藍牙裝置的名稱會從頁面、儲存的檔案、其檔名以及摘要圖片中省略；改為顯示製造商與型號。這些資訊會保持隱藏，直到您在規格畫面上按下**顯示個人資訊**，或開啟**設定 → 隱私 → 顯示個人資訊（裝置、使用者與藍牙名稱）**，預設為關閉。
- **新增「製作於」連結（選填，預設關閉）**：規格畫面上的一個核取方塊。若勾選，儲存的圖片與文字結尾將包含指向此儲存庫的連結；若未勾選，則僅顯示應用程式名稱及其版本，不含連結。
- **搜尋 ↗**：位於每個組件旁邊：針對該組件的搜尋（若已知製造商，則在其官方網站上搜尋），在您的瀏覽器中開啟。
- **✨ 解釋說明（選填，AI 預設為關閉）**：由您選擇的 AI 提供該裝置的強項與弱項，以及應優先升級的項目。
- **網路預設為關閉。** 設定 → AI/網路 → **網路** 在您首次開啟應用程式時為關閉狀態：**再次抓取**不可見，且**能玩這款遊戲嗎？**會顯示*此應用程式中網路已關閉*，直到您開啟它為止。再次關閉時，會先列出所有將停止的功能。不受此影響的功能：*檢查更新*（其自身的更新開關）。
- **AI 預設為關閉。** 設定 → AI/網路 → **誰來回答 ✨** 預設為**關閉**：✨ 按鈕不可見，且不會向任何 AI 傳送任何內容。選項包括：**Claude**（您自己的 Claude API 金鑰）、**OpenRouter**（您自己的 OpenRouter 金鑰；免費或付費模型）、**其他服務**（您輸入的任何 OpenAI 相容位址與金鑰）以及**本機（Ollama）**（本機上的模型：資料不會離開此電腦）。當網路關閉時，僅 Ollama 可以回答。
- **備份（選填，預設關閉，Windows 和 Linux）**：設定旁邊的儲存圖示。應用程式設定的副本（您的金鑰僅存在於以密碼鎖定的副本中）會傳送至您選擇的位置：**資料夾**（OneDrive、Google Drive 或 Dropbox 資料夾也可用）、**USB 隨身碟**（插入時複製）或 **WebDAV / Nextcloud**（您輸入的位址；僅在網路開啟時可用）。**每次變更**、**每天一次**或**僅在我按下時**；每個位置保留最近 10 份副本，且每份副本也會儲存在 `C:\Users\<you>\aGolden\aGoldenSpecs\Backups` 中。**以密碼鎖定**：副本經過加密（AES-256-GCM，使用由您的密碼透過 scrypt 生成的金鑰）；密碼無法恢復。**比較**顯示副本將帶來哪些變更，**恢復**則進行還原（會先建立目前狀態的副本）。每份副本使用隨機標籤（例如 *PC 4F2A*）來標識裝置，絕不使用您的 PC 名稱。
- **設定 → 日誌（Windows 和 Linux）**：應用程式僅在本機保留一份簡短的自身錯誤清單（`Settings\logs\errors.txt`，最多 512 KB，保留一份較舊的檔案；重設會清空它）。不會傳送任何內容。**匯出我的日誌**會先移除個人詳細資訊（您的使用者名稱、此電腦的名稱、您的主資料夾、電子郵件與網路位址、金鑰）後儲存副本，並在儲存前顯示。
- **寬視窗中的設定**：每個群組都是一張卡片，排列為 2 或 3 欄，頂部有一個搜尋框（也能找到近似匹配），底部橫跨更新與危險區域。**應用程式位置**顯示 .exe（AppImage），並附有**顯示**與**移動…**。
- **觸控螢幕**：向左或向右滑動以切換分頁。按下圖片預覽會開啟更大的視圖。
- **無序號、無 MAC 位址、無 IP 位址、無 Wi-Fi 名稱**：從不收集。若 Windows 未報告網路適配器的速度，則顯示**未知**，而非虛構的數字。
- **單獨儲存報告（選填，預設關閉）**：當有變更時儲存新報告。關閉時：僅在您按下儲存時才儲存報告。
- **更新**：*檢查更新*（位於頂部及設定 → 更新中；Android：向下拉）會開啟一個顯示每個步驟的畫面；僅在您按下更新時安裝。*應用程式開啟時檢查更新*為選填功能。*按下檢查更新時立即安裝*（設定 → 更新，預設關閉）會安裝您啟動的檢查所找到的版本。
- **您的外觀**：淺色、深色與 AMOLED 主題、文字大小、系統匣選項以及*隨 Windows 啟動*（Linux：*登入時啟動*），全部預設為關閉。在 Linux 上，系統匣圖示需要 AppIndicator 支援（在 GNOME 上為擴充功能）。

**所有功能預設皆為關閉。** 首次開啟設定時，所有開關均為關閉狀態（包括網路，且 AI 設為「關閉」），在開啟網路並按下任何項目（或按下 *檢查更新*）之前，應用程式不會連線至網路。主題會遵循裝置的淺色／深色設定，直到您自行選擇為止。

## 下載並執行

### Windows 10 / 11 (64-bit)
1. 從 [最新發布版本](https://github.com/SirGoldenTaco/agoldenspecs-public/releases/latest) 下載 **`aGoldenSpecs.exe`**。
2. 執行它。無需安裝。
3. 該檔案未進行程式碼簽章（這每年都需要費用），因此 Windows 可能會顯示 *"Windows 已保護你的電腦"*：請點擊 **更多資訊 → 仍要執行**。若要確認該檔案確實是從此程式碼建置而成，請參閱 [自行檢查](#checking-it-yourself)。

### Linux (64-bit)
1. 從[最新發布版本](https://github.com/SirGoldenTaco/agoldenspecs-public/releases/latest)下載 **`aGoldenSpecs.AppImage`**。
2. 使其可執行：右鍵 → 屬性 → *允許將檔案執行為程式*，或執行 `chmod +x aGoldenSpecs.AppImage`。
3. 開啟它。無需安裝，也無需管理員權限。如果無法開啟，請從終端機啟動以查看原因；某些系統需要 FUSE 2 才能執行 AppImage（Ubuntu 24.04 或更新版本：`sudo apt install libfuse2t64`）。

### Android 10 或更新版本（手機、平板、電視）
1. 在您的手機上，從[最新發布版本](https://github.com/SirGoldenTaco/agoldenspecs-public/releases/latest)下載 **`aGoldenSpecs.apk`**。
2. 開啟它，並在 Android 詢問時允許您的瀏覽器安裝應用程式。
3. 安裝。更新僅來自此儲存庫。

或者，您可以從 [aGoldenHub](https://github.com/SirGoldenTaco/agoldenhub-public) 安裝，該工具會安裝並更新所有 aGolden 應用程式。

.exe 和 AppImage 可從您放置它們的任何資料夾執行，且您可以隨時移動它們：應用程式保留的內容位於
其自身的資料夾中（請參閱[它存放資料的位置](#where-it-keeps-things)），絕不會放在其旁邊。

## 資料存放位置

- **Windows：** 應用程式保留的所有內容都位於您 Windows 帳戶中的單一資料夾內：`C:\Users\<you>\aGolden\aGoldenSpecs`：
  `Settings`（其設定、視窗位置、若您新增的任何金鑰、您儲存的建置以及您輸入的部件、Checks 每日掃描一次（最新的 30 筆，僅限部件）、您檢查過的遊戲，以及若您按下 *Fetch again* 時的部件清單，還有包含其自身錯誤的 `logs`）、`Files`（您儲存的報告，除非您選擇其他資料夾）、`Backups`（僅在您使用備份時），以及若應用程式需要輔助程式，則為 `bin`（每次啟動前都會針對其
  SHA-256 進行檢查；不會從暫存資料夾執行任何內容）。只有您的帳戶可以開啟它，因此共用電腦上的每個帳戶都有各自的資料夾。
- **Linux：** 相同，位於 `~/aGolden/aGoldenSpecs`。
- **Android：** 設定和金鑰保留在應用程式內部；您儲存的檔案會放入 `Documents/aGoldenApps/aGoldenSpecs`（舊資料夾會一次性移至該處；Android 不允許移動的檔案會保留在原位）。
- **.exe（或 AppImage）可以放在任何資料夾中**，您可以隨時移動它：沒有任何內容依賴其位置。它從不會自行移動。
- **來自較早版本：** 其設定會一次性從 `%APPDATA%\aGoldenSpecs`（Linux 為 `~/.config/aGoldenSpecs`）移至此處；
  只有在複製經過檢查後，才會移除舊資料夾。較早版本使用且仍包含檔案的檔案資料夾會繼續使用（沒有任何內容會自行移動）。
- **金鑰和密碼（您的 AI 金鑰，以及 WebDAV 和備份密碼）會以加密方式儲存：** 在 Windows 上使用 Windows 針對您帳戶的自身保護（DPAPI），在 Linux 上使用系統金鑰環（若無金鑰環：僅在應用程式運行期間，因此您下次需重新輸入），在 Android 上使用 Android Keystore。
  較早版本以純文字儲存的任何金鑰，會在首次讀取時被加密。

**Settings → Where files are saved → Change…** 可選擇另一個資料夾；**Use the default** 會返回預設值。當您變更時，應用程式會詢問是否要移動已儲存的內容：不會從您選擇的資料夾移動任何內容（僅從其自身的 Files 資料夾移動）；該資料夾中的其他任何內容都會保留，且若沒有其自身的內容，則不會詢問。Settings → **This app's folder** → **Open** 會顯示應用程式本身的位置。

## 它在你的電腦上會動什麼

### Windows
| | |
|---|---|
| **讀取** | 透過開源 `systeminformation` 函式庫（該函式庫會向 Windows 本身查詢資訊，例如使用 WMI）讀取硬體與 Windows 資訊。不會進行任何變更。當規格畫面顯示 **目前狀態** 時，處理器、記憶體與系統磁碟的負載會每 3 秒更新一次。 |
| **執行** | 僅針對 **目前狀態** 的圖形效能儀表，且僅在偵測到 NVIDIA 顯示卡時：當該畫面開啟時，每 3 秒執行一次 `nvidia-smi`（NVIDIA 官方工具，隨其驅動程式安裝），以讀取顯示卡的忙碌程度。不會開啟視窗，也不會進行任何變更；若未安裝此工具，儀表將顯示狀態未知。 |
| **來自 aGoldenHub 的備註** | 在應用程式執行期間，它會每秒約檢查兩次其自身 `Settings` 資料夾中的兩個小型備註檔案：`quit.txt`，由 [aGoldenHub](https://github.com/SirGoldenTaco/agoldenhub-public) 在更新、解除安裝或關閉應用程式前留下，或由本應用程式的第二個執行個體在您選擇其 **強制關閉** 時留下（已開啟的執行個體隨後會以正常方式結束），以及 `raise.txt`，由 aGoldenHub 在您點擊該應用程式（當它已開啟時）留下（應用程式會切換至前景）。應用程式會刪除該備註檔案且不從中讀取任何內容；啟動時也會刪除殘留的備註檔案。不會有任何資料上傳至網路。 |
| **寫入** | `C:\Users\<you>\aGolden\aGoldenSpecs\Files`（您儲存的報告）與 `C:\Users\<you>\aGolden\aGoldenSpecs\Settings`（設定、視窗位置、您新增的金鑰（如有，已加密）、已儲存的建置、輸入的部分、每日一次的檢查掃描、已檢查的遊戲）。僅在開啟備份時：其副本位於 `C:\Users\<you>\aGolden\aGoldenSpecs\Backups` 以及您選擇的資料夾或 USB 隨身碟中。 |
| **對 Windows 的變更** | 僅在您開啟 *隨 Windows 啟動* 時：在您的使用者啟動清單（工作管理員 → 啟動應用程式）中新增一個項目，關閉時會移除。 |
| **管理員權限** | 永遠不會要求。 |

### Linux
| | |
|---|---|
| **讀取** | 透過開源 `systeminformation` 函式庫讀取硬體與系統資訊（該函式庫會讀取 Linux 自身的檔案與工具，例如 `/proc`、`/sys` 和 `lsblk`）。不會進行任何變更。部分詳細資訊（記憶體模組、主機板與 BIOS）僅系統管理員可讀取，因此可能遺失；應用程式絕不要求管理員權限。**目前**在顯示期間每 3 秒讀取一次負載，若 NVIDIA 顯示卡支援（如同在 Windows 上），則執行 `nvidia-smi` 以顯示圖形效能計量。 |
| **寫入** | `~/aGolden/aGoldenSpecs/Settings`（設定、視窗位置、您新增的金鑰（如有，已加密）、已儲存的組建、輸入的部件、Checks 每日一次的掃描、已檢查的遊戲），以及 `~/aGolden/aGoldenSpecs/Files`（您儲存的報告）。僅在開啟備份時：其副本位於 `~/aGolden/aGoldenSpecs/Backups` 以及您選擇的資料夾或 USB 隨身碟中。在您選擇的更新安裝期間：新的 `.AppImage` 會下載至您正在執行的檔案旁邊並覆蓋重命名。 |
| **對您系統的變更** | 僅當您開啟 *登入時啟動* 時：在 `~/.config/autostart` 中新增一個檔案，關閉時會移除。 |
| **管理員權限** | 絕不要求。 |

### Android
| | |
|---|---|
| **讀取** | Android 的硬體與系統資訊。 |
| **寫入** | `Documents/aGoldenApps/aGoldenSpecs`（您儲存的報告）及其自身的私人儲存空間。 |
| **權限** | 網路；Wi-Fi 狀態（Wi-Fi 適配器的詳細資訊）；安裝其自身的更新（Android 會詢問）。 |
| **Root（選填）** | 僅在您允許時：新增 Android 僅向 root 顯示的詳細資訊（例如儲存分割區大小），使用 `cat` / `blockdev` 讀取。不會進行任何變更。 |

## 它透過網路傳送什麼

**預設狀態：** 無。開啟**網路**（設定 → AI/網路）前：*重新抓取*、*這台電腦能玩這款遊戲嗎？*、WebDAV 備份以及線上 AI 選項都不會連線。更新有獨立的開關：只有在您按下*檢查更新*（Windows 和 Linux；或在 Android 上向下滑動）時才會檢查更新，或者如果您開啟*應用程式開啟時檢查更新*，則每次開啟時都會檢查。它絕不會自行安裝：您需按下更新，除非您開啟*按下檢查更新時立即安裝*（這樣您手動啟動的檢查就會安裝找到的內容）。

- **在 Windows 上，** 內建拼字檢查器是關閉的，因此應用程式開啟時不會下載任何拼字字典。

其他所有操作僅在您使用該功能時發生：

- **更新檢查：** Windows 和 Linux 會向 `github.com` 查詢：指向此儲存庫「最新發布版本」位址（即最新版本）的位置，以及當您按下更新時該檔案的直接下載連結。Android 會向 `api.github.com` 查詢此儲存庫的最新發布版本。在 Windows 和 Linux 上，GitHub 不會將這兩者計入其每小時限制；如果它顯示「過多請求」，應用程式會告訴您何時可以重試。
- **✨ 解釋它（選填，AI 預設為關閉）：** 將報告以文字形式（不含序號或 MAC 位址）傳送至您選擇的 AI：`api.anthropic.com`（Claude，使用您的金鑰）、`openrouter.ai`（OpenRouter，使用您的金鑰）、您輸入的位址（其他服務，使用您的金鑰）或 `127.0.0.1:11434`（本機電腦上的 Ollama：資料不會離開本機）。
- **重新抓取（組裝編輯器、比較、排名；網路開啟）：** 從 `raw.githubusercontent.com` 下載此儲存庫的最新零件清單 `web/parts.js`。不會傳送任何關於您電腦的資訊。
- **這台電腦能玩這款遊戲嗎？（檢查；網路開啟）：** 當您按下**檢查**時，您輸入的遊戲名稱會傳送至 Steam 商店的搜尋（`store.steampowered.com`），然後從商店中該遊戲的詳細資訊讀取其系統需求。不會傳送任何關於您電腦的資訊：比較是在應用程式內完成的。
- **備份至 WebDAV / Nextcloud（選填，預設關閉）：** 每個備份副本會傳送至您輸入的位址，並附上您的使用者名稱和密碼，僅在網路開啟時進行。
- **搜尋 ↗：** 僅在您點擊時，會在您的瀏覽器中開啟 `duckduckgo.com` 或該零件製造商的網站。

- **aGoldenHub 卡片與列**（設定 → aGoldenHub）：卡片會顯示其他公開的 aGolden 應用程式之一，並附有
  [aGoldenHub](https://github.com/SirGoldenTaco/agoldenhub-public) 的連結；**在應用程式底部顯示 aGoldenHub 列**（預設為關閉）會新增一個可切換這些應用程式的列。兩者皆為
  純連結：在點擊其中一個之前，不會載入或傳送任何內容。

以上就是程式碼中所有位址的完整清單。沒有帳號、沒有廣告、沒有分析功能，也沒有記錄伺服器。如果您新增 AI 金鑰，它將保留在您的裝置上，並僅傳送至其對應的服務（使用 Claude 時，每個回答會在您自己的 Claude Console 帳戶上花費幾分錢）。

## 彈出視窗與命令視窗

每個問題與訊息都是應用程式專屬的彈出視窗，並具有其獨特的外觀。命令視窗僅在兩種情況下顯示，且應用程式內的彈出視窗會先說明其用途：當更新正在安裝時（**更新至 v…**、**強制更新**，或**按下檢查更新時立即安裝**：Windows 自身的命令提示字元會等待應用程式關閉，將新版本置換舊的 .exe，重新開啟應用程式並自行關閉），以及危險區域中的**重設應用程式** / **解除安裝**（在應用程式關閉後完成作業）。

**強制關閉**（當已開啟一份副本時再開啟第二份副本時提供）：如果已開啟的副本以管理員身分執行且 Windows 拒絕關閉它，彈出視窗會說明此情況並先行詢問。只有在按下**是**之後，應用程式才會啟動一次 Windows PowerShell（無視窗），向 Windows 請求管理員權限（Windows 會顯示其自身的詢問）並關閉該副本；不會執行任何其他操作。**否**則維持現狀。

**結束 …？** 詢問（在**結束前詢問**開啟時顯示）有一個**不要再詢問**核取方塊：勾選它並按下**結束**會關閉**結束前詢問**，而設定會將其重新開啟。其他彈出視窗沒有此核取方塊；危險區域以及任何移動或刪除檔案的操作都會每次詢問。

## 自行驗證

- **程式碼：** 應用程式執行的所有內容皆位於此儲存庫中（Windows 與 Linux 使用 `desktop/` 和 `web/`，Android 使用 `android/`）。
- **由 GitHub 建置：** 每個版本皆由 GitHub Actions 根據此程式碼（[`.github/workflows/build.yml`](.github/workflows/build.yml)）在 GitHub 自己的機器上建置完成；無需手動上傳。每個版本都會標註提交（commit）並連結至確切的建置。
- **簽署證明：** GitHub 會簽署記錄，說明哪個建置產生了每個檔案。使用 [GitHub CLI](https://cli.github.com)：

  ```
  gh attestation verify aGoldenSpecs.exe -R SirGoldenTaco/agoldenspecs-public
  gh attestation verify aGoldenSpecs.apk -R SirGoldenTaco/agoldenspecs-public
  gh attestation verify aGoldenSpecs.AppImage -R SirGoldenTaco/agoldenspecs-public
  ```

- **SHA-256 與 VirusTotal：** 每個版本都會列出每個檔案的 SHA-256 值，並連結其 VirusTotal 掃描結果（約 70 個防毒引擎）。
- **無日誌伺服器：** 此應用程式沒有用於傳送日誌或報告的位址。
- **Android 簽章金鑰** 僅屬於 aGolden 公開版本；其憑證未命名任何個人（`CN=aGolden public edition`）。
- **自行建置：** fork 此儲存庫並執行 *Build apps* 工作流程，或在您的電腦上執行：

  Windows（Node.js 22）：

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

> ⚠️ **重設應用程式** 和 **解除安裝** 無法復原：它們會刪除其設定、您的金鑰、已儲存的建置、保留的掃描結果以及其錯誤日誌。除非您勾選下方的方框，否則**您儲存的檔案會保留**，備份的副本（`Backups`，以及您選擇的位置）也會保留：如果您希望它們消失，請自行刪除。

**從應用程式：** 設定 → **危險區域**（深紅色，預設摺疊，需展開）。按下一個按鈕 3 次，然後應用程式
會再次詢問，並顯示精確說明哪些內容會被移除、哪些會保留；除非您點選「是」，否則不會發生任何動作。

- **重設應用程式** 會清空其 `Settings` 資料夾並重新開啟它。
- **解除安裝** 會移除其 `Settings` 和 `bin`、其捷徑以及隨 Windows 啟動（Linux：登入時啟動），然後告訴您
  .exe 的位置（僅當它位於應用程式資料夾內時才會被刪除；否則請自行刪除）。
  **您儲存的報告會保留**，除非您勾選 **同時刪除我儲存的檔案（N 個檔案，X MB）**（預設未勾選）。您自行選擇的資料夾
  永遠會保留。應用程式的資料夾僅在裡面沒有剩餘內容時才會被移除。

**手動操作：**

**Windows：** 關閉它（包括從系統匣關閉），然後刪除您放置 `aGoldenSpecs.exe` 的位置，接著刪除 `C:\Users\<you>\aGolden\aGoldenSpecs`
（其 `Files` 資料夾包含您儲存的內容：如果您想保留，請保留它）。如果您開啟了 *隨 Windows 啟動*，請先將其關閉。

**Linux：** 關閉它（包括從系統匣關閉），然後刪除 `aGoldenSpecs.AppImage`，接著刪除 `~/aGolden/aGoldenSpecs`。如果您開啟了 *登入時啟動*，
請先將其關閉（或刪除 `~/.config/autostart` 中的相關檔案）。儲存在系統金鑰圈中的金鑰會一直保留，直到您使用桌面環境的金鑰圈應用程式將其移除為止。

**Android：** 設定 → 危險區域 → **解除安裝**（帶有相同的方框：當勾選時，您在
`Documents/aGoldenApps/aGoldenSpecs` 中儲存的檔案會立即被刪除，即使您隨後取消 Android 自身的解除安裝），或像任何應用程式一樣解除安裝它
（長按圖示 → 解除安裝）：其設定和金鑰會隨之移除；您在
`Documents/aGoldenApps/aGoldenSpecs` 中儲存的檔案會保留。

## 備註

- Windows 10 / 11 (64-bit)、Linux (64-bit)、Android 10 或更新版本、Android TV / Google TV。
- 部分細節取決於硬體回報的內容（筆記型電腦、虛擬機器和電視回報的資訊較少）。
- 這是一個業餘專案，以現狀提供，不附帶任何保證。
- 發現錯誤？[開啟一個 issue](../../issues/new/choose)（請避免包含個人資訊）。遇到安全性問題？請參閱 [SECURITY.md](.github/SECURITY.md)。

## 更新內容

請參閱 [CHANGELOG.md](CHANGELOG.md)。每個版本也會列出自上一個版本以來變更的檔案，並附上逐行比較的連結。

## 授權

[MIT](LICENSE).

## 關於

一份關於其運行設備（Windows 與 Linux 電腦、Android 手機、平板電腦及電視）的規格報告，儲存為圖片與文字檔案。無需帳號，無追蹤。
