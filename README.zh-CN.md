<!-- source-sha256: 241ed2a3ad5c9da6d14244a5ca019924191cb110039c06ab3346427b584075ef -->
> 本页面为机器翻译，可能存在错误。以英文页面为准：[README.md](README.md)

# aGoldenSpecs

关于它运行的设备的规格报告：Windows 和 Linux 电脑、Android 手机和平板电脑，以及 Android TV / Google TV。

免费且开源。下载内容由 GitHub 根据此仓库中的代码构建，您可以自行验证 (请参阅 [自行验证](#checking-it-yourself))。

## 语言

[English](README.md) · [Français](README.fr.md) · [Español](README.es.md) · [Deutsch](README.de.md) · [Português (Brasil)](README.pt-BR.md) · [Italiano](README.it.md) · [Nederlands](README.nl.md) · [Polski](README.pl.md) · [Русский](README.ru.md) · [Українська](README.uk.md) · [Türkçe](README.tr.md) · [日本語](README.ja.md) · [한국어](README.ko.md) · [简体中文](README.zh-CN.md) · [繁體中文](README.zh-TW.md)

15 种语言：英语、法语、西班牙语、德语、巴西葡萄牙语、意大利语、荷兰语、波兰语、俄语、
乌克兰语、土耳其语、日语、韩语、简体中文和繁體中文。法语由人工撰写；其他语言使用 AI 模型翻译（一个本地模型，以及用于 2.0 新增内容的 Claude），然后
进行了检查：少数几行读起来可能有些生硬。欢迎更正（请提交 issue）。

该应用会根据您的设备语言自动打开，如果设备没有设置语言，则会使用英语。**设置 → 语言** 可以随时更改它：一个可折叠的菜单，带有搜索框，每种语言都以其自身名称显示。应用内的所有文本都位于 (`web/lang/`) 目录中：没有任何内容在线翻译，也没有任何内容被下载。屏幕上的报告，包括图片和 .txt 报告，都会跟随语言设置（标题、标签和值；模型名称保持不变）。在 Android 上，由多个部分组成的一些值可能仍然显示为英语。

## 特别感谢

- **Leyley** ([@blankedblaze-a11y](https://github.com/blankedblaze-a11y)): 人类大脑，测试与想法
- **ryuuko-kryoto** ([@ryuuko-kryoto](https://github.com/ryuuko-kryoto)): 人类大脑，测试与想法
- **licorecoil** ([@licorecoil](https://github.com/licorecoil)): 人类大脑，测试与想法
- **paranoid.K** ([@ParanoidKryoTo](https://github.com/ParanoidKryoTo)): 人类大脑，测试与想法

## 预览

<table>
<tr><td align="center" valign="top"><a href="docs/screenshots/specs-specs-dark.png"><img src="docs/screenshots/specs-specs-dark.png" width="420" alt="The Specs screen"></a><br><b>规格屏幕</b></td><td align="center" valign="top"><a href="docs/screenshots/specs-build-dark.png"><img src="docs/screenshots/specs-build-dark.png" width="420" alt="Build editor"></a><br><b>配置编辑器</b></td></tr>
<tr><td align="center" valign="top"><a href="docs/screenshots/specs-specs-light.png"><img src="docs/screenshots/specs-specs-light.png" width="420" alt="Highly detailed (light)"></a><br><b>高度详细（浅色）</b></td><td align="center" valign="top"><a href="docs/screenshots/specs-settings-dark.png"><img src="docs/screenshots/specs-settings-dark.png" width="420" alt="Settings"></a><br><b>设置</b></td></tr>
<tr><td align="center" valign="top" colspan="2"><a href="docs/screenshots/specs-phone-amoled.png"><img src="docs/screenshots/specs-phone-amoled.png" width="220" alt="Phone look (AMOLED)"></a><br><b>手机外观 (AMOLED)</b></td></tr>
</table>

<sub>截图显示的是该应用程序自身的界面，使用的是虚构的电脑和虚构的手机（真实的部件名称，不属于任何人的设备）：其中没有任何内容是从真实电脑读取的。手机图片是同一页面在手机尺寸下的样子。</sub>

## 首次启动

首次打开时（以及更新后一次），一个简短的 **开始设置** 会浏览每个设置。除非您更改它，否则不会有任何更改；**全部保持不变并开始** 会保持所有设置不变，设置 → 开始设置 → **重新开始设置** 会再次显示它。在电脑上，各个步骤是顶部一条路径上的图标（点击任意一个即可跳转到该步骤），每个步骤都会显示您更改的内容并附带 **撤销**，返回和下一步始终可见。在平板电脑上是一个快速检查的界面，在手机上则每屏一个组。**Ask before quitting** (Settings, off) 会使关闭窗口和退出应用首先询问确认。

## 它能做什么

- **规格屏幕：** 以横幅显示你的设备及其主要部件和总分；在较宽的电脑窗口中还会显示 **现在**（处理器、显卡和内存有多忙，以及系统驱动器有多满，在该屏幕打开期间每 3 秒从这台电脑读取一次）以及每个主要部件的评分卡片。
- **四个级别：** 极简、常规、详细和高度详细。
- **每个部件一张卡片：** 系统、处理器、显卡、内存、主板、驱动器、显示器、网络、音频、电池、摄像头、操作系统…
- **另外四个标签页（Windows 和 Linux）：**
  - **配置编辑器：** 左侧是你的部件；选择一个，再从完整列表中挑选另一个（搜索、排序、**仅显示适配的**），即可查看修改后的电脑在游戏、工作和日常使用方面的得分、**购买之前** 检查（插槽和主板、内存类型、电源、显卡长度与机箱是否相容、会拖累显卡的处理器）以及 12 款游戏的 fps 估计。Windows 无法读取电源、机箱或散热器，因此你需要输入一次。**保存为配置**、**获取分享码**、**与我的电脑比较**、**恢复为我的电脑**。
  - **比较：** 你保存的配置（重命名、删除）和分享码。分享码（例如 `AGS1-0400-800N-…`）只包含部件：没有名称，也没有序列号。两个得分并排显示，按部件和按用途。
  - **排名：** 你的电脑在 5,000 台典型电脑中的位置，带有搜索和筛选，以及你最弱的部件和更换它之后的位置。这些典型电脑是根据每个部件的普及程度（Steam Hardware Survey 份额，保存在应用内）虚构的：它们不是真实用户的电脑。
  - **检查：** 警告（驱动器快满、驱动器健康状况、内存低于额定速度或只有一根、旧 BIOS、机械硬盘、电池损耗）、**还能加装什么**（内存插槽、驱动器、屏幕、USB、电源）、**自 … 以来的变化**（与之前的某次扫描比较；每天保留一次扫描，最多保留最新 30 次）以及 **能运行这款游戏吗？**（见 *它通过互联网发送什么*）。
  - 评分来自应用内的部件列表（`web/parts.js`）；**重新获取** 会从此仓库获取该文件的最新副本。
- **保存为 JPEG + TXT：** `C:\Users\<you>\aGolden\aGoldenSpecs\Files` (Windows) 或 `~/aGolden/aGoldenSpecs/Files` (Linux)，或者你选择的文件夹（见 *存储位置*）；Android 上的 `Documents/aGoldenApps/aGoldenSpecs`：一张所有硬件的图片和相同的文本列表。
- **快速摘要图片：** 一张用于分享的图片。在宽窗口中，它位于报告旁边，完全按照保存时的样子，带有 **保存图片** 和 **复制图片**（复制到剪贴板，仅当你按下时）。 在其上方，四个级别是四个小图片：按下其中一个来选择级别。 在窄窗口中，**快速摘要图片** 按钮保存它。 它遵循你选择的级别，并保留报告在该级别的内容：极简显示六个主要部件，每个项目仅显示名称；其他级别显示每个部件和每个项目（每个驱动器、每个屏幕）及其自身的事实。 没有内容被剪裁或汇总，因此图片会随着级别的提高而增长。 级别会写在图片的底部。
- **安全分享：** 你为设备提供的名称（例如“Alex 的电脑”）以及蓝牙设备名称将从页面、保存的文件、文件名和摘要图片中排除；制造商和型号会显示。 它们会一直隐藏，直到你在 Specs 屏幕上按下 **显示个人信息** 或在 **设置 → 隐私 → 显示个人信息（设备、用户和蓝牙名称）** 中打开它，默认情况下是关闭的。
- **添加“制作于”链接（可选，默认关闭）：** Specs 屏幕上的一个复选框。 选中时，保存的图片和文本将以指向此仓库的链接结尾；未选中时，它们会命名应用程序及其版本，但不携带任何链接。
- **搜索 ↗：** 每个部件旁边：在你的浏览器中搜索它（当制造商已知时，在其自己的网站上）。
- **✨ 解释它（可选，AI 一开始为“关闭”）：** 由你选择的 AI 说明设备擅长和薄弱之处，以及首先升级什么。
- **互联网默认关闭。** 设置 → AI/互联网 → **互联网** 在你第一次打开应用时是关闭的：在你打开它之前，**重新获取** 不会显示，**能运行这款游戏吗？** 会显示 *此应用已关闭互联网*。再次关闭它时，会先列出它将停止的所有功能。不受它影响：*检查更新*（在“更新”下有自己的开关）。
- **AI 一开始为“关闭”。** 设置 → AI/互联网 → **由谁回答 ✨** 一开始为 **关闭**：✨ 按钮不会显示，也不会有任何内容被发送到 AI。可选项：**Claude**（你自己的 Claude API 密钥）、**OpenRouter**（你自己的 OpenRouter 密钥；免费或付费模型）、**其他服务**（你输入的任何兼容 OpenAI 的地址和密钥）以及 **这台电脑 (Ollama)**（这台电脑上的模型：不会有任何内容离开它）。互联网关闭时，只有 Ollama 可以回答。
- **备份（可选，默认关闭，Windows 和 Linux）：** 设置旁边的保存图标。应用设置的副本（你的密钥只会包含在用密码锁定的副本中）会保存到你选择的位置：**文件夹**（OneDrive、Google Drive 或 Dropbox 文件夹也可以）、**USB 盘**（插入时复制）或 **WebDAV / Nextcloud**（你输入的地址；仅在互联网开启时）。**每次更改时**、**每天一次** 或 **仅在我点击时**；每个位置保留最近 10 个副本，并且每个副本还会保存在 `C:\Users\<you>\aGolden\aGoldenSpecs\Backups`。**用密码锁定**：副本会被加密（AES-256-GCM，密钥由 scrypt 从你的密码生成）；密码无法找回。**比较** 显示副本会更改什么，**恢复** 会还原它（会先为当前状态创建一个副本）。每个副本用虚构的标签（例如 *PC 4F2A*）命名设备，绝不使用你电脑的名称。
- **宽窗口中的设置：** 每个组都是一张卡片，排成 2 或 3 列，顶部有一个搜索框，“更新”和“危险区域”横跨底部。
- **触摸屏：** 向左或向右滑动即可切换标签页。
- **没有序列号、没有 MAC 地址、没有 IP 地址、没有 Wi-Fi 名称：** 它们从不被收集。 如果 Windows 未报告网络适配器的速度，则显示 **未知** 而不是虚构的数字。
- **单独保存报告（可选，默认关闭）：** 当有更改时保存新的报告。 关闭时：报告仅在你按下保存时保存。
- **更新：** *检查更新*（在顶部以及设置 → 更新；Android：下拉）会打开一个显示每个步骤的界面；仅在你按下更新时安装。 *应用程序打开时检查更新* 是可选的。 *当我按下检查更新时立即安装*（设置 → 更新，默认关闭）会安装你启动的检查找到的版本。
- **你的外观：** 浅色、深色和 AMOLED 主题、文本大小、托盘选项和 *开机启动*（Linux：*登录时启动*），全部默认关闭。 在 Linux 上，托盘图标需要 AppIndicator 支持（在 GNOME 上，一个扩展）。

**一切都从关闭状态开始。** 您第一次打开它时，设置中的每个开关都是关闭的（互联网也是，AI 为“关闭”），并且应用程序在您打开互联网并按下某个内容（或按下 *检查更新*）之前不会在线。主题会跟随您设备的浅色/深色设置，直到您选择一个。

## 下载并运行

### Windows 10 / 11 (64 位)
1. 从 [最新版本](https://github.com/SirGoldenTaco/agoldenspecs-public/releases/latest) 下载 **`aGoldenSpecs.exe`**。
2. 运行它。无需安装。
3. 该文件未进行代码签名（每年都需要为此付费），因此 Windows 可能会显示 *"Windows 保护了您的电脑"*：点击 **更多信息 → 仍然运行**。为了确保该文件确实是由此代码构建的，请参阅 [自行检查](#checking-it-yourself)。

### Linux (64-bit)
1. 从 [最新版本](https://github.com/SirGoldenTaco/agoldenspecs-public/releases/latest) 下载 **`aGoldenSpecs.AppImage`**。
2. 赋予其可执行权限：右键单击 → 属性 → *允许将文件作为程序执行*，或 `chmod +x aGoldenSpecs.AppImage`。
3. 打开它。无需安装，无需管理员权限。如果无法打开，请从终端启动以查看原因；某些系统需要 FUSE 2 才能运行 AppImages（Ubuntu 24.04 或更新版本：`sudo apt install libfuse2t64`）。

### Android 10 或更新版本（手机、平板电脑、电视）
1. 从您的手机上的 [最新版本](https://github.com/SirGoldenTaco/agoldenspecs-public/releases/latest) 下载 **`aGoldenSpecs.apk`**。
2. 打开它，并在 Android 询问时允许您的浏览器安装应用。
3. 安装。更新仅从此仓库获取。

或者从 [aGoldenHub](https://github.com/SirGoldenTaco/agoldenhub-public) 安装，它会安装和更新每个 aGolden 应用。

`.exe` 和 AppImage 可以在您放置它们的任何文件夹中运行，并且您可以随时移动它们：应用保存的内容在其自身的文件夹中 (请参阅 [它保存的位置](#where-it-keeps-things))，绝不在其旁边。

## 它将内容存储在哪里

- **Windows:** 应用保存的所有内容都在您自己的 Windows 帐户的一个文件夹中，`C:\Users\<you>\aGolden\aGoldenSpecs`：
  `Settings`（它的设置、窗口位置、如果您添加了的话您的密钥、您保存的配置和您输入的部件、用于检查的每天一次扫描（最新 30 次，仅部件）、您检查过的游戏，以及如果您按下 *重新获取* 则还有部件列表）、`Files`（您保存的报告，除非您选择另一个文件夹）、`Backups`（仅在您使用备份时）以及，如果应用需要一个辅助程序，`bin`（每次启动前都会检查其
  SHA-256；没有任何内容从临时文件夹运行）。只有您的帐户可以打开它，因此共享 PC 上的每个帐户都有自己的文件夹。
- **Linux:** 相同，位于 `~/aGolden/aGoldenSpecs`。
- **Android:** 设置和密钥保留在应用内部；您保存的文件将转到 `Documents/aGoldenApps/aGoldenSpecs`（较旧的文件夹将移动到那里一次；Android 不允许移动的文件将保持在其原始位置）。
- **.exe（或 AppImage）可以位于任何文件夹中**，您可以随时移动它：没有任何内容依赖于它的位置。它永远不会
  自行移动。
- **从早期版本迁移而来:** 它的设置将从 `%APPDATA%\aGoldenSpecs` (Linux `~/.config/aGoldenSpecs`) 移动到这里一次；
  只有在复制检查通过后才会删除旧文件夹。早期版本使用的仍然包含文件的文件文件夹将继续使用（没有任何内容自行移动）。
- **密钥和密码（您的 AI 密钥，以及 WebDAV 和备份密码）以加密方式保存:** 在 Windows 上，使用 Windows 帐户自身的保护 (DPAPI)，在 Linux 上，使用
  系统密钥环（如果没有密钥环：仅在应用运行时，因此您下次需要重新输入它），在 Android 上，使用 Android 密钥库。
  早期版本以明文保存的密钥将在第一次读取时进行加密。

**设置 → 文件保存位置 → 更改…** 选择另一个文件夹；**使用默认值** 返回。当您更改它时，应用会询问是否要移动已保存的内容：没有任何内容从您选择的文件夹移动（仅从它自己的 Files 文件夹移动）；该文件夹中的任何其他内容都保持不变，如果它没有自己的内容，则不会询问任何内容。设置 → **此应用的文件夹** → **打开** 显示应用本身的位置。

## 它在您的电脑上涉及的内容

### Windows
| | |
|---|---|
| **读取** | 通过开源的 `systeminformation` 库读取硬件和 Windows 信息（它会向 Windows 本身查询，例如使用 WMI）。不进行任何修改。当规格屏幕显示 **现在** 时，每 3 秒读取一次处理器、内存和系统驱动器的负载。 |
| **运行** | 仅用于 **现在** 的显卡仪表，且仅当有 NVIDIA 显卡时：在该屏幕打开期间每 3 秒运行一次 `nvidia-smi`（NVIDIA 自己的工具，随其驱动程序安装），以读取显卡有多忙。不显示窗口，不进行任何修改；没有它时，仪表会显示未知。 |
| **来自 aGoldenHub 的说明** | 在应用程序运行时，它会大约每两秒检查其 `Settings` 文件夹中的两个小注释文件：`quit.txt`，由 [aGoldenHub](https://github.com/SirGoldenTaco/agoldenhub-public) 在更新、卸载或关闭应用程序之前留下，或者当您选择其 **强制关闭** 时（打开的副本然后正常退出），以及 `raise.txt`，由 aGoldenHub 在应用程序已经打开时点击它时留下（它会显示在最前面）。应用程序会删除注释并从中读取任何内容；它也会在启动时删除残留的注释。没有任何内容会上传到网络。 |
| **写入** | `C:\Users\<you>\aGolden\aGoldenSpecs\Files`（您保存的报告）和 `C:\Users\<you>\aGolden\aGoldenSpecs\Settings`（设置、窗口位置、如果您添加了的话您的密钥（已加密）、保存的配置、输入的部件、用于检查的每天一次扫描、检查过的游戏）。仅在开启备份时：其副本位于 `C:\Users\<you>\aGolden\aGoldenSpecs\Backups` 以及您选择的文件夹或 USB 盘中。 |
| **对 Windows 的更改** | 仅当您启用 *开机启动* 时：用户启动列表中会添加一个条目（任务管理器 → 启动应用），在您禁用它时会被移除。 |
| **管理员权限** | 从不要求。 |

### Linux
| | |
|---|---|
| **读取** | 硬件和系统信息，通过开源的 `systeminformation` 库 (它读取 Linux 自身的 文件和工具，例如 `/proc`、`/sys` 和 `lsblk`)。没有任何修改。 少量细节（内存模块、主板和 BIOS）只能由系统管理员读取，因此可能缺失；该应用从不要求管理员权限。**现在** 显示时每 3 秒读取一次负载，如果 NVIDIA 显卡带有 `nvidia-smi`，则运行它来获取显卡仪表（与 Windows 相同）。 |
| **写入** | `~/aGolden/aGoldenSpecs/Settings` (设置、窗口位置、如果您添加了的话您的密钥（已加密）、保存的配置、输入的部件、用于检查的每天一次扫描、检查过的游戏)，以及 `~/aGolden/aGoldenSpecs/Files` (您保存的报告)。仅在开启备份时：其副本位于 `~/aGolden/aGoldenSpecs/Backups` 以及您选择的文件夹或 USB 盘中。 在您选择的更新安装时：新的 `.AppImage` 会下载到您正在运行的 `.AppImage` 旁边并覆盖它。 |
| **对您系统的更改** | 仅当您开启 *开机启动* 时：`~/.config/autostart` 中的一个文件，关闭时会被移除。 |
| **管理员权限** | 从不要求。 |

### Android
| | |
|---|---|
| **读取** | Android 的硬件和系统信息。 |
| **写入** | `Documents/aGoldenApps/aGoldenSpecs`（您保存的报告）和其自身的私有存储空间。 |
| **权限** | 网络；Wi-Fi 状态（Wi-Fi 适配器的详细信息）；安装自身更新（Android 会提示）。 |
| **Root (可选)** | 仅当您允许时：添加 Android 仅向 root 用户显示的信息（例如存储分区大小），使用 `cat` / `blockdev` 读取。不会进行任何更改。 |

## 它通过互联网发送什么

**本身：** 什么都不发送。**互联网**（设置 → AI/互联网）默认关闭：在你打开它之前，*重新获取*、*能运行这款游戏吗？*、WebDAV 备份和在线 AI 选项都不会联网。更新有自己的开关：它仅在你按下 *检查更新* (Windows 和 Linux；或在 Android 上下拉) 时，或者如果你开启 *应用启动时检查更新*，则每次启动时检查更新。它绝不会自行安装：你按下更新，除非你开启 *当我按下检查更新时立即安装* (然后你启动的检查会安装它找到的内容)。

- **在 Windows 上，** 内置拼写检查器已关闭，因此应用启动时不会下载任何拼写词典。

其他所有操作仅在你使用该功能时发生：

- **更新检查：** Windows 和 Linux 会访问 `github.com`：指向此仓库的“最新发布”地址 (即最新版本)，以及你按下更新时文件的纯下载链接。Android 会向 `api.github.com` 查询此仓库的最新发布。在 Windows 和 Linux 上，GitHub 不会将这两者计入每小时限制；如果它曾经显示“过多”，该应用会告诉你再次尝试的时间。
- **✨ 解释它 (可选，AI 一开始为“关闭”)：** 将报告作为文本 (不包含序列号或 MAC 地址) 发送到你选择的 AI：`api.anthropic.com` (Claude，你的密钥)、`openrouter.ai` (OpenRouter，你的密钥)、你输入的地址 (其他服务，你的密钥) 或 `127.0.0.1:11434` (这台电脑上的 Ollama：不会有任何内容离开它)。
- **重新获取 (配置编辑器、比较、排名；互联网开启)：** 从 `raw.githubusercontent.com` 下载最新的部件列表，即此仓库的 `web/parts.js`。不会发送任何关于你电脑的信息。
- **能运行这款游戏吗？ (检查；互联网开启)：** 当你按下 **检查** 时，你输入的名称会发送到 Steam 商店的搜索 (`store.steampowered.com`)，然后从商店中该游戏的详情读取其配置要求。不会发送任何关于你电脑的信息：比较在应用内完成。
- **备份到 WebDAV / Nextcloud (可选，默认关闭)：** 每个副本仅在互联网开启时，连同你的用户名和密码发送到你输入的地址。
- **搜索 ↗：** 在你点击它时，在你的浏览器中打开 `duckduckgo.com` 或零件制造商的网站。

- **aGoldenHub 卡片和栏** (设置 → aGoldenHub)：卡片显示其他公共 aGolden 应用之一，并链接到 [aGoldenHub](https://github.com/SirGoldenTaco/agoldenhub-public)；**在应用底部显示 aGoldenHub 栏** (默认关闭) 会添加一个遍历它们的栏。两者都是纯链接：在你点击其中一个之前，不会加载或发送任何内容。

这是代码中完整的地址列表。没有帐户、没有广告、没有分析也没有日志服务器。如果你添加了 AI 密钥，它将保留在你的设备上，并且仅发送到它所属的服务 (使用 Claude 时，每个答案在你的 Claude Console 帐户上花费几美分)。

## 弹出窗口和命令窗口

每一个问题和消息都是应用自己的弹出窗口，具有其独特的外观。 命令窗口仅在两种情况下显示，并且应用内的弹出窗口会先说明它会做什么：在更新安装时（**更新至 v…**、**强制更新**或**当我按下检查更新时立即安装**：Windows 自己的命令提示符等待应用关闭，将新版本放置在旧 .exe 文件的位置，再次打开应用并关闭自身），以及在危险区域中进行 **重置应用** / **卸载** 操作（在应用关闭后完成任务）。

**强制关闭**（当您打开第二个副本而一个已经打开时提供）：如果打开的副本以管理员身份运行并且 Windows 拒绝关闭它，则会显示一个弹出窗口并首先询问。 只有在按下 **是** 之后，应用才会启动 Windows PowerShell 一次，没有窗口，以向 Windows 请求管理员权限（Windows 会显示其自身的问题）并关闭该副本；不会运行其他任何程序。 **否** 会保持所有内容不变。

**退出 …？** 提示（当 **退出前询问** 开启时显示）有一个 **不再询问** 复选框：选中它并按下 **退出** 会关闭 **退出前询问**，而设置可以将其重新开启。 没有其他弹出窗口具有这样的复选框；危险区域以及任何移动或删除文件的操作都会每次询问。

## 检查它

- **代码：** 应用运行的所有内容都位于此仓库中 (`desktop/` 和 `web/` 用于 Windows 和 Linux，`android/` 用于 Android)。
- **由 GitHub 构建：** 每个版本都是由 GitHub Actions 从此代码构建的 ([`.github/workflows/build.yml`](.github/workflows/build.yml))，在 GitHub 自己的机器上；没有任何东西是手动上传的。每个版本都命名了提交并链接到确切的构建。
- **签名证明：** GitHub 签署了记录，说明哪个构建生成了每个文件。使用 [GitHub CLI](https://cli.github.com)：

  ```
  gh attestation verify aGoldenSpecs.exe -R SirGoldenTaco/agoldenspecs-public
  gh attestation verify aGoldenSpecs.apk -R SirGoldenTaco/agoldenspecs-public
  gh attestation verify aGoldenSpecs.AppImage -R SirGoldenTaco/agoldenspecs-public
  ```

- **SHA-256 和 VirusTotal：** 每个发布版本都会列出每个文件的 SHA-256 值，并链接到其 VirusTotal 扫描结果（大约 70 个杀毒引擎）。
- **没有日志服务器：** 该应用没有发送日志或报告的地址。
- **Android 签名密钥** 仅属于 aGolden 公开版本；其证书名称不包含任何个人信息 (`CN=aGolden public edition`)。
- **自行构建：** 分叉仓库并运行 *Build apps* 工作流，或在您的电脑上：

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

Android（JDK 17、Android SDK、Gradle 8.9）：

  ```
  cd android
  gradle :app:assembleRelease
  ```

## Removing it

> ⚠️ **重置应用** 和 **卸载** 无法撤销：它们会删除其设置、您的密钥、保存的配置和保留的扫描。**您保存的文件会保留**，除非您勾选下面的框；备份的副本（`Backups` 以及您选择的位置）也会保留：如果您想删除它们，请自行删除。

**从应用内：** 设置 → **危险区域**（深红色，折叠状态，直到您打开它）。按按钮 3 次，然后应用会再次询问并显示将删除和保留的内容；除非您说“是”，否则不会发生任何情况。

- **重置应用** 会清空其 `Settings` 文件夹并重新打开它。
- **卸载** 会删除其 `Settings` 和 `bin` 文件夹、快捷方式以及与 Windows 启动项（Linux：登录时）相关的内容，然后会告诉您
  `.exe` 文件位于何处（它也只会在位于应用文件夹内时被删除；否则您需要自行删除）。
  **您保存的报告会保留**，除非您勾选 **同时删除我保存的文件 (N 个文件，X MB)**（默认未勾选）。您自己选择的文件夹始终会保留。应用的文件夹只有在其内部没有任何内容时才会删除。

**手动删除：**

**Windows：** 关闭它（包括托盘中的图标），然后删除您放置的 `aGoldenSpecs.exe`，再删除 `C:\Users\<you>\aGolden\aGoldenSpecs`
（其 `Files` 文件夹包含您保存的内容：如果您想保留，请保留它）。如果您启用了 *开机启动*，请先将其关闭。

**Linux：** 关闭它（包括托盘中的图标），然后删除 `aGoldenSpecs.AppImage`，再删除 `~/aGolden/aGoldenSpecs`。如果您启用了 *登录时启动*，
请先将其关闭（或删除其在 `~/.config/autostart` 中的文件）。存储在您的系统密钥环中的密钥会一直保留在那里，直到您使用桌面密钥环应用将其删除。

**Android：** 设置 → 危险区域 → **卸载**（带有相同的复选框：选中时，您在
`Documents/aGoldenApps/aGoldenSpecs` 中保存的文件会立即删除，即使您随后取消 Android 自身的卸载），或者像卸载任何应用一样卸载它（长按其图标 → 卸载）：其设置和密钥会随之删除；您在
`Documents/aGoldenApps/aGoldenSpecs` 中保存的文件会保留。

## Notes

- Windows 10 / 11 (64 位), Linux (64 位), Android 10 或更高版本, Android TV / Google TV。
- 一些细节取决于硬件报告的内容（笔记本电脑、虚拟机和电视报告的信息较少）。
- 这是一个业余项目，按原样提供，不提供任何担保。
- 发现错误？[打开一个问题](../../issues/new/choose)（请勿包含个人信息）。 安全问题？请参阅 [SECURITY.md](.github/SECURITY.md)。

## 变更内容

查看 [CHANGELOG.md](CHANGELOG.md)。每次发布还会列出自上次发布以来更改的文件，并提供指向逐行比较的链接。

## Licence

[MIT](LICENSE)。

## About

设备运行情况的规格报告（Windows 和 Linux 电脑、Android 手机、平板电脑和电视），保存为图片和文本文件。无需账户，无跟踪。
