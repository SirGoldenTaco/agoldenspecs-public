<!-- source-sha256: 241ed2a3ad5c9da6d14244a5ca019924191cb110039c06ab3346427b584075ef -->
> 本頁面為機器翻譯，可能有錯誤。以英文頁面為準：[README.md](README.md)

# aGoldenSpecs

針對其運作的任何裝置規格報告：Windows 和 Linux 電腦、Android 手機和平板電腦，以及 Android TV / Google TV。

免費且開源。下載內容由 GitHub 根據此儲存庫中的程式碼建立，您可以自行驗證 (請參閱 [自行驗證](#checking-it-yourself))。

## 語言選項

[English](README.md) · [Français](README.fr.md) · [Español](README.es.md) · [Deutsch](README.de.md) · [Português (Brasil)](README.pt-BR.md) · [Italiano](README.it.md) · [Nederlands](README.nl.md) · [Polski](README.pl.md) · [Русский](README.ru.md) · [Українська](README.uk.md) · [Türkçe](README.tr.md) · [日本語](README.ja.md) · [한국어](README.ko.md) · [简体中文](README.zh-CN.md) · [繁體中文](README.zh-TW.md)

15 種語言：英文、法文、西班牙文、德文、巴西葡萄牙文、義大利文、荷蘭文、波蘭文、俄文、
烏克蘭文、土耳其文、日文、韓文、簡體中文和繁體中文。法文為人工撰寫；其他語言使用 AI 模型翻譯（一個本地模型，以及用於 2.0 新增內容的 Claude），然後進行檢查：有些行讀起來可能有些生硬。歡迎提供更正（開立 issue）。

應用程式會根據您的裝置語言開啟，若沒有則以英文開啟。**設定 → 語言** 可以隨時更改：這是一個可摺疊的選單，包含搜尋框，每種語言都以其名稱呈現。所有文字都位於應用程式本身 (`web/lang/`)：沒有任何內容是在網路上翻譯，也沒有任何內容會被下載。螢幕上的報告，包括圖片和 .txt 報告，都會跟隨語言（標題、標籤和數值；模型名稱保持不變）。在 Android 上，由多個部分組成的數值可能仍會以英文顯示。

## 特別感謝

- **Leyley** ([@blankedblaze-a11y](https://github.com/blankedblaze-a11y)): 人腦、測試與想法
- **ryuuko-kryoto** ([@ryuuko-kryoto](https://github.com/ryuuko-kryoto)): 人腦、測試與想法
- **licorecoil** ([@licorecoil](https://github.com/licorecoil)): 人腦、測試與想法
- **paranoid.K** ([@ParanoidKryoTo](https://github.com/ParanoidKryoTo)): 人腦、測試與想法

## 預覽

<table>
<tr><td align="center" valign="top"><a href="docs/screenshots/specs-specs-dark.png"><img src="docs/screenshots/specs-specs-dark.png" width="420" alt="The Specs screen"></a><br><b>規格螢幕</b></td><td align="center" valign="top"><a href="docs/screenshots/specs-build-dark.png"><img src="docs/screenshots/specs-build-dark.png" width="420" alt="Build editor"></a><br><b>配置編輯器</b></td></tr>
<tr><td align="center" valign="top"><a href="docs/screenshots/specs-specs-light.png"><img src="docs/screenshots/specs-specs-light.png" width="420" alt="Highly detailed (light)"></a><br><b>高度詳細（淺色）</b></td><td align="center" valign="top"><a href="docs/screenshots/specs-settings-dark.png"><img src="docs/screenshots/specs-settings-dark.png" width="420" alt="Settings"></a><br><b>設定</b></td></tr>
<tr><td align="center" valign="top" colspan="2"><a href="docs/screenshots/specs-phone-amoled.png"><img src="docs/screenshots/specs-phone-amoled.png" width="220" alt="Phone look (AMOLED)"></a><br><b>手機外觀 (AMOLED)</b></td></tr>
</table>

<sub>螢幕截圖顯示的是應用程式本身的介面，使用的是虛構的電腦和虛構的手機（真實的元件名稱，不屬於任何人的裝置）：其中沒有任何內容是從真實電腦讀取的。手機圖片是同一頁面在手機尺寸下的樣子。</sub>

## 首次啟動

第一次開啟時（以及更新後一次），一個簡短的 **開始設定** 會逐一瀏覽每個設定。除非您更改設定，否則不會有任何變更；**全部保持不變並開始** 會保持所有設定不變，而 設定 → 開始設定 → **重新開始設定** 會再次顯示它。在電腦上，各個步驟是頂部一條路徑上的圖示（點擊任一個即可跳到該步驟），每個步驟都會顯示您變更的內容並附上 **復原**，返回和下一步始終保持可見。在平板電腦上是一個快速檢視的畫面，在手機上則每個畫面一個群組。**Ask before quitting** (Settings，關閉) 會讓關閉視窗和退出應用程式先詢問確認。

## 功能

- **規格螢幕：** 以橫幅顯示您的裝置及其主要元件和總分；在較寬的電腦視窗中還會顯示 **現在**（處理器、顯示卡和記憶體有多忙碌，以及系統磁碟機有多滿，在該畫面開啟期間每 3 秒從這台電腦讀取一次）以及每個主要元件的評分卡片。
- **四個層級：** 簡略、一般、詳細和高度詳細。
- **每個元件一張卡片：** 系統、處理器、顯示卡、記憶體、主機板、硬碟、螢幕、網路、音效、電池、相機、作業系統…
- **另外四個分頁（Windows 和 Linux）：**
  - **配置編輯器：** 左側是您的元件；選擇一個，再從完整清單中挑選另一個（搜尋、排序、**僅顯示適用的**），即可查看修改後的電腦在遊戲、工作和日常使用方面的分數、**購買之前** 檢查（插槽和主機板、記憶體類型、電源供應器、顯示卡長度與機殼是否相容、會拖累顯示卡的處理器）以及 12 款遊戲的 fps 估計。Windows 無法讀取電源供應器、機殼或散熱器，因此您需要輸入一次。**儲存為配置**、**取得分享碼**、**與我的電腦比較**、**恢復為我的電腦**。
  - **比較：** 您儲存的配置（重新命名、移除）和分享碼。分享碼（例如 `AGS1-0400-800N-…`）只包含元件：沒有名稱，也沒有序號。兩個分數並排顯示，依元件和依用途。
  - **排名：** 您的電腦在 5,000 台典型電腦中的位置，附有搜尋和篩選，以及您最弱的元件和更換它之後的位置。這些典型電腦是根據每個元件的普及程度（Steam Hardware Survey 佔比，保存在應用程式內）虛構的：它們不是真實使用者的電腦。
  - **檢查：** 警告（硬碟快滿、硬碟健康狀況、記憶體低於額定速度或只有一條、舊 BIOS、傳統硬碟、電池損耗）、**還能加裝什麼**（記憶體插槽、硬碟、螢幕、USB、電源）、**自 … 以來的變更**（與先前的某次掃描比較；每天保留一次掃描，最多保留最新 30 次）以及 **能執行這款遊戲嗎？**（請參閱 *它透過網路傳送的內容*）。
  - 分數來自應用程式內的元件清單（`web/parts.js`）；**重新取得** 會從此儲存庫取得該檔案的最新副本。
- **儲存為 JPEG + TXT：** `C:\Users\<you>\aGolden\aGoldenSpecs\Files` (Windows) 或 `~/aGolden/aGoldenSpecs/Files` (Linux)，或您選擇的資料夾（請參閱 *儲存位置*）；Android 上的 `Documents/aGoldenApps/aGoldenSpecs`：一張所有硬體的圖片和相同的文字清單。
- **快速摘要圖片：** 一張用於分享的圖片。在寬螢幕上，它會顯示在報告旁邊，完全按照儲存方式呈現，帶有 **儲存圖片** 和 **複製圖片**（複製到剪貼簿，僅在您按下時）。圖片上方有四個層級的四張小圖片：按下一個以選擇層級。在窄螢幕上，**快速摘要圖片** 按鈕會儲存它。它遵循您選擇的層級，並保留報告在該層級的內容：簡略顯示六個主要元件，每個項目僅顯示名稱；其他層級顯示每個元件和每個項目（每個硬碟、每個螢幕）及其各自的規格。沒有任何內容被刪減或總結，因此圖片會隨著層級而增長。層級會寫在圖片底部。
- **安全分享：** 您為裝置提供的名稱（例如“Alex 的電腦”）以及藍牙裝置的名稱將從頁面、儲存的文件、其檔案名稱和摘要圖片中移除；製造商和型號會顯示在它們的位置。它們會保持隱藏，直到您在規格螢幕上按下 **顯示個人資訊** 或在 **設定 → 隱私 → 顯示個人資訊（裝置、使用者和藍牙名稱）** 中開啟它，預設為關閉。
- **新增“製作”連結（可選，預設關閉）：** 規格螢幕上的核取方塊。勾選時，儲存的圖片和文字將以指向此儲存庫的連結結束；未勾選時，它們會命名應用程式及其版本，但不包含任何連結。
- **搜尋 ↗：** 在每個元件旁邊：在瀏覽器中搜尋它（如果製造商已知，則在其官方網站上）。
- **✨ 解釋它（可選，AI 一開始為「關閉」）：** 由您選擇的 AI 說明裝置的優缺點，以及首先升級的項目。
- **網際網路預設關閉。** 設定 → AI/網際網路 → **網際網路** 在您第一次開啟應用程式時是關閉的：在您開啟它之前，**重新取得** 不會顯示，**能執行這款遊戲嗎？** 會顯示 *此應用程式已關閉網際網路*。再次關閉它時，會先列出它將停止的所有功能。不受它影響：*檢查更新*（在「更新」下有自己的開關）。
- **AI 一開始為「關閉」。** 設定 → AI/網際網路 → **由誰回答 ✨** 一開始為 **關閉**：✨ 按鈕不會顯示，也不會有任何內容傳送到 AI。選項：**Claude**（您自己的 Claude API 金鑰）、**OpenRouter**（您自己的 OpenRouter 金鑰；免費或付費模型）、**其他服務**（您輸入的任何相容 OpenAI 的位址和金鑰）以及 **這台電腦 (Ollama)**（這台電腦上的模型：不會有任何內容離開它）。網際網路關閉時，只有 Ollama 可以回答。
- **備份（可選，預設關閉，Windows 和 Linux）：** 設定旁邊的儲存圖示。應用程式設定的副本（您的金鑰只會包含在以密碼鎖定的副本中）會傳送到您選擇的位置：**資料夾**（OneDrive、Google Drive 或 Dropbox 資料夾也可以）、**USB 隨身碟**（插入時複製）或 **WebDAV / Nextcloud**（您輸入的位址；僅在網際網路開啟時）。**每次變更時**、**每天一次** 或 **僅在我按下時**；每個位置保留最近 10 個副本，且每個副本也會保存在 `C:\Users\<you>\aGolden\aGoldenSpecs\Backups`。**以密碼鎖定**：副本會被加密（AES-256-GCM，金鑰由 scrypt 從您的密碼產生）；密碼無法找回。**比較** 會顯示副本將變更什麼，**還原** 會將其還原（會先為目前狀態建立副本）。每個副本以虛構的標籤（例如 *PC 4F2A*）命名裝置，絕不使用您電腦的名稱。
- **寬視窗中的設定：** 每個群組都是一張卡片，排成 2 或 3 欄，頂部有一個搜尋框，「更新」和「危險區域」橫跨底部。
- **觸控螢幕：** 向左或向右滑動即可切換分頁。
- **沒有序列號、沒有 MAC 位址、沒有 IP 位址、沒有 Wi-Fi 名稱：** 這些資訊永遠不會被收集。如果 Windows 無法回報網路卡的速率，則會顯示 **未知** 而不是虛構的數字。
- **單獨儲存報告（可選，預設關閉）：** 當有任何變更時儲存新的報告。關閉時：報告僅在您按下儲存時儲存。
- **更新：** *檢查更新*（在頂部以及設定 → 更新；Android：下拉）會開啟一個顯示每個步驟的畫面；僅在您按下更新時安裝。*應用程式開啟時檢查更新* 是可選的。*當我按下檢查更新時立即安裝*（設定 → 更新，預設關閉）會安裝您發起的檢查找到的版本。
- **您的外觀：** 淺色、深色和 AMOLED 主題、文字大小、托盤選項和 *開機啟動*（Linux：*登入時啟動*），全部預設關閉。在 Linux 上，托盤圖示需要 AppIndicator 支援（在 GNOME 上，需要一個擴充功能）。

**一切都從關閉狀態開始。** 您第一次開啟應用程式時，設定中的每個開關都處於關閉狀態（網際網路也是，AI 為「關閉」），並且應用程式在您開啟網際網路並按下某個按鈕（或按下 *檢查更新*）之前不會連線到網路。主題會遵循您設備的淺色/深色設定，直到您選擇一個為止。

## 下載並執行

### Windows 10 / 11 (64 位元)
1. 從 [最新版本](https://github.com/SirGoldenTaco/agoldenspecs-public/releases/latest) 下載 **`aGoldenSpecs.exe`**。
2. 執行它。無需安裝。
3. 此檔案未經過程式碼簽署（每年都需要花錢），因此 Windows 可能會顯示 *"Windows 保護了您的電腦"*：點擊 **更多資訊 → 仍然執行**。若要確認檔案確實是由此程式碼建構而成，請參閱 [自行驗證](#checking-it-yourself)。

### Linux (64-bit)
1. 從 [最新版本](https://github.com/SirGoldenTaco/agoldenspecs-public/releases/latest) 下載 **`aGoldenSpecs.AppImage`**。
2. 讓它可執行：右鍵點擊 → 屬性 → 勾選 *允許將檔案作為程式執行*，或 `chmod +x aGoldenSpecs.AppImage`。
3. 打開它。無需安裝，不需要管理員權限。如果無法打開，請從終端機啟動以查看原因；某些系統需要 FUSE 2 才能執行 AppImages（Ubuntu 24.04 或更新版本：`sudo apt install libfuse2t64`）。

### Android 10 或更新版本 (手機、平板電腦、電視)
1. 從您的手機上的 [最新版本](https://github.com/SirGoldenTaco/agoldenspecs-public/releases/latest) 下載 **`aGoldenSpecs.apk`**。
2. 開啟它，並允許您的瀏覽器在 Android 詢問時安裝應用程式。
3. 安裝。更新僅來自此儲存庫。

或者從 [aGoldenHub](https://github.com/SirGoldenTaco/agoldenhub-public) 安裝，它可以安裝和更新所有 aGolden 應用程式。

`.exe` 和 AppImage 可以在您放置它們的任何資料夾中執行，並且您可以隨時移動它們：應用程式保留的內容在其自己的資料夾中 (請參閱 [儲存位置](#where-it-keeps-things))，永遠不會在其旁邊。

## 檔案儲存位置

- **Windows:** 應用程式儲存的所有內容都在您 Windows 帳戶中的一個資料夾中，`C:\Users\<you>\aGolden\aGoldenSpecs`：
  `Settings`（其設定、視窗位置、如果您新增的金鑰、您儲存的配置和您輸入的元件、用於檢查的每天一次掃描（最新 30 次，僅元件）、您檢查過的遊戲，以及如果您按下 *重新取得* 則還有元件清單）、`Files`（您儲存的報告，除非您選擇另一個資料夾）、`Backups`（僅在您使用備份時），以及如果應用程式需要輔助程式，`bin`（每次啟動前都會檢查其 SHA-256；沒有任何程式碼會從臨時資料夾執行）。只有您的帳戶可以開啟它，因此共享電腦上的每個帳戶都有自己的資料夾。
- **Linux:** 與 Windows 相同，位於 `~/aGolden/aGoldenSpecs`。
- **Android:** 設定和金鑰會保留在應用程式內部；您儲存的檔案會儲存到 `Documents/aGoldenApps/aGoldenSpecs`（較舊的資料夾會移動到此處一次；Android 無法移動的檔案會保留在原處）。
- **.exe（或 AppImage）可以放在任何資料夾中**，您可以隨時移動它：沒有任何內容取決於它的位置。它永遠不會
  自行移動。
- **從舊版本升級：** 其設定會從 `%APPDATA%\aGoldenSpecs`（Linux `~/.config/aGoldenSpecs`）移動到此處一次；
  只有在確認複製後才會移除舊資料夾。舊版本使用的仍然包含檔案的檔案資料夾會繼續使用（沒有任何內容會自行移動）。
- **金鑰和密碼（您的 AI 金鑰，以及 WebDAV 和備份密碼）會加密儲存：** 在 Windows 上，使用 Windows 對您帳戶的保護（DPAPI），在 Linux 上使用
  系統金鑰環（沒有金鑰環：僅在應用程式執行期間，因此您下次需要重新輸入），在 Android 上使用 Android 金鑰庫。
  舊版本以明文儲存的金鑰會在第一次讀取時加密。

**設定 → 檔案儲存位置 → 變更…** 可以選擇另一個資料夾；**使用預設值** 會返回。當您變更時，應用程式會詢問是否要移動已儲存的內容：不會從您選擇的資料夾移動任何內容（僅從其自己的 Files 資料夾移動）；該資料夾中的其他任何內容都會保留，如果沒有自己的內容，則不會詢問。設定 → **此應用程式的資料夾** → **開啟** 會顯示應用程式本身的位置。

## 它在您的電腦上觸及的部分

### Windows
| | |
|---|---|
| **讀取** | 透過開源的 `systeminformation` 函式庫 (它會向 Windows 本身提問，例如使用 WMI) 讀取硬體和 Windows 資訊。內容不變動。當規格畫面顯示 **現在** 時，每 3 秒讀取一次處理器、記憶體和系統磁碟機的負載。 |
| **執行** | 僅用於 **現在** 的顯示卡儀表，且僅在有 NVIDIA 顯示卡時：在該畫面開啟期間每 3 秒執行一次 `nvidia-smi`（NVIDIA 自己的工具，隨其驅動程式安裝），以讀取顯示卡有多忙碌。不顯示視窗，不變更任何內容；沒有它時，儀表會顯示未知。 |
| **來自 aGoldenHub 的注意事項** | 在應用程式執行期間，它大約每兩秒鐘會在其自己的 `Settings` 資料夾中尋找兩個小筆記檔案：`quit.txt`，由 [aGoldenHub](https://github.com/SirGoldenTaco/agoldenhub-public) 在更新、解除安裝或關閉應用程式之前留下，或當您選擇其 **強制關閉** 時，由應用程式的第二個副本留下 (開啟的副本會以正常方式退出)，以及 `raise.txt`，由 aGoldenHub 在應用程式已經開啟時點擊它時留下 (它會移到前景)。應用程式會刪除筆記且不從中讀取任何內容；它也會在啟動時刪除剩餘的筆記。任何內容都不會上傳到網路。 |
| **寫入** | `C:\Users\<you>\aGolden\aGoldenSpecs\Files` (您儲存的報告) 和 `C:\Users\<you>\aGolden\aGoldenSpecs\Settings` (設定、視窗位置、如果您新增的金鑰（已加密）、儲存的配置、輸入的元件、用於檢查的每天一次掃描、檢查過的遊戲)。僅在開啟備份時：其副本位於 `C:\Users\<you>\aGolden\aGoldenSpecs\Backups` 以及您選擇的資料夾或 USB 隨身碟中。 |
| **對 Windows 的變更** | 僅當您開啟 *開機時啟動* 時：在您使用者帳戶的啟動列表中新增一個項目 (工作管理員 → 開啟時啟動的應用程式)，在您關閉它時移除。 |
| **管理員權限** | 從未要求。 |

### Linux
| | |
|---|---|
| **讀取** | 硬體和系統資訊，透過開源的 `systeminformation` 函式庫 (它讀取 Linux 自身的檔案和工具，例如 `/proc`、`/sys` 和 `lsblk`)。 任何內容都不會被更改。 少數詳細資訊 (記憶體模組、主機板和 BIOS) 僅能由系統管理員讀取，因此可能遺漏；應用程式從未要求管理員權限。**現在** 顯示時每 3 秒讀取一次負載，若 NVIDIA 顯示卡附有 `nvidia-smi`，則會執行它以取得顯示卡儀表（與 Windows 相同）。 |
| **寫入** | `~/aGolden/aGoldenSpecs/Settings` (設定、視窗位置、如果您新增的金鑰（已加密）、儲存的配置、輸入的元件、用於檢查的每天一次掃描、檢查過的遊戲)，以及 `~/aGolden/aGoldenSpecs/Files` (您儲存的報告)。僅在開啟備份時：其副本位於 `~/aGolden/aGoldenSpecs/Backups` 以及您選擇的資料夾或 USB 隨身碟中。 在您選擇安裝更新時：新的 `.AppImage` 會下載到您正在執行的檔案旁邊並覆蓋它。 |
| **對您系統的變更** | 僅當您開啟 *登入時自動啟動* 時：`~/.config/autostart` 中的一個檔案，停用時會移除。 |
| **管理員權限** | 從未要求。 |

### Android
| | |
|---|---|
| **讀取** | Android 的硬體和系統資訊。 |
| **寫入** | `Documents/aGoldenApps/aGoldenSpecs`（您儲存的報告）和其自身的私有儲存空間。 |
| **權限** | 網路連線; Wi-Fi 狀態（Wi-Fi 介面卡的詳細資訊）；安裝自身更新（Android 會詢問）。 |
| **Root (可選)** | 僅限您允許時：新增 Android 僅向 root 使用者顯示的詳細資訊（例如儲存分割區大小），使用 `cat` / `blockdev` 讀取。不會進行任何更改。 |

## 它透過網路傳送的內容

**本身而言：** 什麼都不傳送。**網際網路**（設定 → AI/網際網路）預設關閉：在您開啟它之前，*重新取得*、*能執行這款遊戲嗎？*、WebDAV 備份和線上 AI 選項都不會連線。更新有自己的開關：它僅在您按下 *檢查更新*（Windows 和 Linux；或在 Android 上向下滑動），或每次開啟應用程式且您開啟 *應用程式開啟時檢查更新* 時才會檢查更新。它永遠不會自行安裝：您按下更新，除非您開啟 *按下檢查更新時立即安裝*（然後您啟動的檢查會安裝找到的內容）。

- **在 Windows 上，**內建拼字檢查器已關閉，因此應用程式開啟時不會下載任何拼字字典。

所有其他操作僅在您使用該功能時發生：

- **更新檢查：** Windows 和 Linux 會詢問 `github.com`：此倉庫的「最新發布」位址指向的位置（即最新版本），以及您按下更新時檔案的純下載連結。Android 會向 `api.github.com` 查詢此倉庫的最新發布。在 Windows 和 Linux 上，GitHub 不會將這兩者計入其每小時限制；如果它曾經顯示「次數過多」，應用程式會告訴您再次嘗試的時間。
- **✨ 解釋它（可選，AI 一開始為「關閉」）：** 將報告作為文字（不含序列號或 MAC 位址）傳送到您選擇的 AI：`api.anthropic.com`（Claude，您的金鑰）、`openrouter.ai`（OpenRouter，您的金鑰）、您輸入的位址（其他服務，您的金鑰）或 `127.0.0.1:11434`（這台電腦上的 Ollama：不會有任何內容離開它）。
- **重新取得（配置編輯器、比較、排名；網際網路開啟）：** 從 `raw.githubusercontent.com` 下載最新的元件清單，即此儲存庫的 `web/parts.js`。不會傳送任何關於您電腦的資訊。
- **能執行這款遊戲嗎？（檢查；網際網路開啟）：** 當您按下 **檢查** 時，您輸入的名稱會傳送到 Steam 商店的搜尋（`store.steampowered.com`），然後從商店中該遊戲的詳細資料讀取其需求。不會傳送任何關於您電腦的資訊：比較會在應用程式內進行。
- **備份到 WebDAV / Nextcloud（可選，預設關閉）：** 每個副本僅在網際網路開啟時，連同您的使用者名稱和密碼傳送到您輸入的位址。
- **搜尋 ↗：** 在您點擊時，在您的瀏覽器中開啟 `duckduckgo.com` 或零件製造商的網站。

- **aGoldenHub 卡片和欄**（設定 → aGoldenHub）：卡片顯示其他公開的 aGolden 應用程式之一，並連結至 [aGoldenHub](https://github.com/SirGoldenTaco/agoldenhub-public)；**在應用程式底部顯示 aGoldenHub 欄**（預設關閉）會新增一個瀏覽它們的欄。兩者都是純連結：直到您點擊其中一個，才不會載入或傳送任何內容。

這是程式碼中完整的地址列表。沒有帳戶、沒有廣告、沒有分析，也沒有日誌伺服器。如果您新增 AI 金鑰，它會保留在您的裝置上，並且僅傳送到它所屬的服務（使用 Claude 時，每個答案在您自己的 Claude Console 帳戶中花費幾美分）。

## 彈出視窗和命令視窗

每個問題和訊息都是應用程式自己的彈出視窗，具有其獨特的外觀。 命令視窗僅在兩種情況下顯示，且應用程式內彈出視窗會先告知其作用：在更新安裝時（**更新至 v…**、**強制更新** 或 **按下「檢查更新」時立即安裝**：Windows 自己的命令提示字元會等待應用程式關閉，將新版本置換舊 .exe，重新開啟應用程式並自行關閉），以及在「危險區域」中的 **重置應用程式** / **解除安裝**（在應用程式關閉後完成任務）。

**強制關閉**（當您開啟第二個副本時，而第一個副本已開啟時提供）：如果開啟的副本以系統管理員身分執行，且 Windows 拒絕關閉它，則會顯示彈出視窗並先詢問。 只有在按下 **是** 之後，應用程式才會一次性啟動 Windows PowerShell，且不顯示視窗，以向 Windows 請求系統管理員權限（Windows 會顯示自己的問題）並關閉該副本；不會執行任何其他操作。 **否** 將保持所有內容不變。

**確認退出…?** 問題（當 **退出前詢問** 已開啟時）有一個 **不再詢問** 核取方塊：勾選它並按下 **退出** 會關閉 **退出前詢問**，而「設定」會將其重新開啟。 沒有其他彈出視窗具有此核取方塊；「危險區域」以及任何移動或刪除檔案的動作都會每次詢問。

## 親自驗證

- **程式碼：** 應用程式執行的所有內容都位於此儲存庫中 (`desktop/` 和 `web/` 適用於 Windows 和 Linux，`android/` 適用於 Android)。
- **由 GitHub 建立：** 每個版本都是由 GitHub Actions 從此程式碼建立的 ([`.github/workflows/build.yml`](.github/workflows/build.yml))，在 GitHub 自己的機器上；沒有任何手動上傳內容。每個版本都會命名提交並連結到確切的建置。
- **簽署證明：** GitHub 會簽署記錄，指出哪個建置產生了每個檔案。使用 [GitHub CLI](https://cli.github.com)：

  ```
  gh attestation verify aGoldenSpecs.exe -R SirGoldenTaco/agoldenspecs-public
  gh attestation verify aGoldenSpecs.apk -R SirGoldenTaco/agoldenspecs-public
  gh attestation verify aGoldenSpecs.AppImage -R SirGoldenTaco/agoldenspecs-public
  ```

- **SHA-256 和 VirusTotal：** 每次發布都會列出每個文件的 SHA-256 雜湊值，並連結到其 VirusTotal 掃描結果（約 70 種防毒引擎）。
- **沒有日誌伺服器：** 此應用程式沒有傳送日誌或報告的地址。
- **Android 簽署金鑰** 僅屬於 aGolden 公開版本；其憑證名稱沒有指定任何人 (`CN=aGolden public edition`)。
- **自行構建：** 分支儲存庫並執行 *Build apps* 工作流程，或在您的電腦上：

  Windows (Node.js 22)：

  ```
  cd desktop
  xcopy /E /I ..\web web
  npm install
  npm run dist
  ```

Linux (Node.js 22)：

  ```
  cd desktop
  cp -r ../web web
  npm install
  npm run dist:linux
  ```

Android (JDK 17、Android SDK、Gradle 8.9)：

  ```
  cd android
  gradle :app:assembleRelease
  ```

## Removing it

> ⚠️ **重置應用程式** 和 **解除安裝** 無法撤銷：它們會刪除其設定、您的金鑰、儲存的配置和保留的掃描。**您保存的檔案會保留**，除非您勾選下方方塊；備份的副本（`Backups` 以及您選擇的位置）也會保留：如果您想移除它們，請自行刪除。

**從應用程式：** 設定 → **危險區域**（深紅色，摺疊直到您展開它）。按下按鈕 3 次，然後應用程式會再次詢問並顯示會刪除和保留的內容；除非您說「是」，否則不會發生任何情況。

- **重置應用程式** 會清空其 `Settings` 資料夾並重新開啟它。
- **解除安裝** 會移除其 `Settings` 和 `bin`、其捷徑以及與 Windows 一起啟動（Linux：登入時），然後會告訴您
  .exe 檔案的位置（它也只會在位於應用程式資料夾內時才被刪除；否則請自行刪除）。
  **您保存的報告會保留**，除非您勾選 **同時刪除我的保存檔案（N 個檔案，X MB）**（預設未勾選）。您自行選擇的資料夾永遠會保留。應用程式的資料夾只有在其中沒有任何內容時才會被刪除。

**手動移除：**

**Windows：** 關閉它（包括從系統匣），然後刪除您放置的 `aGoldenSpecs.exe`，再刪除 `C:\Users\<you>\aGolden\aGoldenSpecs`
（其 `Files` 資料夾包含您保存的內容：如果您想要保留，請保留它）。如果您開啟了 *開機時自動啟動*，請先關閉它。

**Linux：** 關閉它（包括從系統匣），然後刪除 `aGoldenSpecs.AppImage`，再刪除 `~/aGolden/aGoldenSpecs`。如果您開啟了 *登入時自動啟動*，
請先關閉它（或刪除其在 `~/.config/autostart` 中的檔案）。儲存在您系統金鑰圈中的金鑰會保留在那裡，直到您使用桌面金鑰圈應用程式移除它。

**Android：** 設定 → 危險區域 → **解除安裝**（具有相同的方塊：勾選時，您在
`Documents/aGoldenApps/aGoldenSpecs` 中的保存檔案會立即刪除，即使您之後取消 Android 自身的解除安裝），或像解除安裝任何應用程式一樣解除安裝它（長按其圖示 → 解除安裝）：其設定和金鑰會隨之消失；您保存的檔案在
`Documents/aGoldenApps/aGoldenSpecs` 中會保留。

## Notes

- Windows 10 / 11 (64 位元), Linux (64 位元), Android 10 或更新版本, Android TV / Google TV。
- 某些細節取決於硬體回報的資訊 (筆記型電腦、虛擬機器和電視回報的資訊較少)。
- 這是一個個人愛好專案，按現狀提供，不提供任何保固。
- 發現錯誤了嗎？[開啟一個 Issue](../../issues/new/choose) (請勿包含個人資訊)。 發現安全問題嗎？請參閱 [SECURITY.md](.github/SECURITY.md)。

## 有哪些變更

請參閱 [CHANGELOG.md](CHANGELOG.md)。每次發布也會列出自前一次發布以來變更的檔案，並提供連結至逐行比較的頁面。

## Licence

[MIT](LICENSE)。

## About

設備執行環境規格報告（Windows 和 Linux 電腦、Android 手機、平板電腦和電視），儲存為圖片和文字檔。無需帳戶，不追蹤。
