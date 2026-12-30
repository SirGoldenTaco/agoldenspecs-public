<!-- source-sha256: 23c2b5531302c3e9dd777c647f5c9e52c701721ee2558e6fc43ca2b1fed642ce -->
> 이 페이지는 기계 번역되었으며 오류가 있을 수 있습니다. 영어 페이지가 기준입니다: [README.md](README.md)

<p align="center"><img src="docs/screenshots/banner.png" alt="aGoldenSpecs" width="100%"></p>

# aGoldenSpecs

실행 중인 장치의 사양 보고서: Windows 및 Linux PC, Android 스마트폰 및 태블릿, Android TV / Google TV.

사용 가능 및 오픈 소스. 다운로드 파일은 이 저장소의 코드를 기반으로 GitHub에서 빌드되며, 직접 확인할 수 있습니다(자세한 내용은 [직접 확인하기](#checking-it-yourself) 참조).

## 언어

[English](README.md) · [Français](README.fr.md) · [Español](README.es.md) · [Deutsch](README.de.md) · [Português (Brasil)](README.pt-BR.md) · [Italiano](README.it.md) · [Nederlands](README.nl.md) · [Polski](README.pl.md) · [Русский](README.ru.md) · [Українська](README.uk.md) · [Türkçe](README.tr.md) · [日本語](README.ja.md) · [한국어](README.ko.md) · [简体中文](README.zh-CN.md) · [繁體中文](README.zh-TW.md)

15개 언어: English, Français, Español, Deutsch, Português (Brasil), Italiano, Nederlands, Polski, Русский,
Українська, Türkçe, 日本語, 한국어, 简体中文 및 繁體中文. 프랑스어는 수작업으로 작성했으며, 나머지는 AI
모델(로컬 모델 및 2.0부터 새로 추가된 줄에 대한 Claude)로 번역한 후 검토했습니다: 일부 줄이 약간 딱딱하게 읽힐 수 있습니다.
수정 제안 환영합니다(이슈를 열어 주세요).

앱은 기기의 언어가 지원되는 경우 해당 언어로, 그렇지 않으면 영어로 열립니다. **설정 → Language**를 통해 언제든지 변경할 수 있습니다: 접을 수 있는 메뉴로, 검색 상자가 있으며 각 언어는 그 언어 자체의 이름으로 표시됩니다. 모든 텍스트는 앱 자체에 포함되어 있습니다(`web/lang/`): 온라인으로 번역되거나 다운로드되는 내용은 없습니다. 화면에 표시되는 보고서, 두 이미지와 .txt 보고서 모두 언어를 따릅니다(제목, 라벨 및 값; 모델 이름은 그대로 유지됨). Android에서는 여러 부분으로 구성된 일부 값이 여전히 영어로 표시될 수 있습니다.

## 특별 감사

- **Leyley** ([@ThatGirlLeyley](https://github.com/ThatGirlLeyley)): 인간 두뇌, 테스트 및 아이디어
- **ryuuko-kryoto** ([@ryuuko-kryoto](https://github.com/ryuuko-kryoto)): 인간 두뇌, 테스트 및 아이디어
- **licorecoil** ([@licorecoil](https://github.com/licorecoil)): 인간 두뇌, 테스트 및 아이디어
- **paranoid.K** ([@ParanoidKryoTo](https://github.com/ParanoidKryoTo)): 인간 두뇌, 테스트 및 아이디어

## 미리보기

<table>
<tr><td align="center" valign="top"><a href="docs/screenshots/specs-specs-dark.png"><img src="docs/screenshots/specs-specs-dark.png" width="420" alt="사양 화면"></a><br><b>사양 화면</b></td><td align="center" valign="top"><a href="docs/screenshots/specs-build-dark.png"><img src="docs/screenshots/specs-build-dark.png" width="420" alt="Build editor"></a><br><b>Build editor</b></td></tr>
<tr><td align="center" valign="top"><a href="docs/screenshots/specs-specs-light.png"><img src="docs/screenshots/specs-specs-light.png" width="420" alt="매우 상세 (라이트)"></a><br><b>매우 상세 (라이트)</b></td><td align="center" valign="top"><a href="docs/screenshots/specs-settings-dark.png"><img src="docs/screenshots/specs-settings-dark.png" width="420" alt="설정"></a><br><b>설정</b></td></tr>
<tr><td align="center" valign="top"><a href="docs/screenshots/specs-speed-dark.png"><img src="docs/screenshots/specs-speed-dark.png" width="420" alt="속도 테스트"></a><br><b>속도 테스트</b></td><td align="center" valign="top"><a href="docs/screenshots/specs-phone-amoled.png"><img src="docs/screenshots/specs-phone-amoled.png" width="220" alt="휴대폰 스타일 (AMOLED)"></a><br><b>휴대폰 스타일 (AMOLED)</b></td></tr>
</table>

<sub>스크린샷은 가상의 PC와 가상의 스마트폰(실제 부품 이름은 사용하지만, 특정 사용자의 기기가 아님)의 앱 자체 화면을 보여줍니다: 여기에 포함된 어떤 정보도 실제 컴퓨터에서 읽은 것이 아닙니다. 스마트폰 이미지는 동일한 페이지를 스마트폰 크기로 표시한 것입니다.</sub>

## 첫 실행

처음 열 때(그리고 업데이트 후 한 번), 짧은 **Start setup**이 모든 설정을 안내합니다. 변경하지 않는 한 아무것도 바뀌지 않으며, **Keep everything and start**는 모든 것을 그대로 유지하고, 설정 → Start setup → **Run the start setup again**을 통해 다시 표시할 수 있습니다. 컴퓨터에서는 단계가 상단의 경로에 아이콘으로 표시되며(어디를 클릭하든 해당 단계로 이동), 각 단계는 **Undo**로 변경 사항을 표시하고, Back과 Next가 항상 화면에 표시됩니다. 태블릿에서는 빠른 검토 화면 하나, 스마트폰에서는 화면당 그룹 하나가 표시됩니다. **Ask before quitting**(설정, 꺼짐)은 X와 Quit가 먼저 확인하도록 합니다.

## 기능

- **사양 화면:** 주요 부품과 종합 점수가 포함된 배너 형식의 기기 정보; 넓은 컴퓨터 창에서는 **지금** (화면이 열려 있는 동안 3초마다 이 PC에서 읽는 프로세서, 그래픽 카드, 메모리의 사용률과 시스템 드라이브의 용량 사용률)과 각 주요 부품별 점수가 포함된 카드를 표시합니다.
- **네 가지 수준:** 최소, 일반, 상세, 매우 상세.
- **부품별 카드:** 시스템, 프로세서, 그래픽, 메모리, 메인보드, 드라이브, 디스플레이, 네트워크, 오디오, 배터리, 카메라, 운영 체제…
- **추가 네 개의 탭 (Windows 및 Linux):**
  - **빌드 편집기:** 왼쪽에 내 부품이 표시됩니다. 하나를 선택하고 전체 목록(검색, 정렬, **호환되는 항목만**)에서 다른 부품을 선택하여 편집된 PC의 게임, 업무, 일상 사용 점수, **구매 전 확인** 항목(소켓과 보드, 메모리 종류, 파워 서플라이, 케이스 대비 카드 길이, 카드 성능을 제한하는 프로세서) 및 12개 게임의 fps 추정치를 확인합니다. Windows는 파워 서플라이, 케이스, 쿨러를 읽을 수 없으므로 한 번만 직접 입력해야 합니다. **빌드로 저장**, **공유 코드 가져오기**, **내 PC와 비교**, **내 PC로 초기화**. 프로세서, 그래픽, 메모리에서 **데스크톱 부품**, **노트북 부품**, **데스크톱과 노트북** 중에 고를 수 있습니다. 노트북 칩(Laptop GPU, Max-Q, M 모델)과 노트북 메모리(SODIMM)도 노트북 전용 표시와 함께 목록에 있습니다.
  - **비교:** 저장된 빌드(이름 변경, 삭제)와 공유 코드. 코드(예: `AGS1-0400-800N-…`)에는 부품 정보만 포함되며 이름과 직렬 번호는 포함되지 않습니다. 두 점수를 부품별로, 용도별로 나란히 비교합니다.
  - **랭킹:** 5,000개의 일반 PC 중에서 내 PC의 위치를 검색 및 필터, 가장 약한 부품, 교체 시 위치 변화와 함께 확인합니다. 일반 PC는 각 부품의 보급률(앱 내부에 유지되는 Steam Hardware Survey 점유율)을 기반으로 구성되며 실제 사용자의 PC가 아닙니다.
  - **확인:** 경고(드라이브 용량 부족, 드라이브 상태, 정격 속도 미달 또는 단일 스틱 메모리, 오래된 BIOS, 하드 디스크, 배터리 마모), **더 수용할 수 있는 항목**(메모리 슬롯, 드라이브, 화면, USB, 전원), 이전 스캔 이후 **변경된 항목**(하루 1회 스캔을 유지하며 최신 30개만 보관), **이 게임을 실행할 수 있나요?** ( *인터넷으로 전송되는 항목* 참조).
  - 점수는 앱 내부의 부품 목록(`web/parts.js`)에서 가져옵니다; **다시 가져오기**는 이 저장소에서 해당 파일의 최신 복사본을 가져옵니다.
- **속도 테스트(전용 탭, 휴대폰과 태블릿에서도 사용 가능):** 이 연결의 핑, 다운로드, 업로드, 할 수 있는 일(영상 통화, 4K 영화, 온라인 게임, 100GB 게임에 걸리는 시간), 이전 테스트의 목록 또는 차트, 공유할 사진이나 텍스트. **테스트 시작**을 누를 때만 실행되며 인터넷이 켜져 있어야 합니다(처음에는 꺼짐). 꺼져 있는 동안에는 버튼이 그 설정을 엽니다.
- **JPEG + TXT로 저장:** `C:\Users\<you>\aGolden\aGoldenSpecs\Files` (Windows) 또는 `~/aGolden/aGoldenSpecs/Files` (Linux), 또는 사용자가 선택한 폴더( *저장 위치* 참조); Android의 경우 `Documents/aGoldenApps/aGoldenSpecs`: 모든 하드웨어의 사진과 동일한 목록의 텍스트.
- **빠른 요약 사진:** 공유를 위한 하나의 이미지. 넓은 창에서는 보고서 옆에 저장될 모습 그대로 표시되며 **사진 저장**과 **사진 복사**(클립보드에 복사, 버튼 누를 때만)가 있습니다. 위에는 네 가지 수준이 네 개의 작은 사진으로 표시됩니다: 하나를 눌러 수준을 선택합니다. 좁은 창에서는 **빠른 요약 사진** 버튼으로 저장합니다. 선택한 수준을 따르며 해당 수준에서 보고서가 포함하는 내용을 담습니다: 최소 수준은 6개의 주요 부품을 이름만 표시하고, 다른 수준은 모든 부품과 모든 항목(각 드라이브, 각 화면)을 개별 사실과 함께 표시합니다. 절단이나 요약이 없으므로 수준에 따라 사진이 커집니다. 사진 하단에 수준이 표시됩니다.
- **안전한 공유:** 기기 자체의 이름(예: "Alex의 PC")은 표시되거나 저장되지 않으며, 대신 제조사와 모델이 표시됩니다. Bluetooth 장치 이름은 **사양** 화면에서 **개인 정보 표시**를 누르거나 **설정 → 개인 정보 보호 → 개인 정보 표시 (Bluetooth 장치 이름)**를 켤 때까지(처음에는 꺼짐) 페이지, 저장된 파일, 파일 이름, 요약 그림에서 제외됩니다.
- **"제작자 정보" 링크 추가 (선택 사항, 꺼짐):** 사양 화면의 체크박스. 체크 시 저장된 사진과 텍스트 끝에 이 저장소로 연결되는 링크가 추가되고, 체크 해제 시 앱 이름과 버전만 표시되며 링크는 포함되지 않습니다.
- **검색 ↗:** 각 부품 옆에: 해당 부품 검색(제조사 정보가 알려진 경우 제조사 공식 웹사이트에서), 브라우저에서 열립니다.
- **✨ 설명해줘 (선택 사항, AI 기본 꺼짐):** 사용자가 선택한 AI를 통해 기기의 강점과 약점, 우선 업그레이드 항목을 설명합니다.
- **인터넷 기본 꺼짐.** 설정 → AI/인터넷 → **인터넷**은 앱을 처음 열 때 꺼져 있습니다: **다시 가져오기**는 숨겨지고 **이 게임을 실행할 수 있나요?**는 켤 때까지 *이 앱에서 인터넷이 꺼져 있습니다*라고 표시합니다. 다시 끄면 먼저 중단되는 모든 항목을 나열합니다. 중단되지 않는 항목: *업데이트 확인* (Updates 아래 자체 스위치).
- **AI 기본 꺼짐.** 설정 → AI/인터넷 → **✨ 답변 제공자**는 **꺼짐**으로 시작합니다: ✨ 버튼은 숨겨지고 AI로 전송되는 항목이 없습니다. 선택지: **Claude** (사용자 자신의 Claude API 키), **OpenRouter** (사용자 자신의 OpenRouter 키; 무료 또는 유료 모델), **다른 서비스** (직접 입력하는 OpenAI 호환 주소와 키), **이 PC에서 (Ollama)** (이 컴퓨터의 모델: 아무것도 외부로 전송되지 않음). 인터넷이 꺼져 있으면 Ollama만 답변할 수 있습니다.
- **백업 (선택 사항, 꺼짐, Windows, Linux 및 Android):** 설정 옆의 저장 아이콘. 앱 설정의 복사본(키만 비밀번호로 잠긴 복사본에 포함)을 사용자가 선택한 위치에 저장합니다: **폴더** (OneDrive, Google Drive 또는 Dropbox 폴더도 가능), **USB 키** (연결 시 복사), **WebDAV / Nextcloud** (직접 입력하는 주소; 인터넷 켜져 있을 때만). **각 변경 시**, **하루 1회** 또는 **누를 때만**; 각 위치에서 최근 10개 복사본을 유지하며 모든 복사본은 `C:\Users\<you>\aGolden\aGoldenSpecs\Backups`에도 보관됩니다. **비밀번호로 잠금**: 복사본은 암호화됩니다 (scrypt로 비밀번호에서 생성된 키를 사용한 AES-256-GCM); 비밀번호는 복구할 수 없습니다. **비교**는 복사본이 변경할 내용을 표시하고 **복원**은 복원합니다 (현재 상태의 복사본을 먼저 생성). 각 복사본은 기기를 임의의 라벨(예: *PC 4F2A*)로 표시하며 절대 PC 이름을 사용하지 않습니다.
- **설정 → 로그 (Windows 및 Linux):** 앱은 이 컴퓨터에만 자체 오류의 짧은 목록을 유지합니다 (`Settings\logs\errors.txt`, 최대 512 KB, 이전 파일 1개 유지; 초기화 시 비움). 전송되는 항목이 없습니다. **내 로그 내보내기**는 개인 정보(사용자 이름, 이 컴퓨터 이름, 홈 폴더, 이메일 및 인터넷 주소, 키)를 먼저 제거한 복사본을 저장하고 저장 전에 표시합니다.
- **넓은 창에서의 설정:** 모든 그룹이 2~3열의 카드이며 상단에 검색 1개(유사 매칭도 찾음), 하단에 Updates와 Danger zone이 가로로 배치됩니다. **앱 위치**는 .exe (AppImage)를 **표시**와 **이동…**과 함께 표시합니다.
- **터치 스크린:** 왼쪽 또는 오른쪽으로 스와이프하여 탭을 변경합니다. 사진 미리보기는 누르면 크게 열립니다.
- **직렬 번호, MAC 주소, IP 주소, Wi-Fi 이름 없음:** 절대 수집되지 않습니다. Windows가 속도를 보고하지 않는 네트워크 어댑터는 임의의 숫자 대신 **알 수 없음**을 표시합니다.
- **보고서 단독 저장 (선택 사항, 꺼짐):** 변경 사항이 있을 때 새 보고서를 저장합니다. 꺼짐: 저장 버튼을 누를 때만 보고서가 저장됩니다.
- **업데이트:** *업데이트 확인* (상단 및 설정 → 업데이트; Android: 아래로 당김)은 각 단계를 표시하는 화면을 열고 업데이트 버튼을 누를 때만 설치합니다. *앱 실행 시 업데이트 확인*은 선택 사항입니다. *업데이트 확인을 누를 때 즉시 설치* (설정 → 업데이트, 꺼짐)는 사용자가 시작한 확인에서 발견된 버전을 설치합니다.
- **사용자 테마:** Light, Dark, AMOLED 테마, 텍스트 크기, 움직임, 트레이 옵션 및 *Windows 시작 시 실행* (Linux: *로그인 시 실행*), 모두 꺼짐. Linux에서는 트레이 아이콘에 AppIndicator 지원이 필요합니다 (GNOME의 경우 확장 프로그램).

**모든 것이 꺼진 상태로 시작됩니다.** 설정의 모든 스위치는 앱을 처음 열 때 꺼져 있습니다(인터넷도 꺼져 있고, AI는 Off 상태이며), 인터넷을 켜고 무언가를 누르기 전(또는 *업데이트 확인*을 누르기 전)까지는 앱이 온라인으로 연결되지 않습니다. 테마는 사용자가 직접 선택할 때까지 기기의 라이트 / 다크 설정을 따릅니다.

## 다운로드 및 실행

### Windows 10 / 11 (64-bit)
1. [최신 릴리스](https://github.com/SirGoldenTaco/agoldenspecs-public/releases/latest)에서 **`aGoldenSpecs.exe`**를 다운로드합니다.
2. 실행합니다. 설치할 것이 없습니다.
3. 파일은 코드 서명이 되어 있지 않습니다(매년 비용이 발생하기 때문) 따라서 Windows에서 *"Windows가 PC를 보호했습니다"*라는 메시지가 표시될 수 있습니다: **자세한 정보 → 그래도 실행**을 클릭하세요. 이 파일이 실제로 이 코드에서 빌드되었는지 확인하려면 [직접 확인하기](#checking-it-yourself)를 참조하세요.

### Linux (64-bit)
1. [최신 릴리스](https://github.com/SirGoldenTaco/agoldenspecs-public/releases/latest)에서 **`aGoldenSpecs.AppImage`**를 다운로드하세요.
2. 실행 가능하도록 설정하세요: 우클릭 → 속성 → *프로그램으로 실행 허용*, 또는 `chmod +x aGoldenSpecs.AppImage`를 실행하세요.
3. 파일을 열면 됩니다. 설치할 것이 없으며 관리자 권한도 필요하지 않습니다. 열리지 않는 경우, 원인을 확인하려면 터미널에서 실행해 보세요. 일부 시스템에서는 AppImage에 FUSE 2가 필요합니다 (Ubuntu 24.04 이상: `sudo apt install libfuse2t64`).

### Android 10 이상 (스마트폰, 태블릿, TV)
1. 스마트폰에서 [최신 릴리스](https://github.com/SirGoldenTaco/agoldenspecs-public/releases/latest)에서 **`aGoldenSpecs.apk`**를 다운로드합니다.
2. 파일을 열고 Android가 요청할 때 브라우저가 앱을 설치할 수 있도록 허용합니다.
3. 설치합니다. 업데이트는 이 저장소에서만 제공됩니다.

또는 모든 aGolden 앱을 설치하고 업데이트하는 [aGoldenHub](https://github.com/SirGoldenTaco/agoldenhub-public)에서 설치할 수도 있습니다.

.exe와 AppImage는 어떤 폴더에 두어도 실행되며, 언제든지 이동할 수 있습니다: 앱이 유지하는 데이터는
해당 앱의 자체 폴더( [데이터 저장 위치](#where-it-keeps-things) 참조)에 있으며, 절대 해당 폴더 옆에 저장되지 않습니다.

## 데이터 보관 위치

- **Windows:** 앱이 유지하는 모든 데이터는 Windows 계정 내의 한 폴더, `C:\Users\<you>\aGolden\aGoldenSpecs`에 있습니다:
  `Settings` (설정, 창 위치, 추가한 키, 저장된 빌드 및 입력한 부분, Checks를 위한 하루 1회 스캔(최근 30개, 부분만), 확인한 게임, 속도 테스트(최근 100개), *Fetch again*을 누른 경우의 부품 목록, 자체 오류가 있는 `logs`), `Files` (다른 폴더를 선택하지 않는 한 저장하는 보고서), `Backups` (Backup을 사용하는 경우에만) 및 앱이 헬퍼 프로그램이 필요한 경우 `bin` (모든 시작 전에 SHA-256으로 확인; 임시 폴더에서 실행되지 않음). 계정만 열 수 있으므로 공유 PC의 각 계정은 각각의 데이터를 가집니다.
- **Linux:** `~/aGolden/aGoldenSpecs`에 동일하게 저장됩니다.
- **Android:** 설정과 키는 앱 내부에 유지되며, 저장하는 파일은 `Documents/aGoldenApps/aGoldenSpecs`로 이동합니다 (이전 폴더는 한 번만那里로 이동; Android가 이동을 허용하지 않는 파일은 원위치에 유지).
- **.exe (또는 AppImage)는 어떤 폴더에나 둘 수 있으며** 언제든 이동할 수 있습니다: 어디에 있는지와 무관합니다. 스스로 이동하지 않습니다.
- **이전 버전에서 온 경우:** 설정은 `%APPDATA%\aGoldenSpecs` (Linux `~/.config/aGoldenSpecs`)에서 한 번만 여기로 이동됩니다;
  복사본이 확인된 후에만 이전 폴더가 삭제됩니다. 이전 버전이 사용하던 파일 폴더에 여전히 파일이 남아 있으면 계속 사용되며 (스스로 이동하지 않음).
- **키와 비밀번호 (AI 키, WebDAV 및 Backup 비밀번호)는 암호화되어 저장됩니다:** Windows에서는 계정 보호(DPAPI), Linux에서는 시스템 키링(키링이 없는 경우: 앱 실행 중에만, 다음에 다시 입력), Android에서는 Android Keystore.
  이전 버전이 평문으로 유지했던 항목은 처음 읽을 때 암호화됩니다.

**설정 → Where files are saved → Change…**에서 다른 폴더를 선택할 수 있으며, **Use the default**로 되돌릴 수 있습니다. 변경 시 이미 저장된 내용을 이동할지 묻습니다: 사용자가 선택한 폴더에서는 아무것도 이동하지 않습니다 (자체 Files 폴더에서만 이동); 해당 폴더의 다른 내용은 유지되며, 자체 파일이 없으면 묻지 않습니다. 설정 → **This app's folder** → **Open**에서 앱 자체의 위치를 볼 수 있습니다.

## PC에서 건드리는 것

### Windows
| | |
|---|---|
| **읽기** | 오픈소스 `systeminformation` 라이브러리(예: WMI를 통해 Windows 자체에 문의)를 사용하여 하드웨어 및 Windows 정보를 읽습니다. 아무것도 변경되지 않습니다. 사양 화면에서 **지금**을 표시하는 동안 프로세서, 메모리 및 시스템 드라이브 부하가 3초마다 갱신됩니다. |
| **실행** | **지금**의 그래픽 게이지에만 해당되며, NVIDIA 카드가 있는 경우에만: 해당 화면이 열려 있는 동안 카드의 사용률을 읽기 위해 3초마다 `nvidia-smi`(드라이버와 함께 설치되는 NVIDIA 자체 도구)를 실행합니다. 창이 표시되지 않으며 아무것도 변경되지 않습니다; 없으면 게이지에 알려지지 않음으로 표시됩니다. |
| **aGoldenHub 관련 참고 사항** | 앱이 실행되는 동안, 앱의 자체 `설정` 폴더 내의 두 개의 작은 메모 파일을 초당 약 2회 확인합니다: `quit.txt`는 [aGoldenHub](https://github.com/SirGoldenTaco/agoldenhub-public)가 앱을 업데이트, 제거 또는 닫기 전에, 또는 **강제 종료**를 선택할 때 이 앱의 두 번째 복사본이 남긴 것입니다(열려 있는 복사본은 정상적인 방식으로 종료됩니다), `raise.txt`는 이미 열려 있는 상태에서 aGoldenHub에서 앱을 클릭할 때 aGoldenHub가 남긴 것입니다(전면으로 올라옵니다). 앱은 메모를 삭제하며 그로부터 아무것도 읽지 않습니다; 시작 시 남은 메모도 삭제합니다. 온라인으로 전송되는 내용은 없습니다. |
| **쓰기** | `C:\Users\<you>\aGolden\aGoldenSpecs\Files`(저장하는 보고서) 및 `C:\Users\<you>\aGolden\aGoldenSpecs\Settings`(설정, 창 위치, 추가하는 경우 암호화된 키, 저장된 빌드, 입력된 부분, Checks를 위한 하루에 한 번 스캔, 확인된 게임, 속도 테스트). 백업이 켜져 있는 경우에만: `C:\Users\<you>\aGolden\aGoldenSpecs\Backups` 및 사용자가 선택한 폴더 또는 USB 드라이브에 있는 복사본. |
| **시작 메뉴 항목** | 앱이 처음 알림을 표시할 때 Windows에 이 앱의 항목이 하나 만들어집니다. 앱은 시작할 때마다 이 항목(및 작업 표시줄에 고정된 사본)이 보관 중인 `.exe`를 여는지 확인하므로 업데이트 후에도 아이콘과 항목이 제대로 작동합니다. 시작 메뉴의 다른 것은 건드리지 않습니다. |
| **Windows 변경 사항** | *Windows 시작 시 실행*을 켜는 경우에만: 사용자 시작 목록(작업 관리자 → 시작 앱)에 항목 하나가 추가되며, 끄면 제거됩니다. |
| **관리자 권한** | 절대 요청하지 않습니다. |

### Linux
| | |
|---|---|
| **Reads** | 하드웨어 및 시스템 정보를 오픈소스 `systeminformation` 라이브러리를 통해 읽습니다(이 라이브러리는 `/proc`, `/sys`, `lsblk`와 같은 Linux 자체의 파일과 도구를 읽습니다). 아무것도 변경되지 않습니다. 일부 세부 정보(메모리 모듈, 메인보드 및 BIOS)는 시스템 관리자만 읽을 수 있으므로 누락될 수 있습니다. 앱은 관리자 권한을 절대 요청하지 않습니다. **Right now** 탭은 표시되는 동안 3초마다 부하를 읽으며, NVIDIA 카드에 해당 기능이 있는 경우(Windows와 마찬가지로) 그래픽 게이지를 위해 `nvidia-smi`를 실행합니다. |
| **Writes** | `~/aGolden/aGoldenSpecs/Settings`(설정, 창 위치, 추가한 키가 있으면 암호화되어 저장, 저장된 빌드, 입력한 부품, Checks를 위한 하루 한 번의 스캔, 확인된 게임, 속도 테스트)와 `~/aGolden/aGoldenSpecs/Files`(저장한 보고서)에 기록합니다. 백업이 켜져 있는 경우에만: `~/aGolden/aGoldenSpecs/Backups`와 사용자가 선택한 폴더 또는 USB 드라이브에 있는 복사본. 사용자가 선택한 업데이트가 설치되는 동안: 새 `.AppImage`가 실행 중인 파일 옆으로 다운로드된 후 해당 파일 이름으로 변경됩니다. |
| **Changes to your system** | *Start when I sign in*을 켠 경우에만: `~/.config/autostart`에 파일 하나가 생성되며, 꺼지면 삭제됩니다. |
| **Administrator rights** | 절대 요청하지 않습니다. |

### Android
| | |
|---|---|
| **Reads** | Android의 하드웨어 및 시스템 정보를 읽습니다. |
| **Writes** | `Documents/aGoldenApps/aGoldenSpecs`(저장하는 보고서) 및 자체 개인 저장소에 기록합니다. 백업이 켜져 있을 때만: 선택한 폴더에 설정 사본. |
| **Permissions** | 인터넷; Wi-Fi 상태(Wi-Fi 어댑터의 세부 정보); 자체 업데이트 설치(Android가 요청). |
| **루트 (선택 사항)** | 허용하는 경우에만: 루트 권한이 있어야만 Android가 표시하는 세부 정보(예: 저장 파티션 크기)를 `cat` / `blockdev`로 읽습니다. 아무것도 변경되지 않습니다. |

## 인터넷으로 전송되는 내용

**기본적으로:** 아무것도 전송하지 않습니다. **인터넷** (설정 → AI/인터넷)은 기본적으로 꺼져 있습니다: 켜기 전까지 *다시 가져오기*, *이 게임을 실행할 수 있나요?*, *속도 테스트*, WebDAV 백업 및 온라인 AI 선택 항목은 인터넷으로 전송되지 않습니다. 업데이트에는 자체 스위치가 있습니다: *업데이트 확인*을 누를 때만(Windows 및 Linux; 또는 Android에서 아래로 당길 때) 업데이트를 확인하거나, *앱 실행 시 업데이트 확인*을 켜면 앱이 열릴 때마다 확인합니다. 스스로 설치하지는 않습니다: *업데이트 확인*을 누를 때 바로 설치 (그러면 사용자가 시작한 확인에서 발견된 항목이 설치됨)을 켜지 않는 한, 업데이트를 눌러야 합니다.

- **Windows의 경우,** 내장 철자 검사기가 꺼져 있어 앱이 열릴 때 철자 사전이 다운로드되지 않습니다.

나머지 모든 동작은 해당 기능을 사용할 때만 발생합니다:

- **업데이트 확인:** Windows와 Linux는 `github.com`에 이 저장소의 "최신 릴리스" 주소(즉, 최신 버전)를 묻고, 업데이트를 누를 때 파일의 일반 다운로드 링크를 요청합니다. Android는 이 저장소의 최신 릴리스를 위해 `api.github.com`에 요청합니다. Windows와 Linux에서는 GitHub가 이 둘 중 어느 것도 시간당 한도에 포함하지 않으며, "너무 많습니다"라고 표시되면 앱이 다시 시도할 시간을 알려줍니다.
- **✨ 설명해줘 (선택 사항, AI는 기본적으로 꺼짐):** 텍스트 형식의 보고서(시리얼 번호나 MAC 주소 없음)를 사용자가 선택한 AI로 전송합니다: `api.anthropic.com` (Claude, 사용자의 키), `openrouter.ai` (OpenRouter, 사용자의 키), 사용자가 입력한 주소 (다른 서비스, 사용자의 키) 또는 `127.0.0.1:11434` (이 컴퓨터의 Ollama: 아무것도 외부로 나가지 않음).
- **다시 가져오기 (빌드 편집기, 비교, 랭킹; 인터넷 켜짐):** 이 저장소의 `web/parts.js`에서 최신 부품 목록을 `raw.githubusercontent.com`에서 다운로드합니다. 사용자의 PC에 대한 정보는 전송되지 않습니다.
- **이 게임을 실행할 수 있나요? (확인; 인터넷 켜짐):** **확인**을 누르면 사용자가 입력한 이름이 Steam 스토어 검색(`store.steampowered.com`)으로 전송되고, 해당 게임의 요구 사양이 스토어의 상세 정보에서 읽힙니다. 사용자의 PC에 대한 정보는 전송되지 않습니다: 비교는 앱 내에서 수행됩니다.
- **속도 테스트(인터넷 켜짐):** **테스트 시작**을 누르면 앱이 Cloudflare의 속도 테스트 서버(`speed.cloudflare.com`)로 의미 없는 테스트 데이터를 다운로드하고 업로드합니다: 최대 40MB(작게), 260MB(보통) 또는 650MB(길게). 여는 모든 사이트와 마찬가지로 Cloudflare는 인터넷 주소를 볼 수 있으며, 앱은 기기에 대한 정보를 덧붙이지 않습니다. 앱은 주소, 통신사, 위치를 절대 읽거나 보관하거나 공유하지 않습니다. **중지**를 누르면 바로 끝납니다.
- **WebDAV / Nextcloud로 백업 (선택 사항, 꺼짐):** 각 사본은 사용자가 입력한 주소로, 사용자의 사용자 이름과 비밀번호와 함께, 인터넷이 켜져 있을 때만 전송됩니다.
- **검색 ↗:** 클릭할 때만 브라우저에서 `duckduckgo.com` 또는 부품 제조사 웹사이트를 엽니다.

- **aGoldenHub 카드 및 바** (설정 → aGoldenHub): 카드는 다른 공개 aGolden 앱 중 하나를 표시하며
  [aGoldenHub](https://github.com/SirGoldenTaco/agoldenhub-public)로 연결됩니다. **앱 하단에 aGoldenHub 바 표시** (기본값: 꺼짐)를 켜면 해당 앱들을 순환하는 바가 추가됩니다. 둘 다
  단순 링크입니다: 클릭할 때까지 아무것도 로드되거나 전송되지 않습니다.

이것이 코드에 포함된 모든 주소의 전체 목록입니다. 계정, 광고, 분석, 로그 서버가 없습니다. 추가하는 AI 키는 기기에만 남아 해당 키가 속한 서비스로만 전송됩니다 (Claude의 경우, 각 응답은 자체 Claude Console 계정에서 몇 센트의 비용이 발생합니다).

## 팝업 및 명령 창

모든 질문과 메시지는 앱 자체의 팝업이며, 고유한 스타일로 표시됩니다. 명령 창은 두 가지 경우에만 표시되며, 앱 내 팝업이 먼저 이를 알리고 해당 동작을 설명합니다: 업데이트가 설치되는 동안(**Update to v…**, **Force update**, 또는 **Install right away when I press Check for updates**: Windows의 자체 명령 프롬프트가 앱이 닫힐 때까지 대기한 후, 새 버전을 기존 .exe 대신 배치하고 앱을 다시 열며 스스로 닫힘)과 위험 구역(Danger zone)의 **Reset the app** / **Uninstall**의 경우(앱이 닫힌 후 작업을 완료).

**Force close**(이미 하나 열려 있는 상태에서 두 번째 사본을 열 때 제공됨): 열려 있는 사본이 관리자로 실행 중이고 Windows가 닫기를 거부하면, 팝업이 이를 알리고 먼저 질문합니다. **Yes**를 선택한 후에만 앱이 Windows PowerShell을 창 없이 한 번 실행하여 Windows에 관리자 권한을 요청(Windows가 자체 질문을 표시)하고 해당 사본을 닫습니다. 그 외 다른 것은 실행되지 않습니다. **No**를 선택하면 모든 것이 그대로 유지됩니다.

**Quit …?** 질문(**Ask before quitting**이 켜져 있을 때 표시됨)에는 **Don't ask again** 상자가 있습니다: 이 상자를 체크하고 **Quit**을 누르면 **Ask before quitting**이 꺼지고, 설정(Settings)에서 다시 켤 수 있습니다. 다른 팝업에는 이러한 상자가 없으며, 위험 구역(Danger zone)과 파일을 이동하거나 삭제하는 모든 작업은 매번 질문합니다.

## 직접 확인하기

- **코드:** 앱 실행에 사용되는 모든 코드는 이 저장소에 있습니다(`desktop/` 및 `web/`은 Windows와 Linux용, `android/`는 Android용).
- **GitHub에 의해 빌드됨:** 모든 릴리스는 이 코드([`.github/workflows/build.yml`](.github/workflows/build.yml))를 기반으로 GitHub Actions가 GitHub 자체의 머신에서 생성합니다. 수동으로 업로드되는 것은 없습니다. 각 릴리스는 커밋을 명시하고 정확한 빌드로 링크합니다.
- **서명된 증빙:** GitHub는 각 파일을 만든 빌드에 대한 기록에 서명합니다. [GitHub CLI](https://cli.github.com)를 사용하면:

  ```
  gh attestation verify aGoldenSpecs.exe -R SirGoldenTaco/agoldenspecs-public
  gh attestation verify aGoldenSpecs.apk -R SirGoldenTaco/agoldenspecs-public
  gh attestation verify aGoldenSpecs.AppImage -R SirGoldenTaco/agoldenspecs-public
  ```

- **SHA-256 and VirusTotal:** 모든 릴리스에서 각 파일의 SHA-256을 나열하고 VirusTotal 스캔(약 70개의 안티바이러스 엔진)에 대한 링크를 제공합니다.
- **로그 서버 없음:** 앱은 로그나 보고서를 전송할 주소를 가지고 있지 않습니다.
- **Android 서명 키**는 aGolden 공개 에디션에만 속하며, 해당 인증서에는 어떤 개인도 명시되지 않습니다(`CN=aGolden public edition`).
- **직접 빌드하기:** 저장소를 포크하고 *Build apps* 워크플로를 실행하거나, PC에서:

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

## 제거하기

> ⚠️ **앱 초기화**와 **설치 제거**는 되돌릴 수 없습니다: 설정, 키, 저장된 빌드, 속도 테스트, 유지된 스캔 및 오류 로그가 삭제됩니다. 아래 상자를 체크하지 않는 한 **저장한 파일은 유지**되며, 백업의 사본(`Backups` 및 사용자가 선택한 위치)도 유지됩니다: 삭제하려면 직접 삭제해야 합니다.

**앱에서:** 설정 → **위험 구역**(어두운 빨간색, 열기 전까지 접혀 있음). 버튼을 3회 누르면 앱이
한 번 더 확인하고 정확히 무엇이 삭제되고 무엇이 유지되는지 표시합니다; 사용자가 확인하지 않으면 아무 일도 일어나지 않습니다.

- **앱 초기화**는 `Settings` 폴더를 비우고 다시 엽니다.
- **설치 제거**는 `Settings`와 `bin`, 바로가기 및 Windows 시작 시 실행(Linux: 로그인 시)을 제거한 후
  .exe 파일의 위치를 알려줍니다(앱 폴더 안에 있는 경우에만 함께 삭제되며, 그렇지 않으면 직접 삭제해야 합니다).
  **저장한 보고서는 유지**되지만, **저장한 파일도 함께 삭제 (N개 파일, X MB)**를 체크하면 예외입니다(처음에는 체크되어 있지 않음).
  사용자가 직접 선택한 폴더는 항상 유지됩니다. 앱 폴더는 안에 아무것도 남지 않은 경우에만 삭제됩니다.

**수동으로:**

**Windows:** 닫기(트레이에서도) 및 `aGoldenSpecs.exe`를 어디에 두었든 삭제한 후 `C:\Users\<you>\aGolden\aGoldenSpecs`를
삭제합니다(그 안의 `Files` 폴더에는 저장한 항목이 들어 있습니다: 유지하려면 그대로 두세요). *Windows 시작 시 실행*을 켰다면 먼저 끄세요.

**Linux:** 닫기(트레이에서도) 및 `aGoldenSpecs.AppImage`를 삭제한 후 `~/aGolden/aGoldenSpecs`를 삭제합니다. *로그인 시 실행*을 켰다면
먼저 끄세요(또는 `~/.config/autostart`의 해당 파일을 삭제하세요). 시스템 키링에 저장된 키는 데스크톱의 키링 앱으로
제거할 때까지 그대로 유지됩니다.

**Android:** 설정 → Danger zone → **설치 제거**(동일한 상자를 포함: 체크하면
`Documents/aGoldenApps/aGoldenSpecs`에 있는 저장된 파일이 즉시 삭제되며, 이후 Android 자체의 설치 제거를 취소하더라도 마찬가지입니다) 또는
다른 앱처럼 설치 제거(아이콘을 길게 누름 → Uninstall): 설정과 키가 함께 제거됩니다;
`Documents/aGoldenApps/aGoldenSpecs`에 저장한 파일은 유지됩니다.

## 참고 사항

- Windows 10 / 11 (64-bit), Linux (64-bit), Android 10 이상, Android TV / Google TV.
- 일부 세부 사항은 하드웨어가 보고하는 내용에 따라 달라질 수 있습니다(노트북, 가상 머신 및 TV는 보고하는 정보가 적음).
- 취미 프로젝트로, 있는 그대로 제공되며 보증이 없습니다.
- 버그를 발견하셨나요? [이슈를 열어 주세요](../../issues/new/choose) (개인 정보는 제외해 주세요). 보안 문제가 있나요? [SECURITY.md](.github/SECURITY.md)를 참조하세요. 앱에서는 **설정 → 아이디어 제안 또는 버그 신고** (이 페이지가 열리며, 앱 자체는 아무것도 보내지 않습니다).

## 변경 사항

[CHANGELOG.md](CHANGELOG.md)를 참조하세요. 각 릴리스에는 이전 릴리스 이후 변경된 파일 목록과 라인별 비교에 대한 링크가 포함되어 있습니다.

## 라이선스

[MIT](LICENSE).

## About

실행 중인 장치(Windows 및 Linux PC, Android 스마트폰, 태블릿, TV)의 사양 보고서로, 이미지와 텍스트 파일로 저장됩니다. 계정 없이, 추적 없음.
