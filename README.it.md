<!-- source-sha256: 23c2b5531302c3e9dd777c647f5c9e52c701721ee2558e6fc43ca2b1fed642ce -->
> Questa pagina è stata tradotta automaticamente e può contenere errori. La pagina in inglese è il riferimento: [README.md](README.md).

<p align="center"><img src="docs/screenshots/banner.png" alt="aGoldenSpecs" width="100%"></p>

# aGoldenSpecs

Un report delle specifiche di qualsiasi dispositivo su cui viene eseguito: PC Windows e Linux, telefoni e tablet Android, e Android TV / Google TV.

Libero e open source. I download vengono generati dal codice presente in questo repository da GitHub, e puoi verificarlo tu stesso (vedi [Verificarlo da soli](#checking-it-yourself)).

## Lingue

[English](README.md) · [Français](README.fr.md) · [Español](README.es.md) · [Deutsch](README.de.md) · [Português (Brasil)](README.pt-BR.md) · [Italiano](README.it.md) · [Nederlands](README.nl.md) · [Polski](README.pl.md) · [Русский](README.ru.md) · [Українська](README.uk.md) · [Türkçe](README.tr.md) · [日本語](README.ja.md) · [한국어](README.ko.md) · [简体中文](README.zh-CN.md) · [繁體中文](README.zh-TW.md)

15 lingue: English, Français, Español, Deutsch, Português (Brasil), Italiano, Nederlands, Polski, Русский,
Українська, Türkçe, 日本語, 한국어, 简体中文 and 繁體中文. Il francese è scritto a mano; le altre sono state tradotte con modelli di
intelligenza artificiale (uno locale e Claude per le righe nuove dalla 2.0) e poi verificate: alcune righe potrebbero risultare un po' rigide.
Correzioni benvenute (apri un issue).

L'app si apre nella lingua del tuo dispositivo, se disponibile, altrimenti in inglese. **Impostazioni → Language** la modifica in qualsiasi momento: un menu che puoi piegare, con una casella di ricerca, in cui ogni lingua è scritta con il proprio nome. Tutto il testo è contenuto nell'app stessa (`web/lang/`): nulla viene tradotto online e nulla viene scaricato. Il report sullo schermo, sia le immagini che il report .txt, segue la lingua (titoli, etichette e valori; i nomi dei modelli restano invariati). Su Android, alcuni valori composti da più parti possono ancora apparire in inglese.

## Ringraziamenti speciali

- **Leyley** ([@ThatGirlLeyley](https://github.com/ThatGirlLeyley)): cervello umano, test e idee
- **ryuuko-kryoto** ([@ryuuko-kryoto](https://github.com/ryuuko-kryoto)): cervello umano, test e idee
- **licorecoil** ([@licorecoil](https://github.com/licorecoil)): cervello umano, test e idee
- **paranoid.K** ([@ParanoidKryoTo](https://github.com/ParanoidKryoTo)): cervello umano, test e idee

## Anteprima

<table>
<tr><td align="center" valign="top"><a href="docs/screenshots/specs-specs-dark.png"><img src="docs/screenshots/specs-specs-dark.png" width="420" alt="La schermata Specifiche"></a><br><b>La schermata Specifiche</b></td><td align="center" valign="top"><a href="docs/screenshots/specs-build-dark.png"><img src="docs/screenshots/specs-build-dark.png" width="420" alt="Editor di build"></a><br><b>Editor di build</b></td></tr>
<tr><td align="center" valign="top"><a href="docs/screenshots/specs-specs-light.png"><img src="docs/screenshots/specs-specs-light.png" width="420" alt="Altamente dettagliato (leggero)"></a><br><b>Altamente dettagliato (leggero)</b></td><td align="center" valign="top"><a href="docs/screenshots/specs-settings-dark.png"><img src="docs/screenshots/specs-settings-dark.png" width="420" alt="Impostazioni"></a><br><b>Impostazioni</b></td></tr>
<tr><td align="center" valign="top"><a href="docs/screenshots/specs-speed-dark.png"><img src="docs/screenshots/specs-speed-dark.png" width="420" alt="Test di velocità"></a><br><b>Test di velocità</b></td><td align="center" valign="top"><a href="docs/screenshots/specs-phone-amoled.png"><img src="docs/screenshots/specs-phone-amoled.png" width="220" alt="Aspetto telefono (AMOLED)"></a><br><b>Aspetto telefono (AMOLED)</b></td></tr>
</table>

<sub>Le screenshot mostrano le schermate dell'app con un PC fittizio e uno smartphone fittizio (nomi di componenti reali, nessun dispositivo reale): nulla in esse è stato letto da un computer reale. L'immagine dello smartphone è la stessa pagina a dimensione smartphone.</sub>

## Primo avvio

La prima volta che lo apri (e una volta dopo un aggiornamento), una breve **Start setup** passa in rassegna ogni impostazione. Nulla viene modificato a meno che tu non lo faccia; **Keep everything and start** lascia tutto com'è, e Impostazioni → Start setup → **Run the start setup again** lo mostra di nuovo. Su un computer, i passaggi sono icone su un percorso nella parte superiore (clicca su una qualsiasi per saltarci), ogni passaggio mostra cosa hai modificato con **Undo**, e Back e Next restano visibili. Su un tablet è uno schermo di revisione rapida, su uno smartphone un gruppo per schermo. **Ask before quitting** (Impostazioni, disattivato) fa sì che X e Quit chiedano prima.

## Cosa fa

- **La schermata Specifiche:** il tuo dispositivo come banner con le sue principali componenti e un punteggio complessivo; su una finestra del computer ampia anche **Adesso** (quanto sono occupati processore, scheda grafica e memoria e quanto è pieno l'unità di sistema, letti da questo PC ogni 3 secondi mentre la schermata è aperta) e una scheda per ogni componente principale con il suo punteggio.
- **Quattro livelli:** Minimo, Generale, Dettagliato e Altamente dettagliato.
- **Una scheda per componente:** sistema, processore, grafica, memoria, scheda madre, unità, display, rete, audio, batteria, fotocamere, sistema operativo…
- **Altre quattro schede (Windows e Linux):**
  - **Editor di configurazione:** le tue componenti a sinistra; selezionale una e scegline un'altra dall'elenco completo (cerca, ordina, **Solo ciò che è compatibile**) per vedere quale punteggio avrebbe il PC modificato per giochi, lavoro e uso quotidiano, i controlli **Prima di acquistare** (socket e scheda, tipo di memoria, alimentatore, la lunghezza della scheda rispetto al tuo case, un processore che limiterebbe la scheda) e una stima dei fps per 12 giochi. Windows non può leggere l'alimentatore, il case o il dissipatore, quindi li digiti tu una volta. **Salva come configurazione**, **Ottieni il suo codice di condivisione**, **Confronta con il mio PC**, **Ripristina al mio PC**. Per processori, grafica e memoria si può scegliere **Componenti desktop**, **Componenti portatili** o **Desktop e portatile**: anche i chip per portatili (Laptop GPU, Max-Q e modelli M) e la memoria per portatili (SODIMM) sono nell'elenco, contrassegnati come solo portatile.
  - **Confronta:** le tue configurazioni salvate (rinomina, rimuovi) e i codici di condivisione. Un codice (come `AGS1-0400-800N-…`) contiene solo le componenti: nessun nome e nessun numero di serie. Entrambi i punteggi affiancati, componente per componente e per uso.
  - **Classifica:** dove si colloca il tuo PC tra 5.000 PC tipici, con ricerca e filtri, la tua componente più debole e dove ti collocherebbe un cambio. I PC tipici sono composti in base a quanto è comune ogni componente (percentuali del sondaggio hardware di Steam, conservate all'interno dell'app): non sono PC di persone reali.
  - **Controlli:** avvisi (unità che si stanno riempiendo, salute delle unità, memoria sotto la sua velocità nominale o un singolo modulo, un BIOS vecchio, dischi rigidi, usura della batteria), **Cosa può ancora accettare** (slot di memoria, unità, schermi, USB, alimentazione), **Cambiato da** una scansione precedente (viene conservata una scansione al giorno, le 30 più recenti) e **Può far girare questo gioco?** (vedi *Cosa invia su Internet*).
  - I punteggi provengono da un elenco di componenti all'interno dell'app (`web/parts.js`); **Ricarica** ottiene la copia più recente di quel file da questo repository.
- **Test di velocità (scheda propria, anche su telefoni e tablet):** il ping, il download e l'upload di questa connessione, per cosa va bene (videochiamate, film in 4K, giochi online, quanto ci mette un gioco da 100 GB), i tuoi test precedenti come elenco o grafico, e un'immagine o un testo da condividere. Parte solo quando premi **Avvia test** e richiede Internet attivo (disattivato all'inizio); finché è disattivato, il pulsante apre quell'impostazione.
- **Salva come JPEG + TXT:** `C:\Users\<you>\aGolden\aGoldenSpecs\Files` (Windows) o `~/aGolden/aGoldenSpecs/Files` (Linux), o la cartella che scegli (vedi *Dove conserva le cose*); `Documents/aGoldenApps/aGoldenSpecs` su Android: un'immagine di tutto l'hardware e la stessa lista come testo.
- **Immagine riassuntiva rapida:** un'immagine da condividere. Su una finestra ampia si trova accanto al rapporto, esattamente come verrà salvata, con **Salva immagine** e **Copia immagine** (la copia negli appunti, solo quando la premi). Sopra di essa i quattro livelli sono quattro piccole immagini: premi una per scegliere il livello. Su una finestra stretta il pulsante **Immagine riassuntiva rapida** la salva. Segue il livello che scegli e contiene ciò che il rapporto contiene a quel livello: Minimo mostra le sei componenti principali con ogni voce solo per nome; gli altri livelli mostrano ogni componente e ogni voce (ogni unità, ogni schermo) con i suoi dati. Nulla viene tagliato o riassunto, quindi l'immagine cresce con il livello. Il livello è scritto in basso nell'immagine.
- **Sicuro da condividere:** il nome proprio del dispositivo (ad esempio "PC di Alex") non viene mai mostrato né salvato: al suo posto compaiono produttore e modello. I nomi dei dispositivi Bluetooth restano fuori dalla pagina, dai file salvati, dai loro nomi e dall'immagine di riepilogo finché non premi **Mostra informazioni personali** nella schermata **Specifiche** o attivi **Impostazioni → Privacy → Mostra informazioni personali (nomi dei dispositivi Bluetooth)**, disattivato all'inizio.
- **Aggiungi un link "Realizzato con" (opzionale, disattivato):** una casella di controllo nella schermata Specifiche. Se spuntata, l'immagine e il testo salvati terminano con un link a questo repository; se non spuntata, indicano l'app e la sua versione ma non contengono alcun link.
- **Cerca ↗:** accanto a ogni componente: una ricerca per essa (sul sito web del produttore quando il produttore è noto), nel tuo browser.
- **✨ Spiegamelo (opzionale, l'IA parte da Off):** in cosa il dispositivo è bravo e debole, e cosa aggiornare per primo, dall'IA che scegli.
- **Internet parte da Off.** Impostazioni → IA/Internet → **Internet** è disattivato la prima volta che apri l'app: **Ricarica** è nascosto e **Può far girare questo gioco?** dice *Internet è disattivato in questa app* finché non lo attivi. Disattivarlo di nuovo elenca prima tutto ciò che si ferma. Non fermato da questo: *Controlla aggiornamenti* (i suoi interruttori sotto Aggiornamenti).
- **L'IA parte da Off.** Impostazioni → IA/Internet → **Chi risponde ✨** parte da **Off**: il pulsante ✨ è nascosto e nulla viene mai inviato a un'IA. Le scelte: **Claude** (la tua chiave API Claude), **OpenRouter** (la tua chiave OpenRouter; modelli gratuiti o a pagamento), **Altro servizio** (qualsiasi indirizzo e chiave compatibili con OpenAI che digiti) e **Su questo PC (Ollama)** (un modello su questo computer: nulla ne esce). Con Internet disattivato, solo Ollama può rispondere.
- **Backup (opzionale, disattivato, Windows, Linux e Android):** l'icona di salvataggio accanto a Impostazioni. Una copia delle impostazioni dell'app (le tue chiavi solo in una copia bloccata con una password) va nei luoghi che scegli: **una cartella** (funzionano anche cartelle OneDrive, Google Drive o Dropbox), **una chiavetta USB** (copiata quando è collegata) o **WebDAV / Nextcloud** (un indirizzo che digiti; solo mentre Internet è attivo). **Ad ogni modifica**, **Una volta al giorno** o **Solo quando premo**; le ultime 10 copie sono conservate in ogni luogo, e ogni copia è anche conservata in `C:\Users\<you>\aGolden\aGoldenSpecs\Backups`. **Blocca con una password**: la copia è crittografata (AES-256-GCM, con una chiave creata dalla tua password tramite scrypt); la password non può essere recuperata. **Confronta** mostra cosa cambierebbe una copia e **Ripristina** la ripristina (viene prima creata una copia di come stanno le cose adesso). Ogni copia indica il dispositivo con un'etichetta inventata (come *PC 4F2A*), mai il nome del tuo PC.
- **Impostazioni → Log (Windows e Linux):** l'app mantiene un breve elenco dei propri errori solo su questo computer (`Settings\logs\errors.txt`, al massimo 512 KB, un file più vecchio conservato; Reset lo svuota). Nulla viene inviato. **Esporta i miei log** salva una copia con i dettagli personali rimossi prima (il tuo nome utente, il nome di questo computer, la tua cartella home, indirizzi e-mail e Internet, chiavi) e la mostra prima che tu la salvi.
- **Impostazioni su una finestra ampia:** ogni gruppo è una scheda, in 2 o 3 colonne, con una ricerca in alto (trova anche corrispondenze approssimative), e Aggiornamenti e la Zona di pericolo in basso a tutto schermo. **Dove si trova l'app** mostra il .exe (AppImage) con **Mostra** e **Sposta…**.
- **Schermi touch:** scorri a sinistra o a destra per cambiare scheda. Un'anteprima dell'immagine si apre più grande quando la premi.
- **Nessun numero di serie, nessun indirizzo MAC, nessun indirizzo IP, nessun nome Wi-Fi:** non vengono mai raccolti. Un adattatore di rete la cui velocità Windows non riporta mostra **Sconosciuto** invece di un numero inventato.
- **Salva un rapporto da solo (opzionale, disattivato):** salva un nuovo rapporto quando qualcosa è cambiato. Disattivato: i rapporti vengono salvati solo quando premi Salva.
- **Aggiornamenti:** *Controlla aggiornamenti* (in alto e in Impostazioni → Aggiornamenti; Android: tira verso il basso) apre una schermata con ogni passaggio; installato solo quando premi Aggiorna. *Controlla aggiornamenti all'avvio* è opzionale. *Installa subito quando premo Controlla aggiornamenti* (Impostazioni → Aggiornamenti, disattivato) installa una versione che un controllo avviato da te trova.
- **Il tuo aspetto:** temi Chiaro, Scuro e AMOLED, dimensione del testo, movimento, opzioni della tray e *Avvia con Windows* (Linux: *Avvia quando accedo*), tutti disattivati. Su Linux l'icona della tray richiede il supporto AppIndicator (su GNOME, un'estensione).

**Tutto parte spento.** Ogni interruttore in Impostazioni è spento la prima volta che lo apri (anche Internet, e AI su Off), e l'app non va online finché non attivi Internet e premi qualcosa (o premi *Check for updates*). Il tema segue l'impostazione chiaro / scuro del tuo dispositivo finché non ne scegli uno.

## Scarica ed esegui

### Windows 10 / 11 (64-bit)
1. Scarica **`aGoldenSpecs.exe`** dalla [ultima release](https://github.com/SirGoldenTaco/agoldenspecs-public/releases/latest).
2. Esegui il file. Non è necessario installare nulla.
3. Il file non è firmato digitalmente (un costo che si ripete ogni anno), quindi Windows potrebbe visualizzare il messaggio *"Windows ha protetto il tuo PC"*: clicca su **Altre informazioni → Esegui comunque**. Per verificare che il file sia stato effettivamente compilato da questo codice, consulta [Verifica personale](#checking-it-yourself).

### Linux (64-bit)
1. Scarica **`aGoldenSpecs.AppImage`** dalla [ultima release](https://github.com/SirGoldenTaco/agoldenspecs-public/releases/latest).
2. Rendilo eseguibile: tasto destro → Proprietà → *Consenti l'esecuzione del file come programma*, oppure `chmod +x aGoldenSpecs.AppImage`.
3. Aprilo. Non c'è nulla da installare, non servono diritti di amministratore. Se non si apre, avvialo da un terminale per vedere il motivo; alcuni sistemi necessitano di FUSE 2 per gli AppImage (Ubuntu 24.04 o versioni successive: `sudo apt install libfuse2t64`).

### Android 10 o versioni successive (telefoni, tablet, TV)
1. Scarica **`aGoldenSpecs.apk`** dalla [ultima release](https://github.com/SirGoldenTaco/agoldenspecs-public/releases/latest) sul tuo telefono.
2. Aprilo e consenti al browser di installare le app quando Android lo richiede.
3. Installa. Gli aggiornamenti provengono solo da questo repository.

Oppure installalo da [aGoldenHub](https://github.com/SirGoldenTaco/agoldenhub-public), che installa e aggiorna ogni app aGolden.

Il file .exe e l'AppImage vengono eseguiti da qualsiasi cartella in cui li posizioni e puoi spostarli in qualsiasi momento: ciò che l'app conserva si trova nella sua cartella dedicata (vedi [Dove conserva i dati](#where-it-keeps-things)), mai accanto ad essa.

## Dove conserva i dati

- **Windows:** tutto ciò che l'app conserva si trova in un'unica cartella del tuo account Windows, `C:\Users\<you>\aGolden\aGoldenSpecs`:
  `Settings` (le sue impostazioni, la posizione della finestra, le tue chiavi se ne aggiungi, le tue build salvate e le parti che hai digitato, una scansione al giorno per Checks (le 30 più recenti, solo parti), i giochi che hai verificato, i tuoi test di velocità (i 100 più recenti) e l'elenco delle parti se premi *Fetch again*, e `logs` con i suoi errori), `Files` (i report che salvi, a meno che tu non scelga un'altra cartella), `Backups` (solo se usi Backup) e, se l'app ha bisogno di un programma ausiliario, `bin` (verificato contro il suo
  SHA-256 prima di ogni avvio; nulla viene eseguito da una cartella temporanea). Solo il tuo account può aprirla, quindi ogni account
  su un PC condiviso ha la sua.
- **Linux:** lo stesso, in `~/aGolden/aGoldenSpecs`.
- **Android:** impostazioni e chiavi restano all'interno dell'app; i file che salvi vanno in `Documents/aGoldenApps/aGoldenSpecs` (le cartelle precedenti vengono spostate lì una sola volta; un file che Android non consente di spostare resta dove si trova).
- **Il .exe (o AppImage) può stare in qualsiasi cartella** e puoi spostarlo in qualsiasi momento: nulla dipende dalla sua posizione. Non si
  sposta mai da solo.
- **Se provieni da una versione precedente:** le sue impostazioni vengono spostate qui una sola volta da `%APPDATA%\aGoldenSpecs` (Linux `~/.config/aGoldenSpecs`);
  la vecchia cartella viene rimossa solo dopo che la copia è stata verificata. Una cartella file usata da una versione precedente che contiene ancora
  file continua a essere utilizzata (nulla si sposta da solo).
- **Chiavi e password (le tue chiavi AI, e le password WebDAV e Backup) sono mantenute crittografate:** su Windows con la protezione nativa di Windows per il tuo account (DPAPI), su Linux nel
  keyring di sistema (senza keyring: solo mentre l'app è in esecuzione, quindi la inserisci di nuovo la prossima volta), su Android nell'Android Keystore.
  Una chiave che una versione precedente teneva in testo semplice viene crittografata la prima volta che viene letta.

**Impostazioni → Dove vengono salvati i file → Cambia…** sceglie un'altra cartella; **Usa il predefinito** torna indietro. Quando la cambi, l'app chiede se spostare ciò che è già salvato: nulla viene spostato da una cartella che hai scelto (solo dalla sua cartella Files); qualsiasi altra cosa in quella cartella resta, e se non c'è nulla di suo, non viene chiesto nulla. Impostazioni → **Cartella di questa app** → **Apri** mostra dove si trova l'app stessa.

## Cosa tocca sul tuo PC

### Windows
| | |
|---|---|
| **Reads** | Informazioni su hardware e Windows, tramite la libreria open-source `systeminformation` (che interroga Windows stesso, ad esempio tramite WMI). Non viene modificato nulla. Mentre la schermata Specifiche mostra **Right now**, il carico di processore, memoria e unità di sistema viene letto ogni 3 secondi. |
| **Runs** | Solo per il grafico grafico di **Right now**, e solo se è presente una scheda NVIDIA: `nvidia-smi` (lo strumento di NVIDIA, installato con il suo driver) ogni 3 secondi mentre quella schermata è aperta, per leggere quanto è occupata la scheda. Nessuna finestra, non viene modificato nulla; senza di esso il grafico indica che non è noto. |
| **Notes from aGoldenHub** | Mentre l'app è in esecuzione, cerca circa due volte al secondo due piccoli file di nota nella sua cartella `Impostazioni`: `quit.txt`, lasciato da [aGoldenHub](https://github.com/SirGoldenTaco/agoldenhub-public) prima di aggiornare, disinstallare o chiudere l'app, o da una seconda copia di questa app quando scegli **Force close** (la copia aperta si chiude quindi nel modo normale), e `raise.txt`, lasciato da aGoldenHub quando clicchi l'app lì mentre è già aperta (viene portata in primo piano). L'app elimina la nota e non legge nulla da essa; elimina anche una nota residua all'avvio. Nulla viene inviato online. |
| **Writes** | `C:\Users\<you>\aGolden\aGoldenSpecs\Files` (i report che salvi) e `C:\Users\<you>\aGolden\aGoldenSpecs\Settings` (impostazioni, posizione della finestra, le tue chiavi se ne aggiungi, crittografate, build salvate, parti digitate, una scansione al giorno per Checks, giochi verificati, test di velocità). Solo con Backup attivo: le sue copie in `C:\Users\<you>\aGolden\aGoldenSpecs\Backups` e nella cartella o chiavetta USB che scegli. |
| **Voce del menu Start** | Windows ne riceve una per l'app la prima volta che mostra un avviso. A ogni avvio l'app controlla che questa voce (e una copia aggiunta alla barra delle applicazioni) apra il file `.exe` che conservi, così l'icona e la voce funzionano anche dopo un aggiornamento. Nient'altro nel menu Start viene toccato. |
| **Changes to Windows** | Solo se attivi *Start with Windows*: una voce nell'elenco di avvio del tuo utente (Gestione attività → App di avvio), rimossa quando la disattivi. |
| **Administrator rights** | Mai richieste. |

### Linux
| | |
|---|---|
| **Reads** | Informazioni su hardware e sistema, tramite la libreria open source `systeminformation` (che legge i file e gli strumenti nativi di Linux, come `/proc`, `/sys` e `lsblk`). Non viene modificato nulla. Alcuni dettagli (moduli di memoria, scheda madre e BIOS) sono leggibili solo dall'amministratore di sistema, quindi potrebbero risultare assenti; l'app non richiede mai i diritti di amministratore. **Right now** legge il carico ogni 3 secondi mentre è visualizzata ed esegue `nvidia-smi` per il misuratore grafico se una scheda NVIDIA lo supporta (come su Windows). |
| **Writes** | `~/aGolden/aGoldenSpecs/Settings` (impostazioni, posizione della finestra, le tue chiavi se ne aggiungi, cifrate, build salvate, parti digitate, una scansione al giorno per Checks, giochi verificati, test di velocità) e `~/aGolden/aGoldenSpecs/Files` (i report che salvi). Solo con Backup attivo: le sue copie in `~/aGolden/aGoldenSpecs/Backups` e nella cartella o chiavetta USB che scegli. Durante l'installazione di un aggiornamento scelto da te: il nuovo `.AppImage` viene scaricato accanto a quello in esecuzione e rinominato sovrascrivendolo. |
| **Changes to your system** | Solo se attivi *Start when I sign in*: un file in `~/.config/autostart`, rimosso quando lo disattivi. |
| **Administrator rights** | Mai richiesti. |

### Android
| | |
|---|---|
| **Lettura** | Informazioni hardware e di sistema di Android. |
| **Scrittura** | `Documents/aGoldenApps/aGoldenSpecs` (i report che salvi) e la sua archiviazione privata. Solo con il backup attivo: copie delle sue impostazioni nella cartella che scegli. |
| **Permessi** | Internet; stato Wi-Fi (i dettagli dell'adattatore Wi-Fi); installazione dei propri aggiornamenti (Android lo richiede). |
| **Root (facoltativo)** | Solo se lo consenti: aggiunge dettagli che Android mostra solo a root (come le dimensioni delle partizioni di archiviazione), letti con `cat` / `blockdev`. Non viene modificato nulla. |

## Cosa invia su internet

**Da solo:** nulla. **Internet** (Impostazioni → AI/Internet) è disattivato all'inizio: finché non lo attivi, *Ricarica*, *Può far girare questo gioco?*, *Test di velocità*, i backup WebDAV e le opzioni AI online non vanno online. Gli aggiornamenti hanno i propri interruttori: controlla gli aggiornamenti solo quando premi *Controlla aggiornamenti* (Windows e Linux; o trascina verso il basso su Android), oppure ogni volta che si apre se attivi *Controlla aggiornamenti all'avvio*. Non li installa mai da solo: premi Aggiorna, a meno che non attivi *Installa subito quando premo Controlla aggiornamenti* (in tal caso un controllo che avvii installa ciò che trova).

- **Su Windows,** il correttore ortografico integrato è disattivato, quindi nessun dizionario ortografico viene scaricato all'avvio dell'app.

Tutto il resto avviene solo quando usi la funzione:

- **Controlli aggiornamenti:** Windows e Linux interrogano `github.com`: l'indirizzo della "release più recente" di questo repository (cioè la versione più recente) e il link di download diretto del file quando premi Aggiorna. Android interroga `api.github.com` per la release più recente di questo repository. Su Windows e Linux GitHub non conta nessuno dei due contro il limite orario; se mai dice "troppi", l'app ti indica l'ora per riprovare.
- **✨ Spiegamelo (facoltativo, AI disattivata di default):** il report come testo (senza numeri di serie o indirizzi MAC) all'AI che hai scelto: `api.anthropic.com` (Claude, la tua chiave), `openrouter.ai` (OpenRouter, la tua chiave), l'indirizzo che hai digitato (Altro servizio, la tua chiave) o `127.0.0.1:11434` (Ollama su questo computer: nulla ne esce).
- **Ricarica (Editor build, Confronto, Classifica; Internet attivo):** scarica l'elenco componenti più recente, `web/parts.js` di questo repository, da `raw.githubusercontent.com`. Non viene inviato nulla sul tuo PC.
- **Può far girare questo gioco? (Controlli; Internet attivo):** quando premi **Controlla**, il nome che hai digitato va alla ricerca del negozio Steam (`store.steampowered.com`), poi i requisiti di quel gioco vengono letti dai dettagli del negozio per esso. Non viene inviato nulla sul tuo PC: il confronto viene fatto nell'app.
- **Test di velocità (Internet attivo):** quando premi **Avvia test**, l'app scarica e carica dati di prova senza significato con i server per il test di velocità di Cloudflare (`speed.cloudflare.com`): fino a 40 MB (Piccolo), 260 MB (Normale) o 650 MB (Lungo). Cloudflare vede il tuo indirizzo internet, come ogni sito che apri; l'app non aggiunge nulla sul tuo dispositivo. Non legge, conserva o condivide mai il tuo indirizzo, il tuo operatore o dove sei. **Ferma** lo interrompe subito.
- **Backup su WebDAV / Nextcloud (facoltativo, disattivato):** ogni copia va all'indirizzo che hai digitato, con il tuo nome utente e password, solo mentre Internet è attivo.
- **Cerca ↗:** apre `duckduckgo.com` o il sito web del produttore del componente nel tuo browser, solo quando lo clicchi.

- **La scheda e la barra di aGoldenHub** (Impostazioni → aGoldenHub): la scheda mostra una delle altre app pubbliche aGolden, con un link a
  [aGoldenHub](https://github.com/SirGoldenTaco/agoldenhub-public); **Mostra la barra di aGoldenHub in fondo all'app** (disattivata inizialmente) aggiunge una barra che le attraversa. Entrambe sono
  semplici link: nulla viene caricato o inviato finché non ne clicchi uno.

Questa è l'elenco completo degli indirizzi nel codice. Non ci sono account, pubblicità, analisi o server di log. Una chiave AI, se ne aggiungi una, resta sul tuo dispositivo e va solo al servizio a cui appartiene (con Claude, ogni risposta costa pochi centesimi sul tuo account Claude Console).

## Finestre pop-up e finestre di comando

Ogni domanda e messaggio è un pop-up dell'app, con il suo aspetto. Una finestra di comando viene mostrata solo in due casi, e un
pop-up in-app lo comunica prima, specificando cosa fa: durante l'installazione di un aggiornamento (**Aggiorna a v…**, **Aggiornamento forzato** o
**Installa subito quando premo Verifica aggiornamenti**: il prompt dei comandi di Windows attende che l'app si chiuda, sostituisce la
vecchia .exe con la nuova versione, riapre l'app e si chiude da solo) e per **Reimposta l'app** / **Disinstalla**
nella Zona di pericolo (completa l'operazione una volta che l'app si è chiusa).

**Forza chiusura** (proposta quando si apre una seconda copia mentre una è già aperta): se la copia aperta viene eseguita come amministratore e Windows rifiuta di chiuderla, un pop-up lo comunica e chiede prima. Solo dopo **Sì** l'app avvia Windows PowerShell una volta, senza finestra, per richiedere a Windows i diritti di amministratore (Windows mostra la sua domanda) e chiudere quella copia; non viene eseguito nulla altro. **No** lascia tutto com'è.

La domanda **Uscire …?** (mostrata quando **Chiedi prima di uscire** è attivo) ha una casella **Non chiedere più**: spuntandola e premendo **Esci** disattiva **Chiedi prima di uscire**, e Impostazioni lo riattiva. Nessun altro pop-up ha una casella del genere; la Zona di pericolo e qualsiasi operazione che sposta o elimina file chiede ogni volta.

## Verificalo tu stesso

- **Il codice:** tutto ciò che l'app esegue si trova in questo repository (`desktop/` e `web/` per Windows e Linux, `android/` per Android).
- **Creato da GitHub:** ogni release viene generata da GitHub Actions a partire da questo codice ([`.github/workflows/build.yml`](.github/workflows/build.yml)), sulle macchine di GitHub; nulla viene caricato manualmente. Ogni release indica il commit e fornisce un link alla build esatta.
- **Attestazioni firmate:** GitHub firma un registro che indica quale build ha generato ciascun file. Con la [GitHub CLI](https://cli.github.com):

  ```
  gh attestation verify aGoldenSpecs.exe -R SirGoldenTaco/agoldenspecs-public
  gh attestation verify aGoldenSpecs.apk -R SirGoldenTaco/agoldenspecs-public
  gh attestation verify aGoldenSpecs.AppImage -R SirGoldenTaco/agoldenspecs-public
  ```

- **SHA-256 and VirusTotal:** ogni release elenca l'SHA-256 di ciascun file e collega la sua scansione VirusTotal (circa 70 motori antivirus).
- **Nessun server di log:** l'app non ha un indirizzo a cui inviare log o report.
- **La chiave di firma Android** appartiene solo alle edizioni pubbliche di aGolden; il suo certificato non nomina alcuna persona (`CN=aGolden public edition`).
- **Compila tu stesso:** fork del repository ed esegui il workflow *Build apps*, oppure sul tuo PC:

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

## Rimuoverlo

> ⚠️ **Reset the app** e **Uninstall** non possono essere annullati: eliminano le sue impostazioni, le tue chiavi, le build salvate, i test di velocità, le scansioni conservate e il suo registro degli errori. **I file che hai salvato restano** a meno che non spunti la casella qui sotto, e lo stesso vale per le copie di Backup (`Backups`, e le posizioni che hai scelto): eliminali tu stesso se vuoi che spariscano.

**Dall'app:** Impostazioni → **Danger zone** (rosso scuro, ripiegata finché non la apri). Premi un pulsante 3 volte, poi l'app
chiede una volta in più e mostra esattamente cosa va e cosa resta; non succede nulla a meno che tu non dica Sì.

- **Reset the app** svuota la sua cartella `Settings` e la riapre.
- **Uninstall** rimuove le sue cartelle `Settings` e `bin`, i suoi collegamenti e l'avvio con Windows (Linux: all'accesso), poi ti dice
  dove si trova il .exe (viene eliminato anche solo quando si trova all'interno della cartella dell'app; altrimenti eliminalo tu stesso).
  **I Report che hai salvato restano**, a meno che non spunti **Also delete my saved files (N files, X MB)** (non spuntata all'inizio). Una cartella che
  hai scelto tu resta sempre. La cartella dell'app viene rimossa solo se non resta nulla al suo interno.

**A mano:**

**Windows:** Chiudilo (anche dalla tray) ed elimina `aGoldenSpecs.exe` ovunque l'abbia messo, poi `C:\Users\<you>\aGolden\aGoldenSpecs`
(la sua cartella `Files` contiene ciò che hai salvato: conservalo se lo vuoi). Se hai attivato *Start with Windows*, disattivalo prima.

**Linux:** Chiudilo (anche dalla tray) ed elimina `aGoldenSpecs.AppImage`, poi `~/aGolden/aGoldenSpecs`. Se hai attivato *Start when I sign in*,
disattivalo prima (oppure elimina il suo file in `~/.config/autostart`). Una chiave conservata nel tuo keyring di sistema resta lì finché non la rimuovi
con l'app del keyring del tuo desktop.

**Android:** Impostazioni → Danger zone → **Uninstall** (con la stessa casella: quando spuntata, i tuoi file salvati in
`Documents/aGoldenApps/aGoldenSpecs` vengono eliminati immediatamente, anche se poi annulli la disinstallazione di Android), oppure disinstallalo
come qualsiasi altra app (lungo-pressione sulla sua icona → Uninstall): le sue impostazioni e chiavi vanno con esso; i file che hai salvato in
`Documents/aGoldenApps/aGoldenSpecs` restano.

## Note

- Windows 10 / 11 (64-bit), Linux (64-bit), Android 10 o versioni successive, Android TV / Google TV.
- Alcuni dettagli dipendono da ciò che l'hardware riporta (i portatili, le macchine virtuali e le TV riportano meno informazioni).
- Un progetto hobbistico, fornito così com'è, senza garanzia.
- Hai trovato un bug? [Apri un issue](../../issues/new/choose) (non includere dati personali). Un problema di sicurezza? Vedi [SECURITY.md](.github/SECURITY.md). Nell'app: **Impostazioni → Suggerisci un'idea o segnala un bug** (apre questa pagina; l'app non invia nulla).

## Cosa è cambiato

Vedi [CHANGELOG.md](CHANGELOG.md). Ogni rilascio elenca anche i file modificati rispetto al precedente, con un link al confronto riga per riga.

## Licenza

[MIT](LICENSE).

## About

Un report delle specifiche del dispositivo su cui viene eseguito (PC Windows e Linux, telefoni, tablet e TV Android), salvato come immagine e file di testo. Nessun account, nessun tracciamento.
