<!-- source-sha256: 23c2b5531302c3e9dd777c647f5c9e52c701721ee2558e6fc43ca2b1fed642ce -->
> Cette page a été traduite automatiquement et peut contenir des erreurs. La page en anglais fait foi : [README.md](README.md).

<p align="center"><img src="docs/screenshots/banner.png" alt="aGoldenSpecs" width="100%"></p>

# aGoldenSpecs

Un rapport de spécifications de l'appareil sur lequel il est exécuté : PC sous Windows et Linux, téléphones et tablettes Android, et Android TV / Google TV.

Libre et open source. Les téléchargements sont générés à partir du code de ce dépôt par GitHub, et vous pouvez le vérifier vous-même (voir [Vérifier par vous-même](#checking-it-yourself)).

## Langues

[English](README.md) · [Français](README.fr.md) · [Español](README.es.md) · [Deutsch](README.de.md) · [Português (Brasil)](README.pt-BR.md) · [Italiano](README.it.md) · [Nederlands](README.nl.md) · [Polski](README.pl.md) · [Русский](README.ru.md) · [Українська](README.uk.md) · [Türkçe](README.tr.md) · [日本語](README.ja.md) · [한국어](README.ko.md) · [简体中文](README.zh-CN.md) · [繁體中文](README.zh-TW.md)

15 langues : English, Français, Español, Deutsch, Português (Brasil), Italiano, Nederlands, Polski, Русский,
Українська, Türkçe, 日本語, 한국어, 简体中文 et 繁體中文. Le français a été rédigé manuellement ; les autres ont été traduites avec des
modèles d'IA (un modèle local, et Claude pour les lignes nouvelles depuis la 2.0) puis vérifiées : certaines lignes peuvent sembler un peu raides.
Les corrections sont les bienvenues (ouvrez un issue).

L'application s'ouvre dans la langue de votre appareil si elle est disponible, sinon en anglais. **Paramètres → Language** permet de la modifier à tout moment : un menu repliable, avec une boîte de recherche, chaque langue écrite dans sa propre langue. Tout le texte se trouve dans l'application elle-même (`web/lang/`) : rien n'est traduit en ligne et rien n'est téléchargé. Le rapport à l'écran, les deux images et le rapport .txt suivent la langue (titres, libellés et valeurs ; les noms de modèles restent tels quels). Sur Android, certaines valeurs composées de plusieurs parties peuvent toujours s'afficher en anglais.

## Remerciements

- **Leyley** ([@ThatGirlLeyley](https://github.com/ThatGirlLeyley)) : cerveau humain, tests et idées
- **ryuuko-kryoto** ([@ryuuko-kryoto](https://github.com/ryuuko-kryoto)) : cerveau humain, tests et idées
- **licorecoil** ([@licorecoil](https://github.com/licorecoil)) : cerveau humain, tests et idées
- **paranoid.K** ([@ParanoidKryoTo](https://github.com/ParanoidKryoTo)) : cerveau humain, tests et idées

## Aperçu

<table>
<tr><td align="center" valign="top"><a href="docs/screenshots/specs-specs-dark.png"><img src="docs/screenshots/specs-specs-dark.png" width="420" alt="L'écran des spécifications"></a><br><b>L'écran des spécifications</b></td><td align="center" valign="top"><a href="docs/screenshots/specs-build-dark.png"><img src="docs/screenshots/specs-build-dark.png" width="420" alt="Éditeur de build"></a><br><b>Éditeur de build</b></td></tr>
<tr><td align="center" valign="top"><a href="docs/screenshots/specs-specs-light.png"><img src="docs/screenshots/specs-specs-light.png" width="420" alt="Très détaillé (léger)"></a><br><b>Très détaillé (léger)</b></td><td align="center" valign="top"><a href="docs/screenshots/specs-settings-dark.png"><img src="docs/screenshots/specs-settings-dark.png" width="420" alt="Paramètres"></a><br><b>Paramètres</b></td></tr>
<tr><td align="center" valign="top"><a href="docs/screenshots/specs-speed-dark.png"><img src="docs/screenshots/specs-speed-dark.png" width="420" alt="Test de vitesse"></a><br><b>Test de vitesse</b></td><td align="center" valign="top"><a href="docs/screenshots/specs-phone-amoled.png"><img src="docs/screenshots/specs-phone-amoled.png" width="220" alt="Apparence téléphone (AMOLED)"></a><br><b>Apparence téléphone (AMOLED)</b></td></tr>
</table>

<sub>Les captures d'écran montrent les propres écrans de l'application avec un PC fictif et un téléphone fictif (noms de composants réels, aucun appareil réel) : rien n'a été lu depuis un ordinateur réel. L'image du téléphone est la même page à la taille d'un téléphone.</sub>

## Premier démarrage

La première fois que vous l'ouvrez (et une fois après une mise à jour), un court **Start setup** parcourt chaque réglage. Rien ne change à moins que vous ne le modifiiez ; **Keep everything and start** laisse tout en l'état, et Paramètres → Start setup → **Run the start setup again** l'affiche à nouveau. Sur un ordinateur, les étapes sont des icônes sur un chemin en haut (cliquez sur n'importe laquelle pour y accéder), chaque étape montre ce que vous avez modifié avec **Undo**, et Back et Next restent visibles. Sur une tablette, c'est un écran de revue rapide unique, sur un téléphone, un groupe par écran. **Ask before quitting** (Paramètres, désactivé) fait en sorte que X et Quit demandent d'abord.

## Ce qu'elle fait

- **L'écran Specs :** votre appareil en bannière avec ses principales parties et un score global ; sur une fenêtre d'ordinateur large, également **Right now** (l'occupation du processeur, de la carte graphique et de la mémoire, ainsi que le taux de remplissage du disque système, lus sur ce PC toutes les 3 secondes pendant que l'écran est ouvert) et une carte par partie principale avec son score.
- **Quatre niveaux :** Minimal, General, Detailed et Highly detailed.
- **Une carte par partie :** système, processeur, graphique, mémoire, carte mère, disques, écrans, réseau, audio, batterie, caméras, système d'exploitation…
- **Quatre onglets supplémentaires (Windows et Linux) :**
  - **Éditeur de configuration :** vos pièces à gauche ; choisissez-en une et sélectionnez-en une autre dans la liste complète (recherche, tri, **Only what fits**) pour voir le score que la configuration modifiée obtiendrait pour les jeux, le travail et l'usage quotidien, les vérifications **Before you buy** (socket et carte mère, type de mémoire, alimentation, longueur de la carte par rapport à votre boîtier, un processeur qui freinerait la carte) et une estimation de fps pour 12 jeux. Windows ne peut pas lire l'alimentation, le boîtier ou le ventilateur, vous devez donc les saisir une fois. **Save as a build**, **Get its share code**, **Compare with my PC**, **Reset to my PC**. Pour les processeurs, les cartes graphiques et la mémoire, un choix **Pièces de bureau**, **Pièces de portable** ou **Bureau et portable** : les puces de portables (Laptop GPU, Max-Q et modèles M) et la mémoire de portable (SODIMM) sont aussi dans la liste, marquées pour portable seulement.
  - **Compare :** vos configurations enregistrées (renommer, supprimer) et codes de partage. Un code (comme `AGS1-0400-800N-…`) ne contient que les pièces : pas de noms et pas de numéros de série. Les deux scores côte à côte, pièce par pièce et par usage.
  - **Ranking :** où votre PC se situe parmi 5 000 PC typiques, avec recherche et filtres, votre pièce la plus faible et où un remplacement vous placerait. Les PC typiques sont composés selon la fréquence d'utilisation de chaque pièce (parts du Steam Hardware Survey, conservées dans l'application) : ce ne sont pas les PC de personnes réelles.
  - **Checks :** avertissements (disques qui se remplissent, santé des disques, mémoire en dessous de sa vitesse nominale ou une seule barrette, BIOS ancien, disques durs, usure de la batterie), **What it can still take** (slots mémoire, disques, écrans, USB, alimentation), **Changed since** un scan antérieur (un scan par jour est conservé, les 30 plus récents) et **Can it run this game ?** (voir *What it sends over the internet*).
  - Les scores proviennent d'une liste de pièces dans l'application (`web/parts.js`) ; **Fetch again** récupère la dernière version de ce fichier depuis ce dépôt.
- **Test de vitesse (son propre onglet, aussi sur téléphone et tablette) :** le ping, le téléchargement et l'envoi de cette connexion, ce qu'elle permet (appels vidéo, films en 4K, jeux en ligne, durée pour un jeu de 100 Go), vos tests précédents en liste ou en graphique, et une image ou un texte à partager. Il ne démarre que quand vous appuyez sur **Lancer le test** et demande Internet activé (désactivé au départ) ; tant qu'il est désactivé, le bouton ouvre ce réglage à la place.
- **Save as JPEG + TXT :** `C:\Users\<you>\aGolden\aGoldenSpecs\Files` (Windows) ou `~/aGolden/aGoldenSpecs/Files` (Linux), ou le dossier que vous choisissez (voir *Where it keeps things*) ; `Documents/aGoldenApps/aGoldenSpecs` sur Android : une image de tout le matériel et la même liste en texte.
- **Quick summary picture :** une image à partager. Sur une fenêtre large, elle se trouve à côté du rapport, exactement comme elle sera enregistrée, avec **Save picture** et **Copy picture** (la copie dans le presse-papiers, uniquement lorsque vous appuyez). Au-dessus, les quatre niveaux sont quatre petites images : appuyez sur l'une pour choisir le niveau. Sur une fenêtre étroite, le bouton **Quick summary picture** l'enregistre. Elle suit le niveau que vous choisissez et contient ce que le rapport contient à ce niveau : Minimal affiche les six principales parties avec chaque élément par nom uniquement ; les autres niveaux affichent chaque partie et chaque élément (chaque disque, chaque écran) avec ses propres faits. Rien n'est coupé ou résumé, donc l'image grandit avec le niveau. Le niveau est écrit en bas de l'image.
- **Sûr à partager :** le nom propre de l'appareil (par exemple « PC d'Alex ») n'est jamais affiché ni enregistré : le fabricant et le modèle sont affichés à la place. Les noms des appareils Bluetooth sont exclus de la page, des fichiers enregistrés, de leurs noms de fichier et de l'image de résumé jusqu'à ce que vous appuyiez sur **Afficher les infos personnelles** sur l'écran **Specs** ou activiez **Paramètres → Confidentialité → Afficher les infos personnelles (noms des appareils Bluetooth)**, désactivé au départ.
- **Add a "Made with" link (optionnel, désactivé) :** une case à cocher sur l'écran Specs. Cochée, l'image et le texte enregistrés se terminent par un lien vers ce dépôt ; décochée, ils indiquent le nom de l'application et sa version mais ne contiennent aucun lien.
- **Search ↗ :** à côté de chaque partie : une recherche pour elle (sur le site web du fabricant lorsque le fabricant est connu), dans votre navigateur.
- **✨ Explain it (optionnel, IA démarrée sur Off) :** ce en quoi l'appareil est bon et faible, et quoi mettre à niveau en premier, par l'IA que vous choisissez.
- **Internet démarre sur off.** Settings → AI/Internet → **Internet** est désactivé la première fois que vous ouvrez l'application : **Fetch again** est invisible et **Can it run this game ?** indique *Internet is off in this app* jusqu'à ce que vous l'activiez. Le désactiver à nouveau liste d'abord tout ce qu'il arrête. Non arrêté par cela : *Check for updates* (ses propres interrupteurs sous Updates).
- **IA démarre sur Off.** Settings → AI/Internet → **Who answers ✨** démarre sur **Off** : le bouton ✨ est invisible et rien n'est jamais envoyé à une IA. Les choix : **Claude** (votre propre clé API Claude), **OpenRouter** (votre propre clé OpenRouter ; modèles gratuits ou payants), **Other service** (toute adresse et clé compatibles OpenAI que vous saisissez) et **On this PC (Ollama)** (un modèle sur cet ordinateur : rien n'en sort). Avec Internet désactivé, seul Ollama peut répondre.
- **Backup (optionnel, désactivé, Windows, Linux et Android) :** l'icône de sauvegarde à côté de Settings. Une copie des réglages de l'application (vos clés uniquement dans une copie verrouillée par mot de passe) va vers les endroits que vous choisissez : **a folder** (les dossiers OneDrive, Google Drive ou Dropbox fonctionnent aussi), **a USB key** (copiée lorsqu'elle est branchée) ou **WebDAV / Nextcloud** (une adresse que vous saisissez ; uniquement lorsque Internet est activé). **Each change**, **Once a day** ou **Only when I press** ; les 10 dernières copies sont conservées dans chaque endroit, et chaque copie est également conservée dans `C:\Users\<you>\aGolden\aGoldenSpecs\Backups`. **Lock with a password** : la copie est chiffrée (AES-256-GCM, avec une clé créée à partir de votre mot de passe par scrypt) ; le mot de passe ne peut pas être récupéré. **Compare** montre ce qu'une copie modifierait et **Bring back** la restaure (une copie de l'état actuel est d'abord créée). Chaque copie nomme l'appareil avec une étiquette fictive (comme *PC 4F2A*), jamais le nom de votre PC.
- **Settings → Logs (Windows et Linux) :** l'application conserve une courte liste de ses propres erreurs sur cet ordinateur uniquement (`Settings\logs\errors.txt`, au maximum 512 Ko, un fichier plus ancien conservé ; Reset le vide). Rien n'est envoyé. **Export my logs** enregistre une copie avec les détails personnels retirés d'abord (votre nom d'utilisateur, le nom de cet ordinateur, votre dossier personnel, adresses e-mail et internet, clés) et l'affiche avant que vous ne l'enregistriez.
- **Settings sur une fenêtre large :** chaque groupe est une carte, en 2 ou 3 colonnes, avec une recherche en haut (elle trouve aussi les correspondances proches), et Updates et la Danger zone en bas. **Where the app is** montre le .exe (AppImage) avec **Show** et **Move…**.
- **Écrans tactiles :** balayez vers la gauche ou la droite pour changer d'onglet. Un aperçu d'image s'ouvre plus grand lorsque vous appuyez dessus.
- **Pas de numéros de série, pas d'adresses MAC, pas d'adresses IP, pas de noms Wi-Fi :** ils ne sont jamais collectés. Un adaptateur réseau dont la vitesse n'est pas signalée par Windows affiche **Unknown** au lieu d'un nombre inventé.
- **Save a report by itself (optionnel, désactivé) :** enregistre un nouveau rapport lorsque quelque chose a changé. Désactivé : les rapports ne sont enregistrés que lorsque vous appuyez sur Save.
- **Updates :** *Check for updates* (en haut et dans Settings → Updates ; Android : tirer vers le bas) ouvre un écran avec chaque étape ; installé uniquement lorsque vous appuyez sur Update. *Check for updates when the app opens* est optionnel. *Install right away when I press Check for updates* (Settings → Updates, désactivé) installe une version qu'une vérification que vous avez lancée trouve.
- **Your look :** thèmes Light, Dark et AMOLED, taille du texte, animations, options de la barre système et *Start with Windows* (Linux : *Start when I sign in*), tous désactivés. Sur Linux, l'icône de la barre système nécessite la prise en charge d'AppIndicator (sur GNOME, une extension).

**Tout est désactivé au départ.** Chaque interrupteur dans Paramètres est désactivé la première fois que vous ouvrez l'application (Internet aussi, et IA sur Off), et l'application ne passe pas en ligne tant que vous n'avez pas activé Internet et appuyé sur quelque chose (ou appuyé sur *Check for updates*). Le thème suit le réglage clair / sombre de votre appareil jusqu'à ce que vous en choisissiez un.

## Télécharger et lancer

### Windows 10 / 11 (64-bit)
1. Téléchargez **`aGoldenSpecs.exe`** depuis la [dernière version](https://github.com/SirGoldenTaco/agoldenspecs-public/releases/latest).
2. Lancez-le. Rien à installer.
3. Le fichier n'est pas signé numériquement (ce qui coûte de l'argent chaque année), il est donc possible que Windows affiche *"Windows a protégé votre PC"* : cliquez sur **Plus d'informations → Exécuter quand même**. Pour vous assurer que le fichier est bien compilé à partir de ce code, consultez [Vérifier par vous-même](#checking-it-yourself).

### Linux (64-bit)
1. Téléchargez **`aGoldenSpecs.AppImage`** depuis la [dernière version](https://github.com/SirGoldenTaco/agoldenspecs-public/releases/latest).
2. Rendez-le exécutable : clic droit → Propriétés → *Autoriser l'exécution du fichier en tant que programme*, ou `chmod +x aGoldenSpecs.AppImage`.
3. Ouvrez-le. Rien à installer, aucun droit d'administrateur requis. S'il ne s'ouvre pas, lancez-le depuis un terminal pour voir pourquoi ; certains systèmes ont besoin de FUSE 2 pour les AppImages (Ubuntu 24.04 ou plus récent : `sudo apt install libfuse2t64`).

### Android 10 ou plus récent (téléphones, tablettes, téléviseurs)
1. Téléchargez **`aGoldenSpecs.apk`** depuis la [dernière version](https://github.com/SirGoldenTaco/agoldenspecs-public/releases/latest) sur votre téléphone.
2. Ouvrez-le et autorisez votre navigateur à installer des applications lorsque Android le demande.
3. Installez. Les mises à jour proviennent uniquement de ce dépôt.

Ou installez-le depuis [aGoldenHub](https://github.com/SirGoldenTaco/agoldenhub-public), qui installe et met à jour chaque application aGolden.

Le fichier .exe et l'AppImage s'exécutent depuis n'importe quel dossier où vous les placez, et vous pouvez les déplacer à tout moment : ce que l'application conserve se trouve dans
son propre dossier (voir [Où elle conserve les choses](#where-it-keeps-things)), jamais à côté.

## Où elle range ses fichiers

- **Windows :** tout ce que l'app conserve se trouve dans un seul dossier de votre propre compte Windows, `C:\Users\<you>\aGolden\aGoldenSpecs` :
  `Settings` (ses réglages, la position de la fenêtre, vos clés si vous en ajoutez, vos builds enregistrés et les parties que vous avez saisies, une analyse par jour pour Checks (les 30 plus récentes, parties uniquement), les jeux que vous avez vérifiés, vos tests de vitesse (les 100 plus récents), et la liste des parties si vous appuyez sur *Fetch again*, ainsi que `logs` avec ses propres erreurs), `Files` (les rapports que vous enregistrez, sauf si vous choisissez un autre dossier), `Backups` (uniquement si vous utilisez Backup) et, si l'app a besoin d'un programme d'assistance, `bin` (vérifié par rapport à son
  SHA-256 avant chaque démarrage ; rien n'est exécuté depuis un dossier temporaire). Seul votre compte peut l'ouvrir, donc chaque compte
  sur un PC partagé a le sien.
- **Linux :** idem, dans `~/aGolden/aGoldenSpecs`.
- **Android :** les réglages et les clés restent dans l'app ; les fichiers que vous enregistrez vont dans `Documents/aGoldenApps/aGoldenSpecs` (les anciens dossiers y sont déplacés une fois ; un fichier qu'Android ne permet pas de déplacer reste à sa place).
- **Le .exe (ou AppImage) peut se trouver dans n'importe quel dossier** et vous pouvez le déplacer à tout moment : rien ne dépend de son emplacement. Il ne
  se déplace jamais tout seul.
- **En provenance d'une version antérieure :** ses réglages sont déplacés ici une fois depuis `%APPDATA%\aGoldenSpecs` (Linux `~/.config/aGoldenSpecs`) ;
  l'ancien dossier est supprimé uniquement après vérification de la copie. Un dossier de fichiers utilisé par une version antérieure qui contient encore
  des fichiers continue d'être utilisé (rien ne se déplace tout seul).
- **Les clés et mots de passe (vos clés IA, ainsi que les mots de passe WebDAV et Backup) sont conservés chiffrés :** sur Windows avec la protection propre à Windows pour votre compte (DPAPI), sur Linux dans le
  trousseau de clés système (sans trousseau : uniquement pendant que l'app est en cours d'exécution, donc vous devez les saisir à nouveau la prochaine fois), sur Android dans le Android Keystore.
  Une clé conservée en texte brut par une version antérieure est chiffrée la première fois qu'elle est lue.

**Paramètres → Where files are saved → Change…** choisit un autre dossier ; **Use the default** revient en arrière. Lorsque vous le modifiez, l'app demande si vous souhaitez déplacer ce qui est déjà enregistré : rien ne se déplace depuis un dossier que vous avez choisi (uniquement depuis son propre dossier Files) ; tout le reste dans ce dossier reste en place, et s'il n'y a rien de son propre, rien n'est demandé. Paramètres → **This app's folder** → **Open** montre où se trouve l'app elle-même.

## Ce qu'elle touche sur votre PC

### Windows
| | |
|---|---|
| **Lis** | Informations sur le Matériel et Windows, via la bibliothèque open source `systeminformation` (qui interroge Windows lui-même, par exemple via WMI). Rien n'est modifié. Pendant que l'écran Specs affiche **Right now**, la charge du processeur, de la mémoire et du disque système est lue toutes les 3 secondes. |
| **Exécute** | Uniquement pour le jauge graphique de **Right now**, et uniquement si une carte NVIDIA est présente : `nvidia-smi` (l'outil propre à NVIDIA, installé avec son pilote) toutes les 3 secondes pendant que cet écran est ouvert, pour lire la charge de la carte. Aucune fenêtre, rien n'est modifié ; sans cela, la jauge indique qu'elle est inconnue. |
| **Notes de aGoldenHub** | Pendant que l'application s'exécute, elle recherche environ deux fois par seconde deux petits fichiers de notes dans son propre dossier `Paramètres` : `quit.txt`, laissé par [aGoldenHub](https://github.com/SirGoldenTaco/agoldenhub-public) avant de mettre à jour, de désinstaller ou de fermer l'application, ou par une seconde copie de cette application lorsque vous choisissez **Force close** (la copie ouverte se ferme alors normalement), et `raise.txt`, laissé par aGoldenHub lorsque vous cliquez sur l'application là-bas alors qu'elle est déjà ouverte (elle passe au premier plan). L'application supprime la note et ne lit rien dedans ; elle supprime également une note résiduelle au démarrage. Rien n'est envoyé en ligne. |
| **Écrit** | `C:\Users\<you>\aGolden\aGoldenSpecs\Files` (les rapports que vous enregistrez) et `C:\Users\<you>\aGolden\aGoldenSpecs\Settings` (réglages, position de la fenêtre, vos clés si vous en ajoutez, chiffrées, builds enregistrés, parties saisies, une analyse par jour pour Checks, jeux vérifiés, tests de vitesse). Uniquement avec Sauvegarde activée : ses copies dans `C:\Users\<you>\aGolden\aGoldenSpecs\Backups` et dans le dossier ou la clé USB que vous choisissez. |
| **Entrée du menu Démarrer** | Windows en reçoit une pour l'application la première fois qu'elle affiche un avis. À chaque démarrage, l'application vérifie que cette entrée (et une copie épinglée à la barre des tâches) ouvre le `.exe` que vous gardez, pour que son icône et l'entrée fonctionnent encore après une mise à jour. Rien d'autre dans le menu Démarrer n'est touché. |
| **Modifications de Windows** | Uniquement si vous activez *Démarrer avec Windows* : une entrée dans la liste de démarrage de votre utilisateur (Gestionnaire des tâches → Applications de démarrage), supprimée lorsque vous la désactivez. |
| **Droits d'administrateur** | Jamais demandés. |

### Linux
| | |
|---|---|
| **Reads** | Matériel et informations système, via la bibliothèque open source `systeminformation` (qui lit les fichiers et outils propres à Linux, tels que `/proc`, `/sys` et `lsblk`). Rien n'est modifié. Certains détails (modules mémoire, carte mère et BIOS) ne sont lisibles que par l'administrateur système, ils peuvent donc être absents ; l'application ne demande jamais de droits d'administrateur. **Right now** lit la charge toutes les 3 secondes pendant qu'elle est affichée, et exécute `nvidia-smi` pour le jauge graphique si une carte NVIDIA le permet (comme sous Windows). |
| **Writes** | `~/aGolden/aGoldenSpecs/Settings` (réglages, position de la fenêtre, vos clés si vous en ajoutez, chiffrées, builds enregistrés, pièces saisies, une analyse par jour pour Checks, jeux vérifiés, tests de vitesse), et `~/aGolden/aGoldenSpecs/Files` (les rapports que vous enregistrez). Uniquement avec Backup activé : ses copies dans `~/aGolden/aGoldenSpecs/Backups` et dans le dossier ou la clé USB que vous choisissez. Pendant l'installation d'une mise à jour que vous avez choisie : le nouveau `.AppImage` est téléchargé à côté de celui que vous exécutez et renommé par-dessus. |
| **Changes to your system** | Uniquement si vous activez *Start when I sign in* : un fichier dans `~/.config/autostart`, supprimé lorsque vous le désactivez. |
| **Administrator rights** | Jamais demandés. |

### Android
| | |
|---|---|
| **Lecture** | Informations matérielles et système d'Android. |
| **Écriture** | `Documents/aGoldenApps/aGoldenSpecs` (les rapports que vous enregistrez) et son propre stockage privé. Seulement si la sauvegarde est activée : des copies de ses paramètres dans le dossier que vous choisissez. |
| **Autorisations** | Internet ; état du Wi-Fi (détails de l'adaptateur Wi-Fi) ; installation de ses propres mises à jour (Android le demande). |
| **Root (facultatif)** | Uniquement si vous l'autorisez : ajoute des détails qu'Android n'affiche qu'aux utilisateurs root (tels que les tailles des partitions de stockage), lus avec `cat` / `blockdev`. Rien n'est modifié. |

## Ce qu'il envoie sur Internet

**Tout seul :** rien. **Internet** (Paramètres → AI/Internet) est désactivé au départ : tant que vous ne l'activez pas, *Récupérer à nouveau*, *Peut-il faire tourner ce jeu ?*, *Test de vitesse*, les sauvegardes WebDAV et les choix d'IA en ligne ne passent pas par Internet. Les mises à jour ont leurs propres interrupteurs : il ne vérifie les mises à jour que lorsque vous appuyez sur *Vérifier les mises à jour* (Windows et Linux ; ou en tirant vers le bas sur Android), ou à chaque ouverture si vous activez *Vérifier les mises à jour à l'ouverture de l'appli*. Il ne s'installe jamais tout seul : vous appuyez sur Mettre à jour, sauf si vous activez *Installer immédiatement lorsque j'appuie sur Vérifier les mises à jour* (dans ce cas, une vérification que vous lancez installe ce qu'il trouve).

- **Sur Windows,** le correcteur orthographique intégré est désactivé, donc aucun dictionnaire d'orthographe n'est téléchargé à l'ouverture de l'appli.

Tout le reste ne se produit que lorsque vous utilisez la fonctionnalité :

- **Vérifications de mise à jour :** Windows et Linux interrogent `github.com` : l'adresse de la « dernière version » de ce dépôt (c'est-à-dire la version la plus récente), et le lien de téléchargement direct du fichier lorsque vous appuyez sur Mettre à jour. Android interroge `api.github.com` pour la dernière version de ce dépôt. Sur Windows et Linux, GitHub ne compte aucune de ces requêtes dans sa limite horaire ; s'il indique un jour « trop de requêtes », l'appli vous indique l'heure à laquelle réessayer.
- **✨ Expliquer (facultatif, IA désactivée par défaut) :** le rapport sous forme de texte (aucun numéro de série ni adresse MAC) est envoyé à l'IA que vous avez choisie : `api.anthropic.com` (Claude, votre clé), `openrouter.ai` (OpenRouter, votre clé), l'adresse que vous avez saisie (Autre service, votre clé) ou `127.0.0.1:11434` (Ollama sur cet ordinateur : rien ne sort de la machine).
- **Récupérer à nouveau (Éditeur de build, Comparaison, Classement ; Internet activé) :** télécharge la liste des pièces la plus récente, `web/parts.js` de ce dépôt, depuis `raw.githubusercontent.com`. Rien concernant votre PC n'est envoyé.
- **Peut-il faire tourner ce jeu ? (Vérifications ; Internet activé) :** lorsque vous appuyez sur **Vérifier**, le nom que vous avez saisi est envoyé à la recherche de la boutique Steam (`store.steampowered.com`), puis les exigences de ce jeu sont lues depuis les détails du jeu dans la boutique. Rien concernant votre PC n'est envoyé : la comparaison est effectuée dans l'appli.
- **Test de vitesse (Internet activé) :** quand vous appuyez sur **Lancer le test**, l'appli télécharge et envoie des données de test sans signification, avec les serveurs de test de vitesse de Cloudflare (`speed.cloudflare.com`) : 40 Mo au plus (Petit), 260 Mo (Normal) ou 650 Mo (Long). Cloudflare voit votre adresse Internet, comme tout site que vous ouvrez ; l'appli n'ajoute rien sur votre appareil. Elle ne lit, ne garde et ne partage jamais votre adresse, votre fournisseur ni l'endroit où vous êtes. **Arrêter** y met fin tout de suite.
- **Sauvegarde vers WebDAV / Nextcloud (facultatif, désactivé) :** chaque copie est envoyée à l'adresse que vous avez saisie, avec votre nom d'utilisateur et votre mot de passe, uniquement lorsque Internet est activé.
- **Chercher ↗ :** ouvre `duckduckgo.com` ou le site web du fabricant de la pièce dans votre navigateur, uniquement lorsque vous cliquez dessus.

- **La carte et la barre aGoldenHub** (Paramètres → aGoldenHub) : la carte affiche l'une des autres applications publiques aGolden, avec un lien vers
  [aGoldenHub](https://github.com/SirGoldenTaco/agoldenhub-public) ; **Afficher la barre aGoldenHub en bas de l'application** (désactivée par défaut) ajoute une barre qui les parcourt. Les deux sont
  de simples liens : rien n'est chargé ni envoyé tant que vous ne cliquez pas sur l'un d'eux.

C'est la liste complète des adresses dans le code. Il n'y a pas de compte, pas de publicité, pas d'analyse et pas de serveur de journalisation. Une clé IA, si vous en ajoutez une, reste sur votre appareil et n'est envoyée qu'au service auquel elle appartient (avec Claude, chaque réponse coûte quelques centimes sur votre propre compte Claude Console).

## Fenêtres contextuelles et fenêtres de commande

Chaque question et message est une fenêtre contextuelle propre à l'application, avec son propre style. Une fenêtre de commande n'apparaît que dans deux cas, et une fenêtre contextuelle de l'application l'indique d'abord, en précisant ce qu'elle fait : pendant l'installation d'une mise à jour (**Mettre à jour vers v…**, **Mise à jour forcée**, ou **Installer immédiatement lorsque je clique sur Rechercher des mises à jour** : l'invite de commandes de Windows attend que l'application se ferme, remplace l'ancien .exe par la nouvelle version, rouvre l'application puis se ferme elle-même), et pour **Réinitialiser l'application** / **Désinstaller** dans la zone de danger (elle termine le travail une fois que l'application est fermée).

**Forcer la fermeture** (proposé lorsque vous ouvrez une deuxième copie alors qu'une est déjà ouverte) : si la copie ouverte s'exécute en tant qu'administrateur et que Windows refuse de la fermer, une fenêtre contextuelle l'indique et demande confirmation d'abord. Ce n'est qu'après **Oui** que l'application lance Windows PowerShell une seule fois, sans fenêtre, pour demander à Windows des droits d'administrateur (Windows affiche sa propre question) et fermer cette copie ; rien d'autre n'est exécuté. **Non** laisse tout en l'état.

La question **Quitter … ?** (affichée lorsque **Demander avant de quitter** est activé) comporte une case **Ne plus demander** : en cochant cette case et en appuyant sur **Quitter**, **Demander avant de quitter** est désactivé, et Paramètres le réactive. Aucune autre fenêtre contextuelle n'a de telle case ; la zone de danger et tout ce qui déplace ou supprime des fichiers demandent confirmation à chaque fois.

## Vérifier par vous-même

- **Le code :** tout ce que l'app exécute se trouve dans ce dépôt (`desktop/` et `web/` pour Windows et Linux, `android/` pour Android).
- **Construit par GitHub :** chaque publication est réalisée par GitHub Actions à partir de ce code ([`.github/workflows/build.yml`](.github/workflows/build.yml)), sur les machines de GitHub ; rien n'est téléversé manuellement. Chaque publication indique le commit et fournit un lien vers la compilation exacte.
- **Attestations signées :** GitHub signe un enregistrement indiquant quelle compilation a généré chaque fichier. Avec la [GitHub CLI](https://cli.github.com) :

  ```
  gh attestation verify aGoldenSpecs.exe -R SirGoldenTaco/agoldenspecs-public
  gh attestation verify aGoldenSpecs.apk -R SirGoldenTaco/agoldenspecs-public
  gh attestation verify aGoldenSpecs.AppImage -R SirGoldenTaco/agoldenspecs-public
  ```

- **SHA-256 and VirusTotal :** chaque version répertorie le SHA-256 de chaque fichier et lie à son analyse VirusTotal (environ 70 moteurs antivirus).
- **Aucun serveur de journalisation :** l'application n'a pas d'adresse à laquelle envoyer des journaux ou des rapports.
- **La clé de signature Android** appartient uniquement aux éditions publiques d'aGolden ; son certificat ne mentionne aucune personne (`CN=aGolden public edition`).
- **Construisez-le vous-même :** forkez le dépôt et exécutez le workflow *Build apps*, ou sur votre PC :

  Windows (Node.js 22) :

  ```
  cd desktop
  xcopy /E /I ..\web web
  npm install
  npm run dist
  ```

  Linux (Node.js 22) :

  ```
  cd desktop
  cp -r ../web web
  npm install
  npm run dist:linux
  ```

  Android (JDK 17, Android SDK, Gradle 8.9) :

  ```
  cd android
  gradle :app:assembleRelease
  ```

## Suppression

> ⚠️ **Reset the app** et **Uninstall** sont irréversibles : ils suppriment ses réglages, vos clés, les builds sauvegardés, les tests de vitesse, les scans conservés et son journal d'erreurs. **Les fichiers que vous avez sauvegardés restent** sauf si vous cochez la case ci-dessous, et il en va de même pour les copies de Backup (`Backups`, et les emplacements que vous avez choisis) : supprimez-les vous-même si vous souhaitez qu'ils disparaissent.

**Depuis l'application :** Paramètres → **Danger zone** (rouge foncé, replié jusqu'à ce que vous l'ouvriez). Appuyez sur un bouton 3 fois, puis l'application
demande une dernière fois et indique exactement ce qui est supprimé et ce qui reste ; rien ne se passe si vous ne répondez pas Oui.

- **Reset the app** vide son dossier `Settings` et le rouvre.
- **Uninstall** supprime ses dossiers `Settings` et `bin`, ses raccourcis et le démarrage avec Windows (Linux : à la connexion), puis vous indique
  où se trouve le .exe (il est également supprimé uniquement s'il se trouve dans le dossier de l'application ; sinon, supprimez-le vous-même).
  **Les Rapports que vous avez sauvegardés restent**, sauf si vous cochez **Also delete my saved files (N files, X MB)** (non cochée par défaut). Un dossier que
  vous avez choisi vous-même reste toujours. Le dossier de l'application est supprimé uniquement s'il ne contient plus rien.

**Manuellement :**

**Windows :** Fermez-le (également depuis la zone de notification) et supprimez `aGoldenSpecs.exe` où que vous l'ayez placé, puis `C:\Users\<you>\aGolden\aGoldenSpecs`
(son dossier `Files` contient ce que vous avez sauvegardé : conservez-le si vous le souhaitez). Si vous avez activé *Start with Windows*, désactivez-le d'abord.

**Linux :** Fermez-le (également depuis la zone de notification) et supprimez `aGoldenSpecs.AppImage`, puis `~/aGolden/aGoldenSpecs`. Si vous avez activé *Start when I sign in*,
désactivez-le d'abord (ou supprimez son fichier dans `~/.config/autostart`). Une clé conservée dans votre trousseau système y reste jusqu'à ce que vous la supprimiez
avec l'application de trousseau de votre bureau.

**Android :** Paramètres → Danger zone → **Uninstall** (avec la même case : si elle est cochée, vos fichiers sauvegardés dans
`Documents/aGoldenApps/aGoldenSpecs` sont supprimés immédiatement, même si vous annulez ensuite la désinstallation propre à Android), ou désinstallez-le
comme n'importe quelle application (appui long sur son icône → Uninstall) : ses réglages et ses clés sont supprimés avec ; les fichiers que vous avez sauvegardés dans
`Documents/aGoldenApps/aGoldenSpecs` restent.

## Remarques

- Windows 10 / 11 (64 bits), Linux (64 bits), Android 10 ou plus récent, Android TV / Google TV.
- Certains détails dépendent de ce que le matériel signale (les ordinateurs portables, les machines virtuelles et les téléviseurs en signalent moins).
- Un projet de loisir, fourni en l'état, sans garantie.
- Vous avez trouvé un bug ? [Ouvrir un problème](../../issues/new/choose) (ne pas y inclure de détails personnels). Un problème de sécurité ? Voir [SECURITY.md](.github/SECURITY.md). Dans l'app : **Paramètres → Proposer une idée ou signaler un bug** (ouvre cette page ; l'app elle-même n'envoie rien).

## Ce qui a changé

Voir [CHANGELOG.md](CHANGELOG.md). Chaque version énumère également les fichiers modifiés depuis la version précédente, avec un lien vers la comparaison ligne par ligne.

## Licence

[MIT](LICENSE).

## À propos

Un rapport de spécifications de l'appareil sur lequel il est exécuté (PC sous Windows et Linux, téléphones, tablettes et téléviseurs Android), enregistré sous forme d'image et de fichier texte. Aucun compte, aucun suivi.
