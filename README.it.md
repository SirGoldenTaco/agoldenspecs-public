<!-- source-sha256: 241ed2a3ad5c9da6d14244a5ca019924191cb110039c06ab3346427b584075ef -->
> Questa pagina è stata tradotta automaticamente e può contenere errori. La pagina in inglese è il riferimento: [README.md](README.md).

# aGoldenSpecs

Un report sulle specifiche dell'hardware su cui viene eseguito: PC Windows e Linux, telefoni e tablet Android e Android TV / Google TV.

Gratuito e open source. I download sono creati dal codice in questo repository da GitHub, e puoi verificarlo tu stesso (vedi [Checking it yourself](#checking-it-yourself)).

## Lingue

[English](README.md) · [Français](README.fr.md) · [Español](README.es.md) · [Deutsch](README.de.md) · [Português (Brasil)](README.pt-BR.md) · [Italiano](README.it.md) · [Nederlands](README.nl.md) · [Polski](README.pl.md) · [Русский](README.ru.md) · [Українська](README.uk.md) · [Türkçe](README.tr.md) · [日本語](README.ja.md) · [한국어](README.ko.md) · [简体中文](README.zh-CN.md) · [繁體中文](README.zh-TW.md)

15 lingue: Inglese, Francese, Spagnolo, Tedesco, Portoghese (Brasile), Italiano, Olandese, Polacco, Russo,
Ucraino, Turco, Giapponese, Coreano, Cinese semplificato e Cinese tradizionale. Il francese è scritto a mano; le altre sono state tradotte con modelli AI (uno locale, e Claude per le righe nuove della 2.0) e poi verificate: alcune righe potrebbero risultare un po' rigide. Benvenuti i suggerimenti (apri una segnalazione).

L'app si apre nella lingua del tuo dispositivo se disponibile, altrimenti in inglese. **Impostazioni → Lingua** la modifica in qualsiasi momento: un menu a scomparsa con una casella di ricerca, dove ogni lingua è scritta nel suo nome originale. Ogni testo è contenuto all'interno dell'app stessa (`web/lang/`): nulla viene tradotto online e nulla viene scaricato. Il report visualizzato, sia le immagini che il report .txt, segue la lingua impostata (titoli, etichette e valori; i nomi dei modelli rimangono invariati). Su Android, alcuni valori composti da più parti potrebbero ancora essere visualizzati in inglese.

## Ringraziamenti speciali

- **Leyley** ([@blankedblaze-a11y](https://github.com/blankedblaze-a11y)): cervello umano, test e idee
- **ryuuko-kryoto** ([@ryuuko-kryoto](https://github.com/ryuuko-kryoto)): cervello umano, test e idee
- **licorecoil** ([@licorecoil](https://github.com/licorecoil)): cervello umano, test e idee
- **paranoid.K** ([@ParanoidKryoTo](https://github.com/ParanoidKryoTo)): cervello umano, test e idee

## Anteprima

<table>
<tr><td align="center" valign="top"><a href="docs/screenshots/specs-specs-dark.png"><img src="docs/screenshots/specs-specs-dark.png" width="420" alt="La schermata delle specifiche"></a><br><b>La schermata delle specifiche</b></td><td align="center" valign="top"><a href="docs/screenshots/specs-build-dark.png"><img src="docs/screenshots/specs-build-dark.png" width="420" alt="Configuratore"></a><br><b>Configuratore</b></td></tr>
<tr><td align="center" valign="top"><a href="docs/screenshots/specs-specs-light.png"><img src="docs/screenshots/specs-specs-light.png" width="420" alt="Altamente dettagliato (chiaro)"></a><br><b>Altamente dettagliato (chiaro)</b></td><td align="center" valign="top"><a href="docs/screenshots/specs-settings-dark.png"><img src="docs/screenshots/specs-settings-dark.png" width="420" alt="Impostazioni"></a><br><b>Impostazioni</b></td></tr>
<tr><td align="center" valign="top" colspan="2"><a href="docs/screenshots/specs-phone-amoled.png"><img src="docs/screenshots/specs-phone-amoled.png" width="220" alt="Aspetto da telefono (AMOLED)"></a><br><b>Aspetto da telefono (AMOLED)</b></td></tr>
</table>

<sub>Gli screenshot mostrano le schermate dell'app stessa con un PC inventato e un telefono inventato (nomi di componenti reali, il dispositivo di nessuno): nulla di ciò che contengono è stato letto da un computer reale. L'immagine del telefono è la stessa pagina in formato telefono.</sub>

## Primo avvio

La prima volta che lo apri (e una volta dopo un aggiornamento), una breve **Configurazione iniziale** esamina ogni impostazione. Nulla cambia a meno che tu non lo cambi; **Mantieni tutto e inizia** lascia tutto com'è, e Impostazioni → Configurazione iniziale → **Esegui di nuovo la configurazione iniziale** la mostra di nuovo. Su un computer, i passaggi sono icone lungo un percorso in alto (clicca su uno qualsiasi per andarci direttamente), ogni passaggio mostra cosa hai cambiato con **Annulla**, e Indietro e Avanti restano sempre visibili. Su un tablet è una sola schermata di riepilogo rapido; su un telefono, un gruppo per schermata. **Chiedi prima di uscire** (Impostazioni, disattivato) fa chiedere prima alla X e a Esci.

## Cosa fa

- **La schermata delle specifiche:** il tuo dispositivo come banner con i suoi componenti principali e un punteggio complessivo; su una finestra ampia di un computer anche **In questo momento** (quanto sono occupati il processore, la scheda grafica e la memoria e quanto è piena l'unità di sistema, letto da questo PC ogni 3 secondi mentre la schermata è aperta) e una scheda per ogni componente principale con il suo punteggio.
- **Quattro livelli:** Minimo, Generale, Dettagliato e Altamente dettagliato.
- **Una scheda per componente:** sistema, processore, grafica, memoria, scheda madre, unità, display, rete, audio, batteria, fotocamere, sistema operativo…
- **Altre quattro schede (Windows e Linux):**
  - **Configuratore:** i tuoi componenti a sinistra; scegline uno e sostituiscilo con un altro dall'elenco completo (ricerca, ordinamento, **Solo compatibili**) per vedere che punteggio avrebbe il PC modificato per giochi, lavoro e uso quotidiano, i controlli **Prima di acquistare** (socket e scheda madre, tipo di memoria, alimentatore, la lunghezza della scheda video rispetto al tuo case, un processore che frenerebbe la scheda video) e una stima degli fps per 12 giochi. Windows non può leggere alimentatore, case o dissipatore, quindi li inserisci una volta. **Salva come configurazione**, **Ottieni il codice di condivisione**, **Confronta con il mio PC**, **Torna al mio PC**.
  - **Confronta:** le tue configurazioni salvate (rinomina, rimuovi) e i codici di condivisione. Un codice (come `AGS1-0400-800N-…`) contiene solo i componenti: nessun nome e nessun numero di serie. Entrambi i punteggi affiancati, componente per componente e per uso.
  - **Classifica:** dove si colloca il tuo PC tra 5.000 PC tipici, con ricerca e filtri, il tuo componente più debole e dove ti porterebbe una sostituzione. I PC tipici sono costruiti in base a quanto è comune ogni componente (quote dello Steam Hardware Survey, conservate nell'app): non sono PC di persone reali.
  - **Controlli:** avvisi (unità che si riempiono, salute delle unità, memoria sotto la velocità nominale o un solo modulo, un BIOS vecchio, dischi rigidi, usura della batteria), **Cosa può ancora accogliere** (slot di memoria, unità, schermi, USB, alimentazione), **Cambiato dal** giorno di una scansione precedente (se ne conserva una al giorno, le 30 più recenti) e **Riesce a far girare questo gioco?** (vedi *Cosa invia tramite internet*).
  - I punteggi vengono da un elenco di componenti nell'app (`web/parts.js`); **Scarica di nuovo** prende la copia più recente di quel file da questo repository.
- **Salva come JPEG + TXT:** `C:\Users\<you>\aGolden\aGoldenSpecs\Files` (Windows) o `~/aGolden/aGoldenSpecs/Files` (Linux), o la cartella che scegli (vedi *Dove salva i dati*); `Documents/aGoldenApps/aGoldenSpecs` su Android: un'immagine di tutto l'hardware e la stessa lista come testo.
- **Immagine riassuntiva rapida:** un'immagine da condividere. Su una finestra ampia si affianca al report, esattamente come verrà salvata, con **Salva immagine** e **Copia immagine** (la copia negli appunti, solo quando la premi). Sopra, i quattro livelli sono quattro piccole immagini: premi una per scegliere il livello. Su una finestra stretta il pulsante **Immagine riassuntiva rapida** la salva. Segue il livello che scegli e mantiene ciò che il report contiene a quel livello: Minimo mostra le sei parti principali con ogni elemento solo per nome; gli altri livelli mostrano ogni parte e ogni elemento (ogni unità, ogni schermo) con i suoi dati. Nulla viene tagliato o riassunto, quindi l'immagine cresce con il livello. Il livello è scritto in fondo all'immagine.
- **Sicuro da condividere:** il nome che hai dato al dispositivo (ad esempio "PC di Alex") e i nomi dei dispositivi Bluetooth vengono omessi dalla pagina, dai file salvati, dai loro nomi file e dall'immagine riassuntiva; vengono mostrati invece il produttore e il modello. Rimangono nascosti finché non premi **Mostra informazioni personali** nella schermata delle specifiche o attivi **Impostazioni → Privacy → Mostra informazioni personali (dispositivo, utente e nomi Bluetooth)**, disattivato di default.
- **Aggiungi un link "Realizzato con" (opzionale, disattivato):** una casella di controllo nella schermata delle specifiche. Spuntata, l'immagine e il testo salvati terminano con un link a questo repository; non spuntata, indicano l'app e la sua versione ma non contengono alcun link.
- **Cerca ↗:** accanto a ogni componente: una ricerca per esso (sul sito web del produttore quando il produttore è noto), nel tuo browser.
- **✨ Spiega (opzionale, l'AI parte da Disattivato):** cosa il dispositivo sa fare bene e male, e cosa aggiornare prima, dall'AI che scegli.
- **Internet parte disattivato.** Impostazioni → AI/Internet → **Internet** è disattivato la prima volta che apri l'app: **Scarica di nuovo** non è visibile e **Riesce a far girare questo gioco?** dice *Internet è disattivato in questa app* finché non lo attivi. Disattivarlo di nuovo elenca prima tutto ciò che blocca. Non viene bloccato: *Verifica aggiornamenti* (ha i suoi interruttori in Aggiornamenti).
- **L'AI parte da Disattivato.** Impostazioni → AI/Internet → **Chi risponde a ✨** parte da **Disattivato**: il pulsante ✨ non è visibile e nulla viene mai inviato a un'AI. Le scelte: **Claude** (la tua chiave API Claude), **OpenRouter** (la tua chiave OpenRouter; modelli gratuiti o a pagamento), **Altro servizio** (qualsiasi indirizzo compatibile con OpenAI e la chiave che inserisci) e **Su questo PC (Ollama)** (un modello su questo computer: nulla esce da esso). Con Internet disattivato, solo Ollama può rispondere.
- **Backup (opzionale, disattivato, Windows e Linux):** l'icona di salvataggio accanto a Impostazioni. Una copia delle impostazioni dell'app (le tue chiavi solo in una copia bloccata con password) va nei posti che scegli: **una cartella** (vanno bene anche le cartelle di OneDrive, Google Drive o Dropbox), **una chiavetta USB** (copiata quando viene collegata) o **WebDAV / Nextcloud** (un indirizzo che inserisci; solo mentre Internet è attivo). **A ogni modifica**, **Una volta al giorno** o **Solo quando premo**; le ultime 10 copie sono conservate in ogni posto, e ogni copia è conservata anche in `C:\Users\<you>\aGolden\aGoldenSpecs\Backups`. **Blocca con password**: la copia è crittografata (AES-256-GCM, con una chiave ricavata dalla tua password tramite scrypt); la password non può essere recuperata. **Confronta** mostra cosa cambierebbe una copia e **Ripristina** la ripristina (prima viene fatta una copia dello stato attuale). Ogni copia indica il dispositivo con un'etichetta inventata (come *PC 4F2A*), mai con il nome del tuo PC.
- **Impostazioni su una finestra ampia:** ogni gruppo è una scheda, su 2 o 3 colonne, con una sola ricerca in alto, e Aggiornamenti e la Zona pericolosa lungo tutto il fondo.
- **Schermi touch:** scorri a sinistra o a destra per cambiare scheda.
- **Nessun numero di serie, nessun indirizzo MAC, nessun indirizzo IP, nessun nome Wi-Fi:** non vengono mai raccolti. Una scheda di rete la cui velocità Windows non riporta mostra **Sconosciuto** invece di un numero inventato.
- **Salva un report da solo (opzionale, disattivato):** salva un nuovo report quando qualcosa è cambiato. Disattivato: i report vengono salvati solo quando premi Salva.
- **Aggiornamenti:** *Controlla aggiornamenti* (in alto e in Impostazioni → Aggiornamenti; Android: trascina verso il basso) apre una schermata con ogni passaggio; installato solo quando premi Aggiorna. *Controlla aggiornamenti all'apertura dell'app* è opzionale. *Installa subito quando premo Controlla aggiornamenti* (Impostazioni → Aggiornamenti, disattivato) installa una versione che un controllo che hai avviato trova.
- **Il tuo aspetto:** temi Chiaro, Scuro e AMOLED, dimensione del testo, opzioni della barra delle applicazioni e *Avvia con Windows* (Linux: *Avvia quando accedo*), tutti disattivati. Su Linux l'icona della barra delle applicazioni richiede il supporto AppIndicator (su GNOME, un'estensione).

**Tutto parte disattivato.** Ogni interruttore nelle Impostazioni è disattivato la prima volta che apri l'app (anche Internet, e l'AI su Disattivato), e l'app non va online finché non attivi Internet e premi qualcosa (o premi *Verifica aggiornamenti*). Il tema segue l'impostazione chiara/scura del tuo dispositivo finché non ne scegli uno.

## Scarica ed esegui

### Windows 10 / 11 (64-bit)
1. Scarica **`aGoldenSpecs.exe`** dall' [ultima versione](https://github.com/SirGoldenTaco/agoldenspecs-public/releases/latest).
2. Esegui. Non c'è nulla da installare.
3. Il file non è firmato digitalmente (questo costa denaro ogni anno), quindi Windows potrebbe dire *"Windows ha protetto il tuo PC"*: clicca **Altre informazioni → Esegui comunque**. Per essere sicuro che il file sia effettivamente costruito da questo codice, vedi [Verificalo tu stesso](#checking-it-yourself).

### Linux (64-bit)
1. Scarica **`aGoldenSpecs.AppImage`** dall'[ultima versione](https://github.com/SirGoldenTaco/agoldenspecs-public/releases/latest).
2. Rendilo eseguibile: clic destro → Proprietà → *Consenti l'esecuzione del file come programma*, oppure `chmod +x aGoldenSpecs.AppImage`.
3. Aprilo. Non c'è nulla da installare, non servono diritti di amministratore. Se non si apre, avvialo da terminale per vedere il motivo; alcuni sistemi necessitano di FUSE 2 per AppImages (Ubuntu 24.04 o successivo: `sudo apt install libfuse2t64`).

### Android 10 o successivo (telefoni, tablet, TV)
1. Scarica **`aGoldenSpecs.apk`** dall'[ultima versione](https://github.com/SirGoldenTaco/agoldenspecs-public/releases/latest) sul tuo telefono.
2. Aprilo e consenti al tuo browser di installare app quando Android lo chiede.
3. Installa. Gli aggiornamenti provengono solo da questo repository.

Oppure installalo da [aGoldenHub](https://github.com/SirGoldenTaco/agoldenhub-public), che installa e aggiorna ogni app aGolden.

Il .exe e l'AppImage si eseguono da qualsiasi cartella tu li metta, e puoi spostarli in qualsiasi momento: ciò che l'app conserva è nella
sua cartella (vedi [Dove salva i dati](#where-it-keeps-things)), mai accanto ad essa.

## Dove salva i dati

- **Windows:** tutto ciò che l'app memorizza si trova in una cartella del tuo account Windows, `C:\Users\<you>\aGolden\aGoldenSpecs`:
  `Settings` (le sue impostazioni, la posizione della finestra, le tue chiavi se ne aggiungi, le tue configurazioni salvate e i componenti che hai inserito, una scansione al giorno per Controlli (le 30 più recenti, solo componenti), i giochi che hai controllato, e l'elenco dei componenti se premi *Scarica di nuovo*), `Files` (i report che salvi, a meno che tu non scelga un'altra cartella), `Backups` (solo se usi il Backup) e, se l'app necessita di un programma di supporto, `bin` (verificato con il suo
  SHA-256 prima di ogni avvio; nulla viene eseguito da una cartella temporanea). Solo il tuo account può aprirla, quindi ogni account
  su un PC condiviso ha la propria.
- **Linux:** lo stesso, in `~/aGolden/aGoldenSpecs`.
- **Android:** impostazioni e chiavi rimangono all'interno dell'app; i file salvati vanno in `Documents/aGoldenApps/aGoldenSpecs` (le cartelle precedenti vengono spostate lì una sola volta; un file che Android non permette di spostare rimane dove si trova).
- **L'eseguibile .exe (o AppImage) può trovarsi in qualsiasi cartella** e puoi spostarlo in qualsiasi momento: nulla dipende da dove si trova. Non si sposta mai
  da solo.
- **Provenendo da una versione precedente:** le sue impostazioni vengono spostate qui una sola volta da `%APPDATA%\aGoldenSpecs` (Linux `~/.config/aGoldenSpecs`);
  la vecchia cartella viene rimossa solo dopo aver verificato la copia. Una cartella dei file utilizzata da una versione precedente che contiene ancora
  file continua a essere utilizzata (nulla si sposta da solo).
- **Le chiavi e le password (le tue chiavi AI, e le password di WebDAV e del Backup) sono conservate in forma crittografata:** su Windows con la protezione nativa di Windows per il tuo account (DPAPI), su Linux nel
  portachiavi di sistema (senza portachiavi: solo durante l'esecuzione dell'app, quindi dovrai reinserirla la prossima volta), su Android nel Keystore di Android.
  Una chiave conservata in chiaro in una versione precedente viene crittografata la prima volta che viene letta.

**Impostazioni → Dove vengono salvati i file → Cambia…** seleziona un'altra cartella; **Usa l'impostazione predefinita** torna indietro. Quando la modifichi, l'app chiede se spostare ciò che è già salvato: nulla viene spostato da una cartella che hai scelto (solo dalla sua cartella File); qualsiasi altra cosa in quella cartella rimane e, se non contiene nulla di suo, non viene chiesto nulla. Impostazioni → **Cartella di questa app** → **Apri** mostra dove si trova l'app stessa.

## Cosa tocca sul tuo PC

### Windows
| | |
|---|---|
| **Reads** | Informazioni sull'hardware e su Windows, tramite la libreria open-source `systeminformation` (che interroga direttamente Windows, ad esempio con WMI). Nulla viene modificato. Mentre la schermata delle specifiche mostra **In questo momento**, il carico di processore, memoria e unità di sistema viene letto ogni 3 secondi. |
| **Esegue** | Solo per l'indicatore grafico di **In questo momento**, e solo se c'è una scheda NVIDIA: `nvidia-smi` (lo strumento di NVIDIA, installato con il suo driver) ogni 3 secondi mentre quella schermata è aperta, per leggere quanto è occupata la scheda. Nessuna finestra, nulla viene modificato; senza di esso l'indicatore dice che il valore non è noto. |
| **Note da aGoldenHub** | Mentre l'app è in esecuzione, cerca circa due volte al secondo due piccoli file di notifica nella sua cartella `Settings`: `quit.txt`, lasciato da [aGoldenHub](https://github.com/SirGoldenTaco/agoldenhub-public) prima di aggiornare, disinstallare o chiudere l'app, oppure da una seconda copia di questa app quando si sceglie **Forza chiusura** (la copia aperta si chiude normalmente), e `raise.txt`, lasciato da aGoldenHub quando si fa clic sull'app lì mentre è già aperta (viene portata in primo piano). L'app elimina la nota e non legge nulla da essa; elimina anche eventuali file residui all'avvio. Nulla viene inviato online. |
| **Writes** | `C:\Users\<you>\aGolden\aGoldenSpecs\Files` (i report che salvi) e `C:\Users\<you>\aGolden\aGoldenSpecs\Settings` (impostazioni, posizione della finestra, le tue chiavi se ne aggiungi, crittografate, configurazioni salvate, componenti inseriti, una scansione al giorno per Controlli, giochi controllati). Solo con il Backup attivo: le sue copie in `C:\Users\<you>\aGolden\aGoldenSpecs\Backups` e nella cartella o chiavetta USB che scegli. |
| **Changes to Windows** | Solo se attivi *Avvia con Windows*: una voce nella lista di avvio del tuo utente (Task Manager → App di avvio), rimossa quando lo disattivi. |
| **Administrator rights** | Mai richiesti. |

### Linux
| | |
|---|---|
| **Legge** | Informazioni hardware e di sistema, tramite la libreria open-source `systeminformation` (che legge i file e gli strumenti di Linux, come `/proc`, `/sys` e `lsblk`). Nulla viene modificato. Alcuni dettagli (moduli di memoria, scheda madre e BIOS) sono leggibili solo dall'amministratore di sistema, quindi potrebbero mancare; l'app non richiede mai permessi di amministratore. **In questo momento** legge il carico ogni 3 secondi mentre è visibile, ed esegue `nvidia-smi` per l'indicatore grafico se una scheda NVIDIA lo ha (come su Windows). |
| **Scrive** | `~/aGolden/aGoldenSpecs/Settings` (impostazioni, posizione della finestra, le tue chiavi se ne aggiungi, criptate, configurazioni salvate, componenti inseriti, una scansione al giorno per Controlli, giochi controllati) e `~/aGolden/aGoldenSpecs/Files` (i report che salvi). Solo con il Backup attivo: le sue copie in `~/aGolden/aGoldenSpecs/Backups` e nella cartella o chiavetta USB che scegli. Durante un aggiornamento che scegli: la nuova `.AppImage` viene scaricata accanto a quella in esecuzione e sovrascritta. |
| **Modifiche al tuo sistema** | Solo se attivi *Avvia all'accesso*: un file in `~/.config/autostart`, rimosso quando la disattivi. |
| **Permessi di amministratore** | Mai richiesti. |

### Android
| | |
|---|---|
| **Legge** | Informazioni hardware e di sistema di Android. |
| **Scrive** | `Documents/aGoldenApps/aGoldenSpecs` (i report che salvi) e il suo spazio di archiviazione privato. |
| **Permessi** | Internet; stato della connessione Wi-Fi (dettagli dell'adattatore Wi-Fi); installa i propri aggiornamenti (Android lo chiede). |
| **Root (opzionale)** | Solo se lo permetti: aggiunge dettagli che Android mostra solo a root (come le dimensioni delle partizioni di archiviazione), letti con `cat` / `blockdev`. Nulla viene modificato. |

## Cosa invia tramite internet

**Di per sé:** nulla. **Internet** (Impostazioni → AI/Internet) parte disattivato: finché non lo attivi, *Scarica di nuovo*, *Riesce a far girare questo gioco?*, i backup WebDAV e le scelte di AI online non vanno online. Gli aggiornamenti hanno i loro interruttori: controlla gli aggiornamenti solo quando premi *Verifica aggiornamenti* (Windows e Linux; oppure scorri verso il basso su Android), o ogni volta che si apre se attivi *Verifica aggiornamenti all'apertura dell'app*. Non si installa da solo: premi Aggiorna, a meno che tu non attivi *Installa subito quando premo Verifica aggiornamenti* (in tal caso, una verifica che avvii installa ciò che trova).

- **Su Windows,** il correttore ortografico integrato è disattivato, quindi nessun dizionario ortografico viene scaricato all'apertura dell'app.

Tutto il resto accade solo quando utilizzi la funzione:

- **Controlli aggiornamenti:** Windows e Linux interrogano `github.com`: dove punta l'indirizzo "ultima versione" di questo repository (cioè l'ultima versione), e il link di download diretto del file quando premi Aggiorna. Android interroga `api.github.com` per l'ultima release di questo repository. Su Windows e Linux GitHub non conta nessuno dei due ai fini del limite orario; se dovesse mai dire "troppe richieste", l'app ti comunica quando riprovare.
- **✨ Spiega (opzionale, l'AI parte da Disattivato):** il report come testo (senza numeri di serie o indirizzi MAC) all'AI che hai scelto: `api.anthropic.com` (Claude, la tua chiave), `openrouter.ai` (OpenRouter, la tua chiave), l'indirizzo che hai inserito (Altro servizio, la tua chiave) o `127.0.0.1:11434` (Ollama su questo computer: nulla esce da esso).
- **Scarica di nuovo (Configuratore, Confronta, Classifica; Internet attivo):** scarica l'elenco dei componenti più recente, `web/parts.js` di questo repository, da `raw.githubusercontent.com`. Nulla del tuo PC viene inviato.
- **Riesce a far girare questo gioco? (Controlli; Internet attivo):** quando premi **Controlla**, il nome che hai inserito va alla ricerca dello store di Steam (`store.steampowered.com`), poi i requisiti di quel gioco vengono letti dalla sua scheda nello store. Nulla del tuo PC viene inviato: il confronto avviene nell'app.
- **Backup su WebDAV / Nextcloud (opzionale, disattivato):** ogni copia va all'indirizzo che hai inserito, con il tuo nome utente e la tua password, solo mentre Internet è attivo.
- **Cerca ↗:** apre `duckduckgo.com` o il sito web del produttore del componente nel tuo browser, solo quando ci clicchi sopra.

- **La scheda e la barra aGoldenHub** (Impostazioni → aGoldenHub): la scheda mostra una delle altre app aGolden pubbliche, con un link a [aGoldenHub](https://github.com/SirGoldenTaco/agoldenhub-public); **Mostra la barra aGoldenHub nella parte inferiore dell'app** (disattivata inizialmente) aggiunge una barra che le attraversa. Entrambi sono link semplici: nulla viene caricato o inviato finché non ne clicchi uno.

Questa è la lista completa degli indirizzi nel codice. Non c'è account, pubblicità, analisi o server di log. Una chiave AI, se la aggiungi, rimane sul tuo dispositivo e va solo al servizio a cui appartiene (con Claude, ogni risposta costa pochi centesimi sul tuo account Claude Console).

## Pop-up e finestre di comando

Ogni domanda e messaggio è una pop-up propria dell'app, con il suo aspetto personalizzato. Una finestra di comando appare solo in due casi, e una pop-up interna lo comunica prima, spiegando cosa fa: durante l'installazione di un aggiornamento (**Aggiorna a v…**, **Aggiorna forzatamente**, o **Installa subito quando premo Controlla aggiornamenti**: il prompt dei comandi di Windows attende la chiusura dell'app, sostituisce il vecchio file .exe con la nuova versione, riapre l'app e si chiude), e per **Ripristina l'app** / **Disinstalla** nella Zona Pericolosa (completa l'operazione una volta che l'app è stata chiusa).

**Chiudi forzatamente** (proposto quando si apre una seconda copia mentre una è già aperta): se la copia aperta è in esecuzione come amministratore e Windows rifiuta di chiuderla, una pop-up lo comunica e chiede conferma. Solo dopo aver premuto **Sì** l'app avvia Windows PowerShell una sola volta, senza finestra, per chiedere a Windows i diritti di amministratore (Windows mostra la sua richiesta) e chiudere quella copia; non viene eseguito altro. **No** lascia tutto invariato.

La domanda **Vuoi uscire…?** (visualizzata quando **Chiedi prima di uscire** è attivo) ha una casella **Non chiedere più**: selezionandola e premendo **Esci** disattiva **Chiedi prima di uscire**, e le Impostazioni lo riattivano. Nessun'altra pop-up ha una casella del genere; la Zona Pericolosa e qualsiasi operazione che sposti o elimini file chiedono conferma ogni volta.

## Verificalo tu stesso

- **Il codice:** tutto ciò su cui gira l'app è in questo repository (`desktop/` e `web/` per Windows e Linux, `android/` per Android).
- **Creato da GitHub:** ogni release è realizzata da GitHub Actions a partire da questo codice ([`.github/workflows/build.yml`](.github/workflows/build.yml)), sulle macchine di GitHub; nulla viene caricato manualmente. Ogni release indica il commit e collega alla build esatta.
- **Attestazioni firmate:** GitHub firma un record di quale build ha creato ogni file. Con il [GitHub CLI](https://cli.github.com):

  ```
  gh attestation verify aGoldenSpecs.exe -R SirGoldenTaco/agoldenspecs-public
  gh attestation verify aGoldenSpecs.apk -R SirGoldenTaco/agoldenspecs-public
  gh attestation verify aGoldenSpecs.AppImage -R SirGoldenTaco/agoldenspecs-public
  ```

- **SHA-256 e VirusTotal:** ogni release elenca l'SHA-256 di ogni file e collega la scansione VirusTotal (circa 70 motori antivirus).
- **Nessun server di log:** l'app non ha indirizzi a cui inviare log o report.
- **La chiave di firma Android** appartiene solo alle edizioni pubbliche di aGolden; il suo certificato non riporta il nome di alcuna persona (`CN=aGolden public edition`).
- **Compilalo tu stesso:** esegui il fork del repository ed esegui il workflow *Build apps*, oppure sul tuo PC:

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

> ⚠️ **Reset the app** e **Uninstall** non possono essere annullati: cancellano le impostazioni, le tue chiavi, le configurazioni salvate e le scansioni conservate. **I file salvati rimangono** a meno che tu non spunti la casella qui sotto, e lo stesso vale per le copie del Backup (`Backups`, e i posti che hai scelto): cancellale tu stesso se vuoi eliminarle.

**Dall'app:** Impostazioni → **Zona pericolosa** (rosso scuro, ripiegata finché non la apri). Premi un pulsante 3 volte, poi l'app
ti chiede ancora una volta e mostra esattamente cosa va e cosa rimane; nulla accade finché non dici Sì.

- **Reset the app** svuota la sua cartella `Settings` e la riapre.
- **Uninstall** rimuove le sue cartelle `Settings` e `bin`, le sue scorciatoie e l'avvio con Windows (Linux: all'accesso), poi ti
  indica dove si trova il .exe (viene cancellato solo se si trova all'interno della cartella dell'app; altrimenti cancellalo tu stesso).
  **I report salvati rimangono**, a meno che tu non spunti **Elimina anche i miei file salvati (N file, X MB)** (deselezionata all'inizio). Una cartella che
  hai scelto tu rimane sempre. La cartella dell'app va solo se non è rimasto nulla al suo interno.

**Manualmente:**

**Windows:** Chiudilo (anche dalla barra delle applicazioni) ed elimina `aGoldenSpecs.exe` ovunque tu l'abbia messo, poi `C:\Users\<you>\aGolden\aGoldenSpecs`
(la sua cartella `Files` contiene ciò che hai salvato: conservala se la vuoi). Se hai attivato *Avvia con Windows*, disattivala prima.

**Linux:** Chiudilo (anche dalla barra delle applicazioni) ed elimina `aGoldenSpecs.AppImage`, poi `~/aGolden/aGoldenSpecs`. Se hai attivato *Avvia all'accesso*,
disattivala prima (o elimina il suo file in `~/.config/autostart`). Una chiave conservata nel tuo portachiavi di sistema rimane lì finché non la rimuovi
con l'app portachiavi del tuo desktop.

**Android:** Impostazioni → Zona pericolosa → **Uninstall** (con la stessa casella: se spuntata, i tuoi file salvati in
`Documents/aGoldenApps/aGoldenSpecs` vengono eliminati immediatamente, anche se poi annulli la disinstallazione di Android), oppure disinstallalo
come qualsiasi app (tieni premuta l'icona → Disinstalla): le sue impostazioni e le chiavi vengono eliminate insieme ad esso; i file salvati in
`Documents/aGoldenApps/aGoldenSpecs` rimangono.

## Notes

- Windows 10 / 11 (64-bit), Linux (64-bit), Android 10 o successivo, Android TV / Google TV.
- Alcuni dettagli dipendono da ciò che riporta l'hardware (laptop, macchine virtuali e TV riportano meno informazioni).
- Un progetto hobby, fornito così com'è, senza garanzia.
- Trovato un bug? [Apri un problema](../../issues/new/choose) (evita di includere dettagli personali). Un problema di sicurezza? Consulta [SECURITY.md](.github/SECURITY.md).

## Cosa è cambiato

Consulta [CHANGELOG.md](CHANGELOG.md). Ogni release elenca anche i file modificati rispetto a quello precedente, con un link al confronto riga per riga.

## Licence

[MIT](LICENSE).

## About

Un report delle specifiche del dispositivo su cui viene eseguito (PC Windows e Linux, telefoni, tablet e TV Android), salvato come immagine e file di testo. Nessun account, nessun tracciamento.
