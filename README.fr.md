<!-- source-sha256: 241ed2a3ad5c9da6d14244a5ca019924191cb110039c06ab3346427b584075ef -->
> Cette page a été traduite automatiquement et peut contenir des erreurs. La page en anglais fait foi : [README.md](README.md).

# aGoldenSpecs

Un rapport sur les spécifications de l'appareil sur lequel il s'exécute : PC Windows et Linux, téléphones et tablettes Android, et Android TV / Google TV.

Gratuit et open source. Les téléchargements sont générés à partir du code de ce dépôt par GitHub, et vous pouvez le vérifier vous-même (voir [Checking it yourself](#checking-it-yourself)).

## Langues

[English](README.md) · [Français](README.fr.md) · [Español](README.es.md) · [Deutsch](README.de.md) · [Português (Brasil)](README.pt-BR.md) · [Italiano](README.it.md) · [Nederlands](README.nl.md) · [Polski](README.pl.md) · [Русский](README.ru.md) · [Українська](README.uk.md) · [Türkçe](README.tr.md) · [日本語](README.ja.md) · [한국어](README.ko.md) · [简体中文](README.zh-CN.md) · [繁體中文](README.zh-TW.md)

15 langues : Anglais, Français, Espagnol, Allemand, Portugais (Brésil), Italien, Néerlandais, Polonais, Russe,
Ukrainien, Turc, Japonais, Coréen, Chinois simplifié et Chinois traditionnel. Le français est écrit à la main ; les autres ont été traduites avec des modèles d'IA (un modèle local, et Claude pour les lignes nouvelles de la 2.0) puis vérifiées : quelques lignes peuvent sembler un peu rigides. Les corrections sont les bienvenues (ouvrez un problème).

L'application s'ouvre dans la langue de votre appareil si elle est disponible, sinon en anglais. **Settings → Language** permet de la modifier à tout moment : un menu repliable avec une barre de recherche, chaque langue étant affichée dans son propre nom. Tout le texte est contenu dans l'application elle-même (`web/lang/`) : rien n'est traduit en ligne et rien n'est téléchargé. Le rapport affiché à l'écran, à la fois les images et le rapport .txt, suit la langue sélectionnée (titres, étiquettes et valeurs ; les noms des modèles restent inchangés). Sur Android, certaines valeurs composées de plusieurs parties peuvent encore s'afficher en anglais.

## Remerciements

- **Leyley** ([@blankedblaze-a11y](https://github.com/blankedblaze-a11y)) : cerveau humain, tests et idées
- **ryuuko-kryoto** ([@ryuuko-kryoto](https://github.com/ryuuko-kryoto)) : cerveau humain, tests et idées
- **licorecoil** ([@licorecoil](https://github.com/licorecoil)) : cerveau humain, tests et idées
- **paranoid.K** ([@ParanoidKryoTo](https://github.com/ParanoidKryoTo)) : cerveau humain, tests et idées

## Aperçu

<table>
<tr><td align="center" valign="top"><a href="docs/screenshots/specs-specs-dark.png"><img src="docs/screenshots/specs-specs-dark.png" width="420" alt="L'écran des caractéristiques"></a><br><b>L'écran des caractéristiques</b></td><td align="center" valign="top"><a href="docs/screenshots/specs-build-dark.png"><img src="docs/screenshots/specs-build-dark.png" width="420" alt="Éditeur de config"></a><br><b>Éditeur de config</b></td></tr>
<tr><td align="center" valign="top"><a href="docs/screenshots/specs-specs-light.png"><img src="docs/screenshots/specs-specs-light.png" width="420" alt="Très détaillé (clair)"></a><br><b>Très détaillé (clair)</b></td><td align="center" valign="top"><a href="docs/screenshots/specs-settings-dark.png"><img src="docs/screenshots/specs-settings-dark.png" width="420" alt="Paramètres"></a><br><b>Paramètres</b></td></tr>
<tr><td align="center" valign="top" colspan="2"><a href="docs/screenshots/specs-phone-amoled.png"><img src="docs/screenshots/specs-phone-amoled.png" width="220" alt="Aspect téléphone (AMOLED)"></a><br><b>Aspect téléphone (AMOLED)</b></td></tr>
</table>

<sub>Les captures d'écran montrent les écrans de l'application elle-même, avec un PC inventé et un téléphone inventé (de vrais noms de composants, l'appareil de personne) : rien de ce qu'elles montrent n'a été lu sur un vrai ordinateur. L'image du téléphone est la même page à la taille d'un téléphone.</sub>

## Premier lancement

La première fois que vous l'ouvrez (et une fois après une mise à jour), un **Assistant de configuration initiale** parcourt chaque paramètre. Rien ne change à moins que vous ne le modifiiez ; **Tout garder et commencer** laisse tout tel quel, et Paramètres → Assistant de configuration initiale → **Relancer l'assistant de configuration initiale** l'affiche à nouveau. Sur un ordinateur, les étapes sont des icônes sur un chemin en haut (cliquez sur l'une d'elles pour y aller directement), chaque étape montre ce que vous avez changé avec **Annuler**, et Retour et Suivant restent visibles. Sur une tablette, c'est un seul écran de revue rapide ; sur un téléphone, un groupe par écran. **Demander avant de quitter** (Paramètres, désactivé) fait que le bouton X et Quitter demandent une confirmation.

## Ce qu'il fait

- **L’écran des caractéristiques :** votre appareil sous forme de bannière avec ses composants principaux et un score global ; dans une fenêtre d’ordinateur large, aussi **En ce moment** (l’occupation du processeur, de la carte graphique et de la mémoire, et le remplissage du disque système, lus sur ce PC toutes les 3 secondes tant que l’écran est ouvert) et une carte par composant principal avec son score.
- **Quatre niveaux :** Minimal, Général, Détaillé et Très détaillé.
- **Une carte par composant :** système, processeur, carte graphique, mémoire, carte mère, disques, écrans, réseau, audio, batterie, caméras, système d’exploitation…
- **Quatre onglets de plus (Windows et Linux) :**
  - **Éditeur de config :** vos composants à gauche ; choisissez-en un et remplacez-le par un autre de la liste complète (recherche, tri, **Seulement ce qui convient**) pour voir le score qu’obtiendrait le PC modifié pour les jeux, le travail et l’usage courant, les vérifications **Avant d'acheter** (socket et carte mère, type de mémoire, alimentation, longueur de la carte graphique face à votre boîtier, un processeur qui briderait la carte) et une estimation des fps pour 12 jeux. Windows ne peut pas lire l’alimentation, le boîtier ni le ventirad, vous les saisissez donc une fois. **Enregistrer comme config**, **Obtenir son code de partage**, **Comparer avec mon PC**, **Revenir à mon PC**.
  - **Comparer :** vos configs enregistrées (renommer, supprimer) et les codes de partage. Un code (comme `AGS1-0400-800N-…`) ne contient que les composants : aucun nom et aucun numéro de série. Les deux scores côte à côte, composant par composant et par usage.
  - **Classement :** la place de votre PC parmi 5 000 PC typiques, avec recherche et filtres, votre composant le plus faible et la place où un remplacement vous mettrait. Les PC typiques sont construits à partir de la fréquence de chaque composant (parts du Steam Hardware Survey, gardées dans l’application) : ce ne sont pas les PC de vraies personnes.
  - **Vérifications :** des avertissements (disques qui se remplissent, santé des disques, mémoire sous sa vitesse nominale ou une seule barrette, un BIOS ancien, disques durs, usure de la batterie), **Ce qu'il peut encore accueillir** (emplacements mémoire, disques, écrans, USB, alimentation), **Changé depuis** une analyse précédente (une analyse par jour est gardée, les 30 plus récentes) et **Peut-il faire tourner ce jeu?** (voir *Ce qu'il envoie sur Internet*).
  - Les scores viennent d’une liste de composants intégrée à l’application (`web/parts.js`) ; **Récupérer à nouveau** télécharge la copie la plus récente de ce fichier depuis ce dépôt.
- **Sauvegarde en JPEG + TXT :** `C:\Users\<you>\aGolden\aGoldenSpecs\Files` (Windows) ou `~/aGolden/aGoldenSpecs/Files` (Linux), ou le dossier que vous choisissez (voir *Où ça le garde*); `Documents/aGoldenApps/aGoldenSpecs` sur Android : une image de tout le matériel et la même liste au format texte.
- **Image de résumé rapide :** une image à partager. Sur une fenêtre large, elle se trouve à côté du rapport, exactement comme elle sera sauvegardée, avec **Sauvegarder l’image** et **Copier l’image** (la copie dans le presse-papiers, uniquement lorsque vous appuyez dessus). Au-dessus, les quatre niveaux sont représentés par quatre petites images : appuyez sur l’une pour choisir le niveau. Sur une fenêtre étroite, le bouton **Image de résumé rapide** la sauvegarde. Elle suit le niveau que vous choisissez et contient ce que le rapport contient à ce niveau : Minimal affiche les six composants principaux avec chaque élément uniquement par son nom ; les autres niveaux affichent chaque composant et chaque élément (chaque disque, chaque écran) avec ses propres caractéristiques. Rien n’est coupé ou résumé, donc l’image grandit avec le niveau. Le niveau est écrit en bas de l’image.
- **Sans danger pour le partage :** le nom que vous avez donné à l’appareil (par exemple « Le PC d’Alex ») et les noms des appareils Bluetooth sont omis de la page, des fichiers sauvegardés, de leurs noms de fichiers et de l’image de résumé ; le fabricant et le modèle sont affichés à la place. Ils restent cachés jusqu’à ce que vous appuyiez sur **Afficher les informations personnelles** sur l’écran des caractéristiques ou que vous activiez **Paramètres → Confidentialité → Afficher les informations personnelles (nom de l’appareil, de l’utilisateur et Bluetooth)**, désactivé par défaut.
- **Ajouter un lien « Réalisé avec » (facultatif, désactivé) :** une case à cocher sur l’écran des caractéristiques. Si cochée, l’image et le texte sauvegardés se terminent par un lien vers ce dépôt ; si décochée, ils mentionnent l’application et sa version mais ne contiennent aucun lien.
- **Rechercher ↗ :** à côté de chaque composant : une recherche à son sujet (sur le site web de son fabricant si celui-ci est connu), dans votre navigateur.
- **✨ Expliquer (facultatif, l’IA commence à Désactivé) :** ce que l’appareil fait bien et moins bien, et ce qu’il faut améliorer en premier, par l’IA que vous choisissez.
- **Internet est désactivé au départ.** Paramètres → IA/Internet → **Internet** est désactivé la première fois que vous ouvrez l’application : **Récupérer à nouveau** est masqué et **Peut-il faire tourner ce jeu?** indique *Internet est désactivé dans cette app* tant que vous ne l’activez pas. Le désactiver à nouveau liste d’abord tout ce que cela arrête. Ce qu’il n’arrête pas : *Vérifier les mises à jour* (ses propres interrupteurs sous Mises à jour).
- **L’IA commence à Désactivé.** Paramètres → IA/Internet → **Qui répond à ✨** commence à **Désactivé** : le bouton ✨ est masqué et rien n’est jamais envoyé à une IA. Les choix : **Claude** (votre propre clé API Claude), **OpenRouter** (votre propre clé OpenRouter ; modèles gratuits ou payants), **Autre service** (n’importe quelle adresse compatible OpenAI et la clé que vous saisissez) et **Sur ce PC (Ollama)** (un modèle sur cet ordinateur : rien n’en sort). Avec Internet désactivé, seul Ollama peut répondre.
- **Sauvegarde (facultatif, désactivé, Windows et Linux) :** l’icône d’enregistrement à côté de Paramètres. Une copie des paramètres de l’application (vos clés seulement dans une copie verrouillée par un mot de passe) va aux endroits que vous choisissez : **un dossier** (les dossiers OneDrive, Google Drive ou Dropbox fonctionnent aussi), **une clé USB** (copiée quand elle est branchée) ou **WebDAV / Nextcloud** (une adresse que vous saisissez ; seulement quand Internet est activé). **À chaque changement**, **Une fois par jour** ou **Seulement quand j'appuie** ; les 10 dernières copies sont gardées à chaque endroit, et chaque copie est aussi gardée dans `C:\Users\<you>\aGolden\aGoldenSpecs\Backups`. **Verrouiller avec un mot de passe** : la copie est chiffrée (AES-256-GCM, avec une clé tirée de votre mot de passe par scrypt) ; le mot de passe ne peut pas être récupéré. **Comparer** montre ce qu’une copie changerait et **Récupérer** la restaure (une copie de l’état actuel est faite d’abord). Chaque copie nomme l’appareil avec une étiquette inventée (comme *PC 4F2A*), jamais le nom de votre PC.
- **Paramètres dans une fenêtre large :** chaque groupe est une carte, sur 2 ou 3 colonnes, avec une seule recherche en haut, et Mises à jour et la Zone de danger en bas, sur toute la largeur.
- **Écrans tactiles :** balayez vers la gauche ou la droite pour changer d’onglet.
- **Pas de numéros de série, pas d’adresses MAC, pas d’adresses IP, pas de noms de Wi-Fi :** ils ne sont jamais collectés. Une carte réseau dont la vitesse n’est pas signalée par Windows affiche **Inconnu** au lieu d’un nombre inventé.
- **Sauvegarder un rapport seul (facultatif, désactivé) :** sauvegarde un nouveau rapport lorsqu’un changement est détecté. Désactivé : les rapports ne sont sauvegardés que lorsque vous appuyez sur Sauvegarder.
- **Mises à jour :** *Vérifier les mises à jour* (en haut et dans Paramètres → Mises à jour ; Android : faire glisser vers le bas) ouvre un écran avec chaque étape ; installées uniquement lorsque vous appuyez sur Mettre à jour. *Vérifier les mises à jour à l’ouverture de l’application* est facultatif. *Installer immédiatement lorsque j’appuie sur Vérifier les mises à jour* (Paramètres → Mises à jour, désactivé) installe une version qu’une vérification que vous avez lancée trouve.
- **Votre apparence :** thèmes Clair, Sombre et AMOLED, taille du texte, options de la barre d’état système et *Démarrer avec Windows* (Linux : *Démarrer lorsque je me connecte*), tous désactivés. Sur Linux, l’icône de la barre d’état système nécessite la prise en charge d’AppIndicator (sur GNOME, une extension).

**Tout est désactivé au départ.** Chaque option dans les Paramètres est désactivée la première fois que vous l'ouvrez (Internet aussi, et l'IA à Désactivé), et l'application ne se connecte pas tant que vous n'avez pas activé Internet et cliqué sur quelque chose (ou appuyé sur *Vérifier les mises à jour*). Le thème suit le réglage clair/sombre de votre appareil jusqu'à ce que vous en choisissiez un.

## Télécharger et exécuter

### Windows 10 / 11 (64 bits)
1. Téléchargez **`aGoldenSpecs.exe`** depuis la [dernière version](https://github.com/SirGoldenTaco/agoldenspecs-public/releases/latest).
2. Exécutez-le. Rien à installer.
3. Le fichier n'est pas signé numériquement (cela coûte de l'argent chaque année), Windows peut donc afficher *"Windows a protégé votre PC"* : cliquez sur **Plus d'informations → Exécuter quand même**. Pour être sûr que le fichier est bien construit à partir de ce code, consultez [Vérifier par vous-même](#checking-it-yourself).

### Linux (64-bit)
1. Téléchargez **`aGoldenSpecs.AppImage`** depuis la [dernière version](https://github.com/SirGoldenTaco/agoldenspecs-public/releases/latest).
2. Rendez-le exécutable : clic droit → Propriétés → *Autoriser l’exécution du fichier comme programme*, ou `chmod +x aGoldenSpecs.AppImage`.
3. Ouvrez-le. Pas besoin d’installer, pas de droits administrateur. S’il ne s’ouvre pas, lancez-le depuis un terminal pour voir pourquoi ; certains systèmes ont besoin de FUSE 2 pour les AppImages (Ubuntu 24.04 ou plus récent : `sudo apt install libfuse2t64`).

### Android 10 ou plus récent (téléphones, tablettes, TV)
1. Téléchargez **`aGoldenSpecs.apk`** depuis la [dernière version](https://github.com/SirGoldenTaco/agoldenspecs-public/releases/latest) sur votre téléphone.
2. Ouvrez-le et autorisez votre navigateur à installer des applications lorsque Android le demande.
3. Installez. Les mises à jour proviennent uniquement de ce dépôt.

Ou installez-le depuis [aGoldenHub](https://github.com/SirGoldenTaco/agoldenhub-public), qui installe et met à jour toutes les applications aGolden.

Le .exe et l’AppImage s’exécutent depuis n’importe quel dossier où vous les placez, et vous pouvez les déplacer à tout moment : ce que l’application conserve est dans
son propre dossier (voir [Where it keeps things](#where-it-keeps-things)), jamais à côté.

## Où elle range ses fichiers

- **Windows:** tout ce que l'application conserve se trouve dans un seul dossier de votre compte Windows, `C:\Users\<you>\aGolden\aGoldenSpecs` :
  `Settings` (ses paramètres, la position de la fenêtre, vos clés si vous en ajoutez, vos configs enregistrées et les composants que vous avez saisis, une analyse par jour pour Vérifications (les 30 plus récentes, composants seulement), les jeux que vous avez vérifiés, et la liste de composants si vous appuyez sur *Récupérer à nouveau*), `Files` (les rapports que vous enregistrez, sauf si vous choisissez un autre dossier), `Backups` (seulement si vous utilisez Sauvegarde) et, si l'application a besoin d'un programme d'assistance, `bin` (vérifié par son
  SHA-256 avant chaque démarrage ; rien n'est exécuté à partir d'un dossier temporaire). Seul votre compte peut y accéder, donc chaque compte
  sur un PC partagé a le sien.
- **Linux:** c'est la même chose, dans `~/aGolden/aGoldenSpecs`.
- **Android:** les paramètres et les clés restent dans l'application ; les fichiers que vous enregistrez vont dans `Documents/aGoldenApps/aGoldenSpecs` (les anciens dossiers y sont déplacés une fois ; un fichier qu'Android n'autorise pas à déplacer reste où il est).
- **Le .exe (ou AppImage) peut se trouver dans n'importe quel dossier** et vous pouvez le déplacer à tout moment : rien ne dépend de son emplacement. Il ne se déplace jamais
  tout seul.
- **En provenance d'une version antérieure:** ses paramètres sont déplacés ici une fois depuis `%APPDATA%\aGoldenSpecs` (Linux `~/.config/aGoldenSpecs`);
  l'ancien dossier n'est supprimé qu'après vérification de la copie. Un dossier de fichiers qu'une version antérieure utilisait et qui contient encore
  des fichiers continue d'être utilisé (rien ne se déplace tout seul).
- **Les clés et mots de passe (vos clés d'IA, et les mots de passe WebDAV et de Sauvegarde) sont conservés chiffrés:** sur Windows avec la propre protection de Windows pour votre compte (DPAPI), sur Linux dans le
  trousseau système (sans trousseau : uniquement pendant l'exécution de l'application, vous devrez donc la saisir à nouveau la prochaine fois), sur Android dans le Keystore Android.
  Une clé qu'une version antérieure conservait en texte clair est chiffrée la première fois qu'elle est lue.

**Settings → Where files are saved → Change…** permet de choisir un autre dossier ; **Use the default** revient en arrière. Lorsque vous le modifiez, l'application vous demande si vous souhaitez déplacer ce qui est déjà enregistré : rien n'est déplacé à partir d'un dossier que vous avez choisi (uniquement à partir de son propre dossier Files) ; tout le reste dans ce dossier reste en place, et s'il n'y a rien de son propre chef, rien n'est demandé. Settings → **This app's folder** → **Open** affiche l'emplacement de l'application elle-même.

## Ce qu'elle touche sur votre PC

### Windows
| | |
|---|---|
| **Reads** | Informations sur le matériel et Windows, via la bibliothèque open-source `systeminformation` (qui interroge Windows lui-même, par exemple avec WMI). Rien n'est modifié. Tant que l'écran des caractéristiques affiche **En ce moment**, la charge du processeur, de la mémoire et du disque système est lue toutes les 3 secondes. |
| **Exécute** | Seulement pour la jauge graphique de **En ce moment**, et seulement s'il y a une carte NVIDIA : `nvidia-smi` (l'outil de NVIDIA, installé avec son pilote) toutes les 3 secondes tant que cet écran est ouvert, pour lire l'occupation de la carte. Aucune fenêtre, rien n'est modifié ; sans lui, la jauge indique que la valeur n'est pas connue. |
| **Notes de aGoldenHub** | Pendant l'exécution de l'application, elle recherche environ deux fois par seconde deux petits fichiers de note dans son propre dossier `Settings` : `quit.txt`, laissé par [aGoldenHub](https://github.com/SirGoldenTaco/agoldenhub-public) avant de mettre à jour, de désinstaller ou de fermer l'application, ou par une seconde copie de cette application lorsque vous choisissez **Forcer la fermeture** (la copie ouverte se ferme alors normalement), et `raise.txt`, laissé par aGoldenHub lorsque vous cliquez sur l'application alors qu'elle est déjà ouverte (elle passe au premier plan). L'application supprime la note et n'en lit rien ; elle supprime également un fichier résiduel au démarrage. Rien n'est envoyé en ligne. |
| **Writes** | `C:\Users\<you>\aGolden\aGoldenSpecs\Files` (les rapports que vous enregistrez) et `C:\Users\<you>\aGolden\aGoldenSpecs\Settings` (paramètres, position de la fenêtre, vos clés si vous en ajoutez, chiffrées, configs enregistrées, composants saisis, une analyse par jour pour Vérifications, jeux vérifiés). Uniquement avec Sauvegarde activée : ses copies dans `C:\Users\<you>\aGolden\aGoldenSpecs\Backups` et dans le dossier ou la clé USB que vous choisissez. |
| **Changes to Windows** | Uniquement si vous activez *Démarrer avec Windows* : une entrée dans la liste de démarrage de votre utilisateur (Gestionnaire des tâches → Applications au démarrage), supprimée lorsque vous le désactivez. |
| **Administrator rights** | Jamais demandé. |

### Linux
| | |
|---|---|
| **Lit** | Informations sur le matériel et le système, via la bibliothèque open-source `systeminformation` (qui lit les propres fichiers et outils de Linux, tels que `/proc`, `/sys` et `lsblk`). Rien n'est modifié. Quelques détails (modules de mémoire, carte mère et BIOS) ne sont lisibles que par l'administrateur système, ils peuvent donc être manquants ; l'application ne demande jamais de droits d'administrateur. **En ce moment** lit la charge toutes les 3 secondes tant qu'il est affiché, et exécute `nvidia-smi` pour la jauge graphique si une carte NVIDIA l'a (comme sur Windows). |
| **Écrit** | `~/aGolden/aGoldenSpecs/Settings` (paramètres, position de la fenêtre, vos clés si vous en ajoutez, chiffrées, configs enregistrées, composants saisis, une analyse par jour pour Vérifications, jeux vérifiés) et `~/aGolden/aGoldenSpecs/Files` (les rapports que vous enregistrez). Uniquement avec Sauvegarde activée : ses copies dans `~/aGolden/aGoldenSpecs/Backups` et dans le dossier ou la clé USB que vous choisissez. Lors d'une mise à jour que vous choisissez : le nouveau `.AppImage` est téléchargé à côté de celui que vous exécutez et le remplace. |
| **Modifications apportées à votre système** | Uniquement si vous activez *Démarrer à la connexion* : un fichier dans `~/.config/autostart`, supprimé lorsque vous le désactivez. |
| **Droits d'administrateur** | Jamais demandés. |

### Android
| | |
|---|---|
| **Lit** | Informations sur le matériel et le système Android. |
| **Écrit** | `Documents/aGoldenApps/aGoldenSpecs` (les rapports que vous enregistrez) et son propre stockage privé. |
| **Permissions** | Internet ; État du Wi-Fi (détails de l'adaptateur Wi-Fi) ; installer ses propres mises à jour (Android le demande). |
| **Root (facultatif)** | Uniquement si vous l'autorisez : ajoute des détails qu'Android ne montre qu'à root (tels que les tailles des partitions de stockage), lus avec `cat` / `blockdev`. Rien n'est modifié. |

## Ce qu'il envoie sur Internet

**Par lui-même :** rien. **Internet** (Paramètres → IA/Internet) est désactivé au départ : tant que vous ne l'activez pas, *Récupérer à nouveau*, *Peut-il faire tourner ce jeu?*, les sauvegardes WebDAV et les choix d'IA en ligne ne vont pas en ligne. Les mises à jour ont leurs propres interrupteurs : il ne vérifie les mises à jour que lorsque vous appuyez sur *Vérifier les mises à jour* (Windows et Linux ; ou en tirant vers le bas sur Android), ou à chaque ouverture si vous activez *Vérifier les mises à jour à l'ouverture de l'application*. Il ne s'installe jamais seul : vous appuyez sur Mettre à jour, à moins que vous n'activiez *Installer immédiatement lorsque j'appuie sur Vérifier les mises à jour* (dans ce cas, une vérification que vous démarrez installe ce qu'elle trouve).

- **Sur Windows,** le correcteur orthographique intégré est désactivé, donc aucun dictionnaire orthographique n'est téléchargé à l'ouverture de l'application.

Tout le reste ne se produit que lorsque vous utilisez la fonctionnalité :

- **Vérifications de mise à jour :** Windows et Linux interrogent `github.com` : où pointe l'adresse du "dernier lancement" de ce dépôt (c'est-à-dire la dernière version), et le lien de téléchargement direct du fichier lorsque vous appuyez sur Mettre à jour. Android interroge `api.github.com` pour la dernière version de ce dépôt. Sur Windows et Linux, GitHub ne compte ni l'un ni l'autre dans sa limite horaire ; s'il indique un jour "trop de requêtes", l'application vous indique l'heure à laquelle réessayer.
- **✨ Expliquer (facultatif, l'IA commence à Désactivé) :** le rapport sous forme de texte (sans numéros de série ni adresses MAC) à l'IA que vous avez choisie : `api.anthropic.com` (Claude, votre clé), `openrouter.ai` (OpenRouter, votre clé), l'adresse que vous avez saisie (Autre service, votre clé) ou `127.0.0.1:11434` (Ollama sur cet ordinateur : rien n'en sort).
- **Récupérer à nouveau (Éditeur de config, Comparer, Classement ; Internet activé) :** télécharge la liste de composants la plus récente, `web/parts.js` de ce dépôt, depuis `raw.githubusercontent.com`. Rien sur votre PC n'est envoyé.
- **Peut-il faire tourner ce jeu? (Vérifications ; Internet activé) :** quand vous appuyez sur **Vérifier**, le nom que vous avez saisi est envoyé à la recherche du magasin Steam (`store.steampowered.com`), puis la configuration requise de ce jeu est lue dans la fiche du magasin. Rien sur votre PC n'est envoyé : la comparaison se fait dans l'application.
- **Sauvegarde vers WebDAV / Nextcloud (facultatif, désactivé) :** chaque copie va à l'adresse que vous avez saisie, avec votre nom d'utilisateur et votre mot de passe, uniquement quand Internet est activé.
- **Rechercher ↗ :** ouvre `duckduckgo.com` ou le site web du fabricant de la pièce dans votre navigateur, uniquement lorsque vous cliquez dessus.

- **La carte et la barre aGoldenHub** (Paramètres → aGoldenHub) : la carte affiche l'une des autres applications aGolden publiques, avec un lien vers [aGoldenHub](https://github.com/SirGoldenTaco/agoldenhub-public) ; **Afficher la barre aGoldenHub en bas de l'application** (désactivée par défaut) ajoute une barre qui les parcourt. Les deux sont des liens simples : rien n'est chargé ou envoyé tant que vous n'en cliquez pas sur un.

C'est la liste complète des adresses dans le code. Il n'y a pas de compte, pas de publicités, pas d'analyses et pas de serveur de journaux. Une clé d'IA, si vous en ajoutez une, reste sur votre appareil et ne va qu'au service auquel elle appartient (avec Claude, chaque réponse coûte quelques centimes sur votre propre compte Claude Console).

## Fenêtres contextuelles et fenêtres de commande

Chaque question et message est une fenêtre contextuelle propre à l'application, avec son propre aspect. Une fenêtre de commande n'apparaît que dans deux cas, et une fenêtre contextuelle intégrée l'indique d'abord, avec ce qu'elle fait : lors de l'installation d'une mise à jour (**Mise à jour vers v…**, **Forcer la mise à jour**, ou **Installer immédiatement lorsque je clique sur Vérifier les mises à jour** : l'invite de commande Windows attend que l'application se ferme, place la nouvelle version à la place de l'ancien .exe, rouvre l'application et se ferme), et pour **Réinitialiser l'application** / **Désinstaller** dans la Zone de danger (elle termine le travail une fois que l'application a fermé).

**Forcer la fermeture** (proposée lorsque vous ouvrez une deuxième copie alors qu'une autre est déjà ouverte) : si la copie ouverte s'exécute en tant qu'administrateur et que Windows refuse de la fermer, une fenêtre contextuelle l'indique et demande confirmation. Ce n'est qu'après avoir cliqué sur **Oui** que l'application démarre Windows PowerShell une seule fois, sans fenêtre, pour demander à Windows les droits d'administrateur (Windows affiche sa propre question) et ferme cette copie ; rien d'autre n'est exécuté. **Non** laisse tout tel quel.

La question **Quitter … ?** (affichée lorsque **Demander avant de quitter** est activée) comporte une case à cocher **Ne plus demander** : la cocher et cliquer sur **Quitter** désactive **Demander avant de quitter**, et les Paramètres permettent de le réactiver. Aucune autre fenêtre contextuelle ne comporte une telle case ; la Zone de danger et tout ce qui déplace ou supprime des fichiers demandent confirmation à chaque fois.

## Vérifiez par vous-même

- **Le code :** tout ce sur quoi l'application fonctionne se trouve dans ce dépôt (`desktop/` et `web/` pour Windows et Linux, `android/` pour Android).
- **Construit par GitHub :** chaque version est créée par GitHub Actions à partir de ce code ([`.github/workflows/build.yml`](.github/workflows/build.yml)), sur les propres machines de GitHub ; rien n'est téléchargé manuellement. Chaque version indique le commit et renvoie vers la construction exacte.
- **Attestations signées :** GitHub signe un enregistrement de la construction qui a créé chaque fichier. Avec l'[GitHub CLI](https://cli.github.com) :

  ```
  gh attestation verify aGoldenSpecs.exe -R SirGoldenTaco/agoldenspecs-public
  gh attestation verify aGoldenSpecs.apk -R SirGoldenTaco/agoldenspecs-public
  gh attestation verify aGoldenSpecs.AppImage -R SirGoldenTaco/agoldenspecs-public
  ```

- **SHA-256 et VirusTotal :** chaque version liste le SHA-256 de chaque fichier et renvoie vers l'analyse VirusTotal (environ 70 moteurs antivirus).
- **Pas de serveur de logs :** l'application n'a aucune adresse vers laquelle envoyer des logs ou des rapports.
- **La clé de signature Android** appartient uniquement aux éditions publiques aGolden ; le nom de son certificat ne mentionne aucune personne (`CN=aGolden public edition`).
- **Compilez-la vous-même :** bifurquez le dépôt et exécutez le workflow *Build apps*, ou sur votre PC :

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

## Removing it

> ⚠️ **Réinitialiser l'application** et **Désinstaller** sont irréversibles : elles suppriment ses paramètres, vos clés, vos configs enregistrées et les analyses gardées. **Les fichiers que vous avez sauvegardés restent** à moins que vous ne cochiez la case ci-dessous, tout comme les copies de Sauvegarde (`Backups`, et les endroits que vous avez choisis) : supprimez-les vous-même si vous voulez qu'ils disparaissent.

**Depuis l'application :** Paramètres → **Zone de danger** (rouge foncé, repliée jusqu'à ce que vous l'ouvriez). Appuyez sur un bouton 3 fois, puis l'application
vous le demande une nouvelle fois et affiche exactement ce qui va disparaître et ce qui va rester ; rien ne se passe tant que vous ne dites pas Oui.

- **Réinitialiser l'application** vide son dossier `Settings` et l'ouvre à nouveau.
- **Désinstaller** supprime ses dossiers `Settings` et `bin`, ses raccourcis et au démarrage avec Windows (Linux : à la connexion), puis vous indique
  où se trouve le .exe (il est également supprimé uniquement s'il se trouve à l'intérieur du dossier de l'application ; sinon, supprimez-le vous-même).
  **Les rapports que vous avez sauvegardés restent**, à moins que vous ne cochiez **Supprimer également mes fichiers sauvegardés (N fichiers, X Mo)** (non coché par défaut). Un dossier que
  vous avez choisi vous-même reste toujours intact. Le dossier de l'application ne disparaît que s'il ne contient plus rien.

**Manuellement :**

**Windows :** Fermez-le (également depuis la barre d'état système) et supprimez `aGoldenSpecs.exe` où vous l'avez placé, puis `C:\Users\<you>\aGolden\aGoldenSpecs`
(son dossier `Files` contient ce que vous avez sauvegardé : conservez-le si vous le souhaitez). Si vous avez activé *Démarrer avec Windows*, désactivez-le d'abord.

**Linux :** Fermez-le (également depuis la barre d'état système) et supprimez `aGoldenSpecs.AppImage`, puis `~/aGolden/aGoldenSpecs`. Si vous avez activé *Démarrer à la connexion*,
désactivez-le d'abord (ou supprimez son fichier dans `~/.config/autostart`). Une clé conservée dans votre trousseau système y reste jusqu'à ce que vous la supprimiez
avec l'application de trousseau de votre bureau.

**Android :** Paramètres → Zone de danger → **Désinstaller** (avec la même case : lorsqu'elle est cochée, vos fichiers sauvegardés dans
`Documents/aGoldenApps/aGoldenSpecs` sont supprimés immédiatement, même si vous annulez ensuite la désinstallation propre d'Android), ou désinstallez-le
comme n'importe quelle application (appuyez longuement sur son icône → Désinstaller) : ses paramètres et ses clés disparaissent avec lui ; les fichiers que vous avez sauvegardés dans
`Documents/aGoldenApps/aGoldenSpecs` restent.

## Notes

- Windows 10 / 11 (64-bit), Linux (64-bit), Android 10 ou plus récent, Android TV / Google TV.
- Certains détails dépendent de ce que le matériel signale (les ordinateurs portables, les machines virtuelles et les téléviseurs signalent moins d'informations).
- Projet personnel, fourni tel quel, sans garantie.
- Vous avez trouvé un bug ? [Ouvrez un problème](../../issues/new/choose) (évitez d'y inclure des informations personnelles). Un problème de sécurité ? Consultez [SECURITY.md](.github/SECURITY.md).

## Ce qui a changé

Consultez [CHANGELOG.md](CHANGELOG.md). Chaque version liste également les fichiers modifiés depuis la précédente, avec un lien vers la comparaison ligne par ligne.

## Licence

[MIT](LICENSE).

## About

Un rapport des spécifications de l'appareil sur lequel il fonctionne (PC Windows et Linux, téléphones, tablettes et téléviseurs Android), enregistré sous forme d'image et de fichier texte. Pas de compte, pas de suivi.
