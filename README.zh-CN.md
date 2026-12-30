<!-- source-sha256: 23c2b5531302c3e9dd777c647f5c9e52c701721ee2558e6fc43ca2b1fed642ce -->
> 本页面为机器翻译，可能存在错误。以英文页面为准：[README.md](README.md)

<p align="center"><img src="docs/screenshots/banner.png" alt="aGoldenSpecs" width="100%"></p>

# aGoldenSpecs

一份关于其运行设备的规格报告：Windows 和 Linux 电脑、Android 手机和平板电脑，以及 Android TV / Google TV。

可用且开源。下载版本由 GitHub 根据本仓库中的代码构建，您可以自行验证（参见 [自行检查](#checking-it-yourself)）。

## 语言

[English](README.md) · [Français](README.fr.md) · [Español](README.es.md) · [Deutsch](README.de.md) · [Português (Brasil)](README.pt-BR.md) · [Italiano](README.it.md) · [Nederlands](README.nl.md) · [Polski](README.pl.md) · [Русский](README.ru.md) · [Українська](README.uk.md) · [Türkçe](README.tr.md) · [日本語](README.ja.md) · [한국어](README.ko.md) · [简体中文](README.zh-CN.md) · [繁體中文](README.zh-TW.md)

15 种语言：English、Français、Español、Deutsch、Português (Brasil)、Italiano、Nederlands、Polski、Русский、Українська、Türkçe、日本語、한국어、简体中文 和 繁體中文。法语为人工撰写；其余语言由 AI 模型翻译（使用本地模型，以及针对 2.0 版本以来的新增行使用 Claude），随后经过校对：部分语句可能略显生硬。
欢迎提出更正（请提交 issue）。

应用启动时会使用设备语言（若支持），否则使用英语。**设置 → Language** 可随时更改：这是一个可折叠的菜单，带有搜索框，每种语言均以该语言自身的名称显示。所有文本都包含在应用内部（`web/lang/`）：没有在线翻译，也没有任何下载。屏幕上的报告，包括图片和 .txt 报告，都会遵循所选语言（标题、标签和数值；模型名称保持原样）。在 Android 上，由多个部分组成的某些值仍可能显示为英语。

## 特别感谢

- **Leyley** ([@ThatGirlLeyley](https://github.com/ThatGirlLeyley)): 人类大脑，测试与创意
- **ryuuko-kryoto** ([@ryuuko-kryoto](https://github.com/ryuuko-kryoto)): 人类大脑，测试与创意
- **licorecoil** ([@licorecoil](https://github.com/licorecoil)): 人类大脑，测试与创意
- **paranoid.K** ([@ParanoidKryoTo](https://github.com/ParanoidKryoTo)): 人类大脑，测试与创意

## 预览

<table>
<tr><td align="center" valign="top"><a href="docs/screenshots/specs-specs-dark.png"><img src="docs/screenshots/specs-specs-dark.png" width="420" alt="规格屏幕"></a><br><b>规格屏幕</b></td><td align="center" valign="top"><a href="docs/screenshots/specs-build-dark.png"><img src="docs/screenshots/specs-build-dark.png" width="420" alt="构建编辑器"></a><br><b>构建编辑器</b></td></tr>
<tr><td align="center" valign="top"><a href="docs/screenshots/specs-specs-light.png"><img src="docs/screenshots/specs-specs-light.png" width="420" alt="高度详细 （浅色）"></a><br><b>高度详细 （浅色）</b></td><td align="center" valign="top"><a href="docs/screenshots/specs-settings-dark.png"><img src="docs/screenshots/specs-settings-dark.png" width="420" alt="设置"></a><br><b>设置</b></td></tr>
<tr><td align="center" valign="top"><a href="docs/screenshots/specs-speed-dark.png"><img src="docs/screenshots/specs-speed-dark.png" width="420" alt="速度测试"></a><br><b>速度测试</b></td><td align="center" valign="top"><a href="docs/screenshots/specs-phone-amoled.png"><img src="docs/screenshots/specs-phone-amoled.png" width="220" alt="手机外观（AMOLED）"></a><br><b>手机外观（AMOLED）</b></td></tr>
</table>

<sub>截图展示的是应用自身的界面，其中包含一台虚构的电脑和一部虚构的手机（使用真实的部件名称，并非任何人的实际设备）：截图中没有任何内容是从真实计算机中读取的。手机图片是同一页面在手机尺寸下的显示效果。</sub>

## 首次启动

首次打开时（以及更新后一次），简短的**开始设置**会引导您完成所有设置。除非您主动更改，否则不会有任何改动；**保留所有设置并开始**将保持当前状态不变，而 设置 → 开始设置 → **再次运行开始设置** 可重新显示该流程。在电脑上，步骤以顶部路径上的图标形式呈现（点击任意一个即可跳转），每个步骤都会通过**撤销**显示您所做的更改，且“返回”和“下一步”始终可见。在平板上，这是一个快速审阅屏幕；在手机上，每屏显示一组设置。**退出前询问**（位于设置中，默认关闭）会在点击 X 或“退出”时先进行确认。

## 功能

- **规格屏幕：** 以横幅形式展示您的设备及其主要部件和总体评分；在宽屏电脑窗口上，还会显示**当前状态**（处理器、显卡和内存的繁忙程度以及系统盘的占用情况，在屏幕打开期间每 3 秒从本机读取一次）以及每个主要部件的评分卡片。
- **四个级别：** 最小、通用、详细和高度详细。
- **每个部件一张卡片：** 系统、处理器、显卡、内存、主板、驱动器、显示器、网络、音频、电池、摄像头、操作系统……
- **另外四个标签页（Windows 和 Linux）：**
  - **构建编辑器：** 左侧显示您的部件；选择一个部件，然后从完整列表中选择另一个（支持搜索、排序、**仅显示兼容项**），以查看编辑后的 PC 在游戏、工作和日常使用中的评分，**购买前检查**（插槽和主板、内存类型、电源、显卡长度与机箱的匹配、是否会限制显卡性能的处理器）以及 12 款游戏的帧率估算。Windows 无法读取电源、机箱或散热器，因此您需要手动输入一次。**保存为构建**、**获取分享码**、**与我的 PC 比较**、**重置为我的 PC**。处理器、显卡和内存可选择**台式机配件**、**笔记本配件**或**台式机和笔记本**：笔记本芯片（Laptop GPU、Max-Q 和 M 型号）和笔记本内存（SODIMM）也在列表中，并标明仅限笔记本。
  - **比较：** 您保存的构建（可重命名、删除）和分享码。分享码（如 `AGS1-0400-800N-…`）仅包含部件信息：不含名称和序列号。两个评分并排显示，按部件和使用场景分类。
  - **排名：** 您的 PC 在 5,000 台典型 PC 中的位置，支持搜索和筛选，显示您最弱的部件以及更换部件后的排名变化。典型 PC 是根据每个部件的普及程度生成的（基于 Steam 硬件调查数据，保存在应用内部）：它们不是真实用户的 PC。
  - **检查：** 警告（驱动器空间不足、驱动器健康状态、内存低于额定速度或单条内存、旧版 BIOS、机械硬盘、电池损耗）、**还能容纳什么**（内存插槽、驱动器、屏幕、USB、电源）、**自上次扫描以来的变化**（每天保留一次扫描记录，最多保留最近 30 次）以及**能运行这款游戏吗？**（参见*它通过互联网发送什么*）。
  - 评分来自应用内部的部件列表（`web/parts.js`）；**重新获取**会从本仓库获取该文件的最新版本。
- **速度测试（单独的标签页，手机和平板上也有）：** 此连接的延迟、下载和上传，适合做什么（视频通话、4K 电影、在线游戏、下载 100 GB 游戏要多久），以列表或图表显示的以往测试，以及可分享的图片或文本。只有在您按下 **开始测试** 时才会运行，并且需要打开互联网（初始为关闭）；关闭时，该按钮会打开这项设置。
- **保存为 JPEG + TXT：** `C:\Users\<you>\aGolden\aGoldenSpecs\Files`（Windows）或 `~/aGolden/aGoldenSpecs/Files`（Linux），或您选择的文件夹（参见*它保存在哪里*）；Android 上为 `Documents/aGoldenApps/aGoldenSpecs`：包含所有硬件的图片和相同的文本列表。
- **快速概览图片：** 一张用于分享的图片。在宽屏窗口上，它位于报告旁边，显示保存时的确切样式，并配有**保存图片**和**复制图片**按钮（仅在按下时复制到剪贴板）。上方是四个级别对应的四张小图：点击其中一个即可选择级别。在窄屏窗口上，**快速概览图片**按钮用于保存。它跟随您选择的级别，并包含该级别报告中的内容：最小级别仅显示六个主要部件的名称；其他级别显示每个部件和每个项目（每个驱动器、每个屏幕）及其具体参数。没有任何内容被裁剪或汇总，因此图片大小随级别增加而增大。级别名称显示在图片底部。
- **可安全分享：** 设备自己的名称（例如“Alex 的电脑”）永远不会显示或保存，而是显示制造商和型号。蓝牙设备的名称不会出现在页面、保存的文件、文件名和概览图片中，直到您在**规格**屏幕上按下**显示个人信息**或开启**设置 → 隐私 → 显示个人信息（蓝牙设备名称）**（默认关闭）。
- **添加“由…制作”链接（可选，默认关闭）：** 规格屏幕上的一个复选框。勾选后，保存的图片和文本末尾会附带指向本仓库的链接；未勾选时，仅显示应用名称和版本，不含链接。
- **搜索 ↗：** 位于每个部件旁边：针对该部件的搜索（如果已知制造商，则在其官方网站上搜索），在您的浏览器中打开。
- **✨ 解释一下（可选，AI 默认关闭）：** 由您选择的 AI 提供设备擅长和薄弱的方面，以及优先升级建议。
- **互联网默认关闭。** 设置 → AI/互联网 → **互联网** 在您首次打开应用时处于关闭状态：**重新获取**不可见，**能运行这款游戏吗？** 显示*此应用中互联网已关闭*，直到您开启它。再次关闭时，会首先列出所有停止的功能。不受此开关影响的功能：*检查更新*（其自身的开关位于更新设置下）。
- **AI 默认关闭。** 设置 → AI/互联网 → **谁回答 ✨** 默认为**关闭**：✨ 按钮不可见，且永远不会向 AI 发送任何内容。选项包括：**Claude**（您自己的 Claude API 密钥）、**OpenRouter**（您自己的 OpenRouter 密钥；免费或付费模型）、**其他服务**（您输入的任何 OpenAI 兼容地址和密钥）以及**本机（Ollama）**（本计算机上的模型：数据不离开本机）。当互联网关闭时，只有 Ollama 可以回答。
- **备份（可选，默认关闭，Windows、Linux 和 Android）：** 设置旁边的保存图标。应用设置的副本（您的密钥仅保存在用密码锁定的副本中）会发送到您选择的位置：**一个文件夹**（OneDrive、Google Drive 或 Dropbox 文件夹也可用）、**一个 USB 驱动器**（插入时复制）或 **WebDAV / Nextcloud**（您输入的地址；仅在互联网开启时可用）。**每次更改**、**每天一次**或**仅当我按下时**；每个位置保留最近 10 份副本，并且每份副本也会保存在 `C:\Users\<you>\aGolden\aGoldenSpecs\Backups` 中。**用密码锁定**：副本经过加密（AES-256-GCM，密钥由您的密码通过 scrypt 生成）；密码无法恢复。**比较**显示副本将带来的更改，**恢复**将其还原（首先会创建当前状态的副本）。每份副本使用一个虚构标签（如 *PC 4F2A*）来命名设备，绝不使用您 PC 的名称。
- **设置 → 日志（Windows 和 Linux）：** 应用仅在本机上保留一份简短的错误列表（`Settings\logs\errors.txt`，最大 512 KB，保留一个较旧的文件；重置会清空它）。不会发送任何内容。**导出我的日志**会先移除个人详细信息（您的用户名、此计算机的名称、您的主文件夹、电子邮件和互联网地址、密钥）后保存副本，并在保存前显示。
- **宽屏窗口上的设置：** 每个组都是一张卡片，分为 2 或 3 列，顶部有一个搜索框（也能找到近似匹配项），底部横跨更新和危险区域。**应用位置**显示 .exe（AppImage），并配有**显示**和**移动…**按钮。
- **触摸屏：** 向左或向右滑动以切换标签页。点击图片预览可放大显示。
- **无序列号、无 MAC 地址、无 IP 地址、无 Wi-Fi 名称：** 它们永远不会被收集。如果 Windows 未报告网络适配器的速度，则显示**未知**，而不是虚构的数字。
- **单独保存报告（可选，默认关闭）：** 当有变化时保存新报告。关闭时：仅在按下保存时保存报告。
- **更新：** *检查更新*（位于顶部和设置 → 更新中；Android：下拉）会打开一个显示每个步骤的屏幕；仅在按下更新时安装。*应用启动时检查更新*是可选的。*当我按下检查更新时立即安装*（设置 → 更新，默认关闭）会安装由您发起的检查找到的版本。
- **您的外观：** 浅色、深色和 AMOLED 主题、文本大小、动效、托盘选项和*随 Windows 启动*（Linux：*登录时启动*），默认全部关闭。在 Linux 上，托盘图标需要 AppIndicator 支持（在 GNOME 上，需要扩展）。

**所有功能初始均为关闭状态。** 首次打开应用时，设置中的所有开关均处于关闭状态（包括“互联网”，以及 AI 设置为“关闭”），并且在你开启“互联网”并点击某项操作（或点击 *检查更新*）之前，应用不会连接网络。在你手动选择主题之前，主题将跟随设备的浅色 / 深色设置。

## 下载并运行

### Windows 10 / 11 (64 位)
1. 从[最新发行版](https://github.com/SirGoldenTaco/agoldenspecs-public/releases/latest)下载 **`aGoldenSpecs.exe`**。
2. 运行它。无需安装。
3. 该文件未进行代码签名（每年都需要付费），因此 Windows 可能会显示 *"Windows 已保护你的电脑"*：点击 **更多信息 → 仍要运行**。若要确认该文件确实是由此代码构建的，请参阅[自行检查](#checking-it-yourself)。

### Linux (64 位)
1. 从[最新发行版](https://github.com/SirGoldenTaco/agoldenspecs-public/releases/latest)下载 **`aGoldenSpecs.AppImage`**。
2. 使其可执行：右键点击 → 属性 → *允许作为程序执行*，或运行 `chmod +x aGoldenSpecs.AppImage`。
3. 打开它。无需安装，无需管理员权限。如果无法打开，请从终端启动以查看原因；某些系统需要 FUSE 2 才能运行 AppImage（Ubuntu 24.04 或更高版本：`sudo apt install libfuse2t64`）。

### Android 10 或更高版本（手机、平板、电视）
1. 在手机上从[最新发行版](https://github.com/SirGoldenTaco/agoldenspecs-public/releases/latest)下载 **`aGoldenSpecs.apk`**。
2. 打开它，并在 Android 提示时允许浏览器安装应用。
3. 安装。更新仅来自此仓库。

或者从 [aGoldenHub](https://github.com/SirGoldenTaco/agoldenhub-public) 安装，它会安装并更新所有 aGolden 应用。

.exe 和 AppImage 可以从你放置它们的任何文件夹运行，并且你可以随时移动它们：应用保留的内容位于其自己的文件夹中（参见[它在哪里保存内容](#where-it-keeps-things)），而不是在其旁边。

## 数据存放位置

- **Windows：** 应用保留的所有内容都位于您 Windows 账户下的一个文件夹中：`C:\Users\<you>\aGolden\aGoldenSpecs`：
  `Settings`（其设置、窗口位置、如果您添加的任何密钥、您保存的构建以及您输入的部分、Checks 每天一次扫描（最新的 30 个，仅限部件）、您检查过的游戏、您的速度测试（最新的 100 次），以及如果您按下 *Fetch again* 时的部件列表，还有包含其自身错误的 `logs`）、`Files`（您保存的报告，除非您选择其他文件夹）、`Backups`（仅当您使用 Backup 时）以及，如果应用需要辅助程序，`bin`（每次启动前都会与其
  SHA-256 进行校验；不会从临时文件夹运行任何内容）。只有您的账户可以打开它，因此共享 PC 上的每个账户都有自己独立的文件夹。
- **Linux：** 相同，位于 `~/aGolden/aGoldenSpecs`。
- **Android：** 设置和密钥保留在应用内部；您保存的文件位于 `Documents/aGoldenApps/aGoldenSpecs`（旧文件夹会一次性移动至此；Android 不允许移动的文件将保留在原处）。
- **.exe（或 AppImage）可以放在任何文件夹中**，您可以随时移动它：没有任何内容依赖于其所在位置。它永远不会自行移动。
- **来自早期版本：** 其设置会一次性从 `%APPDATA%\aGoldenSpecs`（Linux `~/.config/aGoldenSpecs`）移动到这里；
  只有在副本经过校验后，旧文件夹才会被删除。早期版本使用且仍包含文件的文件文件夹将继续被使用（没有任何内容会自行移动）。
- **密钥和密码（您的 AI 密钥，以及 WebDAV 和 Backup 密码）以加密方式保存：** 在 Windows 上使用 Windows 针对您账户的自身保护（DPAPI），在 Linux 上使用系统密钥环（如果没有密钥环：仅在应用运行时有效，因此下次您需要重新输入），在 Android 上使用 Android Keystore。
  早期版本以纯文本保存的密钥在首次读取时会被加密。

**设置 → 文件保存位置 → 更改…** 可选择另一个文件夹；**使用默认** 返回默认设置。当您更改时，应用会询问是否移动已保存的内容：不会从您选择的文件夹移动任何内容（仅从其自身的 Files 文件夹移动）；该文件夹中的其他内容将保留，如果其中没有属于应用自身的内容，则不会询问。设置 → **此应用的文件夹** → **打开** 显示应用本身的位置。

## 它在你的电脑上会动什么

### Windows
| | |
|---|---|
| **读取** | 通过开源 `systeminformation` 库（该库会向 Windows 本身查询，例如使用 WMI）读取硬件和 Windows 信息。不会更改任何内容。当“规格”屏幕显示**当前**时，处理器、内存和系统盘负载每 3 秒刷新一次。 |
| **运行** | 仅用于**当前**屏幕的图形性能仪表，且仅当存在 NVIDIA 显卡时：在该屏幕打开期间，每 3 秒运行一次 `nvidia-smi`（NVIDIA 官方工具，随其驱动程序安装），以读取显卡的繁忙程度。无窗口弹出，不更改任何内容；若未安装该工具，仪表将显示未知。 |
| **来自 aGoldenHub 的说明** | 在应用运行期间，它大约每秒两次检查其自身 `设置` 文件夹中的两个小型说明文件：`quit.txt`，由 [aGoldenHub](https://github.com/SirGoldenTaco/agoldenhub-public) 在更新、卸载或关闭应用前留下，或由本应用的第二个副本在您选择其**强制关闭**时留下（此时已打开的副本将以正常方式退出）；以及 `raise.txt`，由 aGoldenHub 在您点击该应用（当它已打开时）留下（应用将置于前台）。应用会删除该说明文件且不从中读取任何内容；启动时也会删除残留的说明文件。没有任何数据上传至网络。 |
| **写入** | `C:\Users\<you>\aGolden\aGoldenSpecs\Files`（您保存的报告）和 `C:\Users\<you>\aGolden\aGoldenSpecs\Settings`（设置、窗口位置、您添加的任何密钥（加密）、已保存的构建、输入的部分、Checks 的每日一次扫描、已检查的游戏、速度测试）。仅在启用备份时：其在 `C:\Users\<you>\aGolden\aGoldenSpecs\Backups` 以及您选择的文件夹或 USB 驱动器中的副本。 |
| **开始菜单项** | 应用第一次显示通知时，Windows 会为它建立一个开始菜单项。应用每次启动时都会检查该项（以及固定到任务栏的副本）是否打开您保留的 `.exe`，这样更新后图标和该项仍然有效。开始菜单中的其他内容不会被改动。 |
| **对 Windows 的更改** | 仅当您开启*随 Windows 启动*时：在您的用户启动列表中创建一个条目（任务管理器 → 启动应用），关闭时移除。 |
| **管理员权限** | 从不请求。 |

### Linux
| | |
|---|---|
| **读取** | 通过开源 `systeminformation` 库读取硬件和系统信息（该库读取 Linux 自身的文件和工具，例如 `/proc`、`/sys` 和 `lsblk`）。不会更改任何内容。部分详细信息（内存模块、主板和 BIOS）仅系统管理员可读取，因此可能缺失；应用从不请求管理员权限。**当前**在显示期间每 3 秒读取一次负载，如果 NVIDIA 显卡支持（如在 Windows 上那样），则运行 `nvidia-smi` 以获取图形仪表数据。 |
| **写入** | `~/aGolden/aGoldenSpecs/Settings`（设置、窗口位置、如果您添加的任何密钥、加密、已保存的构建、输入的部件、Checks 每天一次的扫描、已检查的游戏、速度测试），以及 `~/aGolden/aGoldenSpecs/Files`（您保存的报告）。仅在启用备份时：其在 `~/aGolden/aGoldenSpecs/Backups` 以及您选择的文件夹或 USB 密钥中的副本。在您选择的更新安装期间：新的 `.AppImage` 会下载到您正在运行的文件旁边并覆盖重命名。 |
| **对系统的更改** | 仅当您开启 *登录时启动* 时：在 `~/.config/autostart` 中创建一个文件，关闭时移除。 |
| **管理员权限** | 从不请求。 |

### Android
| | |
|---|---|
| **读取** | Android 的硬件和系统信息。 |
| **写入** | `Documents/aGoldenApps/aGoldenSpecs`（您保存的报告）及其自身的私有存储。仅在开启备份时：其设置的副本保存在您选择的文件夹中。 |
| **权限** | 互联网；Wi-Fi 状态（Wi-Fi 适配器的详细信息）；安装其自身更新（Android 会询问）。 |
| **根目录（可选）** | 仅当您允许时：添加 Android 仅向 root 显示的详细信息（例如存储分区大小），使用 `cat` / `blockdev` 读取。不会更改任何内容。 |

## 它通过互联网发送的内容

**默认情况下：** 什么都不发送。**互联网**（设置 → AI/互联网）初始为关闭状态：在开启之前，*再次获取*、*能运行这款游戏吗？*、*速度测试*、WebDAV 备份以及在线 AI 选项均不会联网。更新有独立的开关：只有在你按下 *检查更新*（Windows 和 Linux；或在 Android 上向下拉）时才会检查更新，或者如果你开启了 *应用启动时检查更新*，则每次打开应用时都会检查。它绝不会自动安装：你需要按下 更新，除非你开启了 *按下检查更新后立即安装*（此时你发起的检查会安装找到的内容）。

- **在 Windows 上，** 内置拼写检查器是关闭的，因此应用打开时不会下载拼写词典。

其他所有内容仅在你使用相应功能时发生：

- **更新检查：** Windows 和 Linux 会向 `github.com` 请求：指向此仓库“最新发行版”地址（即最新版本）的位置，以及当你按下 更新 时该文件的直接下载链接。Android 会向 `api.github.com` 请求此仓库的最新发行版。在 Windows 和 Linux 上，GitHub 不会将这两者计入其每小时限制；如果它返回“太多请求”，应用会告知你重试的时间。
- **✨ 解释一下（可选，AI 初始为关闭）：** 将报告作为文本（不含序列号或 MAC 地址）发送给你选择的 AI：`api.anthropic.com`（Claude，使用你的密钥）、`openrouter.ai`（OpenRouter，使用你的密钥）、你输入的地址（其他服务，使用你的密钥）或 `127.0.0.1:11434`（本机上的 Ollama：数据不会离开本机）。
- **再次获取（构建编辑器、对比、排名；互联网开启）：** 从 `raw.githubusercontent.com` 下载此仓库中最新的部件列表 `web/parts.js`。不会发送任何关于你电脑的信息。
- **能运行这款游戏吗？（检查；互联网开启）：** 当你按下 **检查** 时，你输入的名称会发送到 Steam 商店的搜索（`store.steampowered.com`），然后从商店中该游戏的详情页面读取其配置要求。不会发送任何关于你电脑的信息：对比是在应用内完成的。
- **速度测试（互联网开启）：** 当您按下 **开始测试** 时，应用会通过 Cloudflare 的速度测试服务器（`speed.cloudflare.com`）下载和上传没有意义的测试数据：最多 40 MB（小）、260 MB（标准）或 650 MB（长）。Cloudflare 会看到您的互联网地址，与您打开的任何网站一样；应用不会附加任何有关您设备的信息。它从不读取、保存或分享您的地址、运营商或所在位置。**停止** 会立即结束测试。
- **备份到 WebDAV / Nextcloud（可选，关闭）：** 每个备份副本都会发送到你输入的地址，附带你的用户名和密码，且仅在互联网开启时进行。
- **搜索 ↗：** 仅在点击时，会在你的浏览器中打开 `duckduckgo.com` 或部件制造商的网站。

- **aGoldenHub 卡片和栏**（设置 → aGoldenHub）：该卡片展示其他公开的 aGolden 应用之一，并包含指向
  [aGoldenHub](https://github.com/SirGoldenTaco/agoldenhub-public) 的链接；**在应用底部显示 aGoldenHub 栏**（初始为关闭状态）会添加一个用于浏览这些应用的栏。两者均为
  普通链接：在您点击之前，不会加载或发送任何内容。

以上就是代码中所有地址的完整列表。没有账户、没有广告、没有分析功能，也没有日志服务器。如果您添加了 AI 密钥，它将保留在您的设备上，并仅发送到其所属的服务（对于 Claude，每次回答会在您自己的 Claude Console 账户上产生几分钱的费用）。

## 弹窗与命令窗口

每个问题和消息都是应用自身的弹窗，拥有独立的外观。命令窗口仅在两种情况下显示，且应用内的弹窗会先行说明，并解释其作用：当更新正在安装时（**Update to v…**、**Force update**，或**Install right away when I press Check for updates**：Windows 自带的命令提示符会等待应用关闭，将新版本替换旧的 .exe，重新打开应用并自行关闭），以及在危险区域中的 **Reset the app** / **Uninstall**（应用关闭后完成操作）。

**Force close**（当已有一个实例在运行时，再次打开第二个副本时提供）：如果正在运行的副本以管理员身份运行且 Windows 拒绝关闭它，弹窗会说明情况并先询问。只有在点击 **Yes** 后，应用才会启动一次 Windows PowerShell（无窗口），向 Windows 请求管理员权限（Windows 会显示其自身的询问）并关闭该副本；不会执行任何其他操作。**No** 则保持现状。

**Quit …?** 询问（在 **Ask before quitting** 开启时显示）包含一个 **Don't ask again** 复选框：勾选它并点击 **Quit** 会关闭 **Ask before quitting**，而 设置 会将其重新开启。其他弹窗没有此类复选框；危险区域以及任何移动或删除文件的操作每次都会询问。

## 自行验证

- **代码：** 应用运行的所有内容都在本仓库中（Windows 和 Linux 使用 `desktop/` 和 `web/`，Android 使用 `android/`）。
- **由 GitHub 构建：** 每个版本均由 GitHub Actions 基于此代码（[`.github/workflows/build.yml`](.github/workflows/build.yml)）在 GitHub 自己的机器上生成；没有任何内容通过手动上传。每个版本都会注明提交信息并链接到确切的构建。
- **签名证明：** GitHub 会对生成每个文件的构建记录进行签名。使用 [GitHub CLI](https://cli.github.com)：

  ```
  gh attestation verify aGoldenSpecs.exe -R SirGoldenTaco/agoldenspecs-public
  gh attestation verify aGoldenSpecs.apk -R SirGoldenTaco/agoldenspecs-public
  gh attestation verify aGoldenSpecs.AppImage -R SirGoldenTaco/agoldenspecs-public
  ```

- **SHA-256 和 VirusTotal：** 每个版本都会列出每个文件的 SHA-256，并链接其 VirusTotal 扫描结果（约 70 个杀毒引擎）。
- **无日志服务器：** 该应用没有用于发送日志或报告的地址。
- **Android 签名密钥** 仅属于 aGolden 公共版本；其证书未指定任何个人（`CN=aGolden public edition`）。
- **自行构建：** fork 该仓库并运行 *Build apps* 工作流，或在您的电脑上：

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

> ⚠️ **重置应用** 和 **卸载** 无法撤销：它们会删除其设置、你的密钥、已保存的构建、速度测试、保留的扫描记录以及其错误日志。除非你勾选下方的复选框，否则**你保存的文件会保留**，备份的副本（`Backups`，以及你选择的位置）也会保留：如果你想让它们消失，请自行删除。

**从应用内：** 设置 → **危险区域**（深红色，默认折叠，需展开）。按按钮 3 次，然后应用
会再次询问并准确显示哪些内容会被删除、哪些会保留；除非你点击“是”，否则不会发生任何操作。

- **重置应用** 会清空其 `Settings` 文件夹并重新打开它。
- **卸载** 会移除其 `Settings` 和 `bin`、其快捷方式以及开机自启（Linux：登录时自启），然后告诉你
  .exe 的位置（仅当它位于应用文件夹内时才会被删除；否则请自行删除）。
  **你保存的报告会保留**，除非你勾选 **同时删除我保存的文件（N 个文件，X MB）**（初始状态为未勾选）。你
  自行选择的文件夹始终会保留。仅当应用文件夹内没有其他内容时，该文件夹才会被删除。

**手动操作：**

**Windows：** 关闭它（包括从托盘关闭），然后删除你放置的 `aGoldenSpecs.exe`，接着删除 `C:\Users\<you>\aGolden\aGoldenSpecs`
（其 `Files` 文件夹包含你保存的内容：如果想保留，请保留它）。如果你开启了 *随 Windows 启动*，请先将其关闭。

**Linux：** 关闭它（包括从托盘关闭），然后删除 `aGoldenSpecs.AppImage`，接着删除 `~/aGolden/aGoldenSpecs`。如果你开启了 *登录时启动*，
请先将其关闭（或删除 `~/.config/autostart` 中的相应文件）。保存在系统密钥环中的密钥会一直保留，直到你使用桌面的密钥环应用将其移除。

**Android：** 设置 → 危险区域 → **卸载**（带有相同的复选框：如果勾选，你保存在
`Documents/aGoldenApps/aGoldenSpecs` 中的文件会立即被删除，即使你随后取消了 Android 自身的卸载），或者像任何应用一样卸载它（长按其图标 → 卸载）：其设置和密钥会随之移除；你保存在
`Documents/aGoldenApps/aGoldenSpecs` 中的文件会保留。

## 备注

- Windows 10 / 11（64 位）、Linux（64 位）、Android 10 或更高版本、Android TV / Google TV。
- 某些细节取决于硬件报告的内容（笔记本电脑、虚拟机和电视报告的信息较少）。
- 这是一个业余项目，按原样提供，不提供任何保修。
- 发现 bug？[提交 issue](../../issues/new/choose)（请勿在其中包含个人详细信息）。遇到安全问题？请参阅 [SECURITY.md](.github/SECURITY.md)。在应用中：**设置 → 提出建议或报告错误**（会打开此页面；应用本身不发送任何内容）。

## 更新内容

参见 [CHANGELOG.md](CHANGELOG.md)。每个版本还会列出自上一版本以来更改的文件，并提供逐行对比的链接。

## 许可证

[MIT](LICENSE).

## 关于

生成设备（Windows 和 Linux 电脑、Android 手机、平板及电视）的规格报告，并保存为图片和文本文件。无需账户，无追踪。
