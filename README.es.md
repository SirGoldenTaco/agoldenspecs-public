<!-- source-sha256: 23c2b5531302c3e9dd777c647f5c9e52c701721ee2558e6fc43ca2b1fed642ce -->
> Esta página se tradujo automáticamente y puede contener errores. La página en inglés es la referencia: [README.md](README.md).

<p align="center"><img src="docs/screenshots/banner.png" alt="aGoldenSpecs" width="100%"></p>

# aGoldenSpecs

Un informe de especificaciones del dispositivo en el que se ejecuta: PC con Windows y Linux, teléfonos y tabletas Android, y Android TV / Google TV.

Libre y de código abierto. Las descargas se generan a partir del código de este repositorio por GitHub, y puedes verificarlo tú mismo (ver [Verificarlo tú mismo](#checking-it-yourself)).

## Idiomas

[English](README.md) · [Français](README.fr.md) · [Español](README.es.md) · [Deutsch](README.de.md) · [Português (Brasil)](README.pt-BR.md) · [Italiano](README.it.md) · [Nederlands](README.nl.md) · [Polski](README.pl.md) · [Русский](README.ru.md) · [Українська](README.uk.md) · [Türkçe](README.tr.md) · [日本語](README.ja.md) · [한국어](README.ko.md) · [简体中文](README.zh-CN.md) · [繁體中文](README.zh-TW.md)

15 idiomas: English, Français, Español, Deutsch, Português (Brasil), Italiano, Nederlands, Polski, Русский,
Українська, Türkçe, 日本語, 한국어, 简体中文 and 繁體中文. El francés está escrito a mano; los demás fueron traducidos con modelos
de IA (uno local, y Claude para las líneas nuevas desde la 2.0) y luego revisados: algunas líneas pueden leerse un poco rígidas.
Se aceptan correcciones (abrir un issue).

La app se abre en el idioma de tu dispositivo si lo tiene, en inglés en caso contrario. **Ajustes → Language** lo cambia en cualquier
momento: un menú que puedes plegar, con una caja de búsqueda, cada idioma escrito con su propio nombre. Todo el texto está en la propia app
(`web/lang/`): nada se traduce en línea y nada se descarga. El informe en pantalla, tanto las imágenes como el informe .txt, siguen el idioma (títulos, etiquetas y valores; los nombres de los modelos se mantienen tal cual). En Android, algunos valores compuestos por varias partes aún pueden mostrarse en inglés.

## Agradecimientos especiales

- **Leyley** ([@ThatGirlLeyley](https://github.com/ThatGirlLeyley)): cerebro humano, pruebas e ideas
- **ryuuko-kryoto** ([@ryuuko-kryoto](https://github.com/ryuuko-kryoto)): cerebro humano, pruebas e ideas
- **licorecoil** ([@licorecoil](https://github.com/licorecoil)): cerebro humano, pruebas e ideas
- **paranoid.K** ([@ParanoidKryoTo](https://github.com/ParanoidKryoTo)): cerebro humano, pruebas e ideas

## Vista previa

<table>
<tr><td align="center" valign="top"><a href="docs/screenshots/specs-specs-dark.png"><img src="docs/screenshots/specs-specs-dark.png" width="420" alt="La pantalla de Especificaciones"></a><br><b>La pantalla de Especificaciones</b></td><td align="center" valign="top"><a href="docs/screenshots/specs-build-dark.png"><img src="docs/screenshots/specs-build-dark.png" width="420" alt="Editor de Compilación"></a><br><b>Editor de Compilación</b></td></tr>
<tr><td align="center" valign="top"><a href="docs/screenshots/specs-specs-light.png"><img src="docs/screenshots/specs-specs-light.png" width="420" alt="Altamente detallado (ligero)"></a><br><b>Altamente detallado (ligero)</b></td><td align="center" valign="top"><a href="docs/screenshots/specs-settings-dark.png"><img src="docs/screenshots/specs-settings-dark.png" width="420" alt="Ajustes"></a><br><b>Ajustes</b></td></tr>
<tr><td align="center" valign="top"><a href="docs/screenshots/specs-speed-dark.png"><img src="docs/screenshots/specs-speed-dark.png" width="420" alt="Prueba de velocidad"></a><br><b>Prueba de velocidad</b></td><td align="center" valign="top"><a href="docs/screenshots/specs-phone-amoled.png"><img src="docs/screenshots/specs-phone-amoled.png" width="220" alt="Apariencia de teléfono (AMOLED)"></a><br><b>Apariencia de teléfono (AMOLED)</b></td></tr>
</table>

<sub>Las capturas de pantalla muestran las propias pantallas de la aplicación con un PC ficticio y un teléfono ficticio (nombres de componentes reales, dispositivo de nadie): nada en ellas fue leído de un ordenador real. La imagen del teléfono es la misma página en tamaño de teléfono.</sub>

## Primer inicio

La primera vez que lo abras (y una vez después de una actualización), una breve **Configuración inicial** recorre cada ajuste. Nada cambia a menos que lo cambies; **Mantener todo e iniciar** deja todo tal como está, y Ajustes → Configuración inicial → **Ejecutar la configuración inicial de nuevo** lo muestra de nuevo. En un ordenador, los pasos son iconos en un recorrido a lo largo de la parte superior (haz clic en cualquiera para saltar a él), cada paso muestra lo que has cambiado con **Deshacer**, y Atrás y Siguiente permanecen visibles. En una tableta es una única pantalla de revisión rápida, en un teléfono un grupo por pantalla. **Preguntar antes de salir** (Ajustes, desactivado) hace que la X y Salir pregunten primero.

## Qué hace

- **La pantalla de Especificaciones:** tu dispositivo como un banner con sus componentes principales y una puntuación general; en una ventana de computadora ancha también **Ahora mismo** (qué tan ocupados están el procesador, la tarjeta gráfica y la memoria, y qué tan lleno está el disco del sistema, leído de este PC cada 3 segundos mientras la pantalla está abierta) y una tarjeta por cada componente principal con su puntuación.
- **Cuatro niveles:** Mínimo, General, Detallado y Altamente detallado.
- **Una tarjeta por componente:** sistema, procesador, gráfica, memoria, placa base, discos, pantallas, red, audio, batería, cámaras, sistema operativo…
- **Cuatro pestañas más (Windows y Linux):**
  - **Editor de compilación:** tus componentes a la izquierda; elige uno y selecciona otro de la lista completa (buscar, ordenar, **Solo lo que encaja**) para ver qué puntuación tendría el PC editado para juegos, trabajo y uso diario, las comprobaciones de **Antes de comprar** (zócalo y placa, tipo de memoria, fuente de alimentación, longitud de la tarjeta frente a tu caja, un procesador que limitaría la tarjeta) y una estimación de fps para 12 juegos. Windows no puede leer la fuente de alimentación, la caja o el disipador, así que los escribes una vez. **Guardar como compilación**, **Obtener su código de compartir**, **Comparar con mi PC**, **Restablecer a mi PC**. Para procesadores, gráficas y memoria se puede elegir **Piezas de sobremesa**, **Piezas de portátil** o **Sobremesa y portátil**: los chips de portátil (Laptop GPU, Max-Q y modelos M) y la memoria de portátil (SODIMM) también están en la lista, marcados como solo portátil.
  - **Comparar:** tus compilaciones guardadas (renombrar, eliminar) y códigos de compartir. Un código (como `AGS1-0400-800N-…`) contiene solo los componentes: sin nombres y sin números de serie. Ambas puntuaciones lado a lado, componente por componente y por uso.
  - **Clasificación:** dónde se sitúa tu PC entre 5.000 PCs típicos, con búsqueda y filtros, tu componente más débil y dónde te situaría un cambio. Los PCs típicos se componen según qué tan común es cada componente (participaciones del Steam Hardware Survey, guardadas dentro de la app): no son PCs de personas reales.
  - **Comprobaciones:** advertencias (discos llenándose, salud del disco, memoria por debajo de su velocidad nominal o un solo módulo, BIOS antigua, discos duros, desgaste de la batería), **Lo que aún puede soportar** (ranuras de memoria, discos, pantallas, USB, energía), **Cambios desde** un escaneo anterior (se guarda un escaneo al día, los 30 más recientes) y **¿Puede ejecutar este juego?** (ver *Lo que envía por internet*).
  - Las puntuaciones provienen de una lista de componentes dentro de la app (`web/parts.js`); **Obtener de nuevo** obtiene la copia más reciente de ese archivo de este repositorio.
- **Prueba de velocidad (su propia pestaña, también en teléfonos y tabletas):** el ping, la descarga y la subida de esta conexión, para qué sirve (videollamadas, películas en 4K, juegos en línea, cuánto tarda un juego de 100 GB), tus pruebas anteriores como lista o gráfico, y una imagen o un texto para compartir. Solo empieza cuando pulsas **Iniciar prueba** y necesita Internet activado (desactivado al principio); mientras está desactivado, el botón abre ese ajuste.
- **Guardar como JPEG + TXT:** `C:\Users\<you>\aGolden\aGoldenSpecs\Files` (Windows) o `~/aGolden/aGoldenSpecs/Files` (Linux), o la carpeta que elijas (ver *Dónde guarda las cosas*); `Documents/aGoldenApps/aGoldenSpecs` en Android: una imagen de todo el hardware y la misma lista como texto.
- **Imagen de resumen rápido:** una imagen para compartir. En una ventana ancha se sitúa junto al informe, exactamente como se guardará, con **Guardar imagen** y **Copiar imagen** (la copia al portapapeles, solo cuando la presionas). Sobre ella, los cuatro niveles son cuatro imágenes pequeñas: presiona una para elegir el nivel. En una ventana estrecha, el botón **Imagen de resumen rápido** la guarda. Sigue el nivel que elijas y contiene lo que el informe contiene en ese nivel: Mínimo muestra los seis componentes principales con cada elemento solo por nombre; los otros niveles muestran cada componente y cada elemento (cada disco, cada pantalla) con sus propios datos. Nada se corta ni se resume, por lo que la imagen crece con el nivel. El nivel se escribe en la parte inferior de la imagen.
- **Seguro para compartir:** el nombre propio del dispositivo (por ejemplo, "PC de Alex") nunca se muestra ni se guarda: en su lugar se muestran el fabricante y el modelo. Los nombres de los dispositivos Bluetooth quedan fuera de la página, los archivos guardados, sus nombres de archivo y la imagen de resumen hasta que pulsas **Mostrar información personal** en la pantalla **Especificaciones** o activas **Ajustes → Privacidad → Mostrar información personal (nombres de dispositivos Bluetooth)**, apagado al principio.
- **Añadir enlace "Hecho con" (opcional, desactivado):** una casilla de verificación en la pantalla de Especificaciones. Si está marcada, la imagen y el texto guardados terminan con un enlace a este repositorio; si no está marcada, nombran a la app y su versión pero no llevan enlace.
- **Buscar ↗:** junto a cada componente: una búsqueda para él (en el propio sitio web del fabricante cuando el fabricante es conocido), en tu navegador.
- **✨ Explícalo (opcional, la IA empieza en Desactivado):** en qué es bueno y débil el dispositivo, y qué actualizar primero, desde la IA que elijas.
- **Internet empieza desactivado.** Ajustes → IA/Internet → **Internet** está desactivado la primera vez que abres la app: **Obtener de nuevo** no está a la vista y **¿Puede ejecutar este juego?** dice *Internet está desactivado en esta app* hasta que lo actives. Desactivarlo de nuevo primero lista todo lo que se detiene. No se detiene por ello: *Buscar actualizaciones* (sus propios interruptores bajo Actualizaciones).
- **La IA empieza en Desactivado.** Ajustes → IA/Internet → **Quién responde ✨** empieza en **Desactivado**: el botón ✨ no está a la vista y nada se envía nunca a una IA. Las opciones: **Claude** (tu propia clave de API de Claude), **OpenRouter** (tu propia clave de OpenRouter; modelos gratuitos o de pago), **Otro servicio** (cualquier dirección y clave compatibles con OpenAI que escribas) y **En este PC (Ollama)** (un modelo en esta computadora: nada sale de ella). Con Internet desactivado, solo Ollama puede responder.
- **Copia de seguridad (opcional, desactivado, Windows, Linux y Android):** el icono de guardar junto a Ajustes. Una copia de los ajustes de la app (tus claves solo en una copia bloqueada con contraseña) va a los lugares que elijas: **una carpeta** (las carpetas de OneDrive, Google Drive o Dropbox también funcionan), **una memoria USB** (se copia cuando está conectada) o **WebDAV / Nextcloud** (una dirección que escribes; solo mientras Internet está activado). **Cada cambio**, **Una vez al día** o **Solo cuando presiono**; se guardan las últimas 10 copias en cada lugar, y cada copia también se guarda en `C:\Users\<you>\aGolden\aGoldenSpecs\Backups`. **Bloquear con contraseña**: la copia está cifrada (AES-256-GCM, con una clave creada a partir de tu contraseña mediante scrypt); la contraseña no se puede recuperar. **Comparar** muestra qué cambiaría una copia y **Restaurar** la restaura (se hace primero una copia de cómo están las cosas ahora). Cada copia nombra al dispositivo con una etiqueta inventada (como *PC 4F2A*), nunca el nombre de tu PC.
- **Ajustes → Registros (Windows y Linux):** la app mantiene una lista breve de sus propios errores solo en esta computadora (`Settings\logs\errors.txt`, máximo 512 KB, se guarda un archivo anterior; Restablecer lo vacía). Nada se envía. **Exportar mis registros** guarda una copia con los detalles personales eliminados primero (tu nombre de usuario, el nombre de esta computadora, tu carpeta de inicio, direcciones de correo electrónico e internet, claves) y la muestra antes de que la guardes.
- **Ajustes en una ventana ancha:** cada grupo es una tarjeta, en 2 o 3 columnas, con una búsqueda en la parte superior (también encuentra coincidencias cercanas), y Actualizaciones y la Zona de peligro a lo largo de la parte inferior. **Dónde está la app** muestra el .exe (AppImage) con **Mostrar** y **Mover…**.
- **Pantallas táctiles:** desliza a la izquierda o a la derecha para cambiar de pestaña. Una vista previa de imagen se abre más grande cuando la presionas.
- **Sin números de serie, sin direcciones MAC, sin direcciones IP, sin nombres de Wi-Fi:** nunca se recopilan. Un adaptador de red cuya velocidad Windows no informa muestra **Desconocido** en lugar de un número inventado.
- **Guardar un informe por sí mismo (opcional, desactivado):** guarda un nuevo informe cuando algo cambió. Desactivado: los informes se guardan solo cuando presionas Guardar.
- **Actualizaciones:** *Buscar actualizaciones* (en la parte superior y en Ajustes → Actualizaciones; Android: desliza hacia abajo) abre una pantalla con cada paso; se instala solo cuando presionas Actualizar. *Buscar actualizaciones al abrir la app* es opcional. *Instalar de inmediato cuando presiono Buscar actualizaciones* (Ajustes → Actualizaciones, desactivado) instala una versión que una comprobación que iniciaste encuentre.
- **Tu apariencia:** temas Claro, Oscuro y AMOLED, tamaño de texto, movimiento, opciones de bandeja y *Iniciar con Windows* (Linux: *Iniciar cuando inicio sesión*), todo desactivado. En Linux, el icono de bandeja necesita soporte de AppIndicator (en GNOME, una extensión).

**Todo empieza apagado.** Cada interruptor en Ajustes está apagado la primera vez que lo abres (también Internet, y la IA en Off), y la aplicación no se conecta a internet hasta que actives Internet y presiones algo (o presiones *Check for updates*). El tema sigue la configuración de claro / oscuro de tu dispositivo hasta que elijas uno.

## Descargar y ejecutar

### Windows 10 / 11 (64-bit)
1. Descarga **`aGoldenSpecs.exe`** desde la [última versión](https://github.com/SirGoldenTaco/agoldenspecs-public/releases/latest).
2. Ejecútalo. No hay nada que instalar.
3. El archivo no está firmado digitalmente (eso cuesta dinero cada año), por lo que Windows puede mostrar *"Windows ha protegido tu PC"*: haz clic en **Más información → Ejecutar de todos modos**. Para asegurarte de que el archivo se ha creado realmente a partir de este código, consulta [Verificarlo tú mismo](#checking-it-yourself).

### Linux (64-bit)
1. Descarga **`aGoldenSpecs.AppImage`** desde la [última versión](https://github.com/SirGoldenTaco/agoldenspecs-public/releases/latest).
2. Hazlo ejecutable: clic derecho → Propiedades → *Permitir ejecutar el archivo como programa*, o `chmod +x aGoldenSpecs.AppImage`.
3. Ábrelo. No hay nada que instalar, no se necesitan permisos de administrador. Si no se abre, inícialo desde una terminal para ver por qué; algunos sistemas necesitan FUSE 2 para AppImages (Ubuntu 24.04 o más reciente: `sudo apt install libfuse2t64`).

### Android 10 o más reciente (teléfonos, tabletas, TV)
1. Descarga **`aGoldenSpecs.apk`** desde la [última versión](https://github.com/SirGoldenTaco/agoldenspecs-public/releases/latest) en tu teléfono.
2. Ábrelo y permite que tu navegador instale aplicaciones cuando Android lo solicite.
3. Instala. Las actualizaciones provienen únicamente de este repositorio.

O instálalo desde [aGoldenHub](https://github.com/SirGoldenTaco/agoldenhub-public), que instala y actualiza cada aplicación de aGolden.

El .exe y el AppImage se ejecutan desde cualquier carpeta donde los coloques, y puedes moverlos en cualquier momento: lo que la aplicación conserva está en
su propia carpeta (ver [Dónde guarda las cosas](#where-it-keeps-things)), nunca junto a ella.

## Dónde guarda las cosas

- **Windows:** todo lo que la app guarda está en una carpeta de tu propia cuenta de Windows, `C:\Users\<you>\aGolden\aGoldenSpecs`:
  `Settings` (sus ajustes, la posición de la ventana, tus claves si añades alguna, tus builds guardados y las partes que escribiste, un escaneo al día para Checks (los 30 más recientes, solo partes), los juegos que verificaste, tus pruebas de velocidad (las 100 más recientes), y la lista de partes si pulsas *Fetch again*, y `logs` con sus propios errores), `Files` (los informes que guardas, a menos que elijas otra carpeta), `Backups` (solo si usas Backup) y, si la app necesita un programa auxiliar, `bin` (verificado contra su
  SHA-256 antes de cada inicio; nada se ejecuta desde una carpeta temporal). Solo tu cuenta puede abrirla, por lo que cada cuenta
  en un PC compartido tiene la suya.
- **Linux:** lo mismo, en `~/aGolden/aGoldenSpecs`.
- **Android:** los ajustes y las claves se mantienen dentro de la app; los archivos que guardas van a `Documents/aGoldenApps/aGoldenSpecs` (las carpetas antiguas se mueven allí una vez; un archivo que Android no le permita mover se queda donde está).
- **El .exe (o AppImage) puede estar en cualquier carpeta** y puedes moverlo cuando quieras: nada depende de dónde esté. Nunca
  se mueve por sí solo.
- **Si vienes de una versión anterior:** sus ajustes se mueven aquí una vez desde `%APPDATA%\aGoldenSpecs` (Linux `~/.config/aGoldenSpecs`);
  la carpeta antigua se elimina solo después de que se verifique la copia. Una carpeta de archivos que una versión anterior usaba y que aún contiene
  archivos sigue usándose (nada se mueve por sí solo).
- **Las claves y contraseñas (tus claves de IA, y las contraseñas de WebDAV y Backup) se mantienen cifradas:** en Windows con la protección propia de Windows para tu cuenta (DPAPI), en Linux en el
  keyring del sistema (sin keyring: solo mientras la app está en ejecución, por lo que la vuelves a introducir la próxima vez), en Android en el Android Keystore.
  Una que una versión anterior guardaba en texto plano se cifra la primera vez que se lee.

**Ajustes → Where files are saved → Change…** elige otra carpeta; **Use the default** vuelve atrás. Cuando lo cambies, la app pregunta si se mueve lo que ya está guardado: nada se mueve de una carpeta que elegiste (solo de su propia carpeta Files); lo demás que haya en esa carpeta se queda, y si no hay nada propio, no se pregunta nada. Ajustes → **This app's folder** → **Open** muestra dónde está la propia app.

## Qué toca en tu PC

### Windows
| | |
|---|---|
| **Reads** | Información del hardware y de Windows, a través de la biblioteca de código abierto `systeminformation` (que consulta directamente a Windows, por ejemplo mediante WMI). No se modifica nada. Mientras la pantalla Especificaciones muestra **Right now**, la carga del procesador, la memoria y la unidad del sistema se actualizan cada 3 segundos. |
| **Runs** | Solo para el indicador de gráficos de **Right now**, y solo si hay una tarjeta NVIDIA: `nvidia-smi` (la herramienta propia de NVIDIA, instalada con su controlador) cada 3 segundos mientras esa pantalla está abierta, para leer qué tan ocupada está la tarjeta. Sin ventana, no se modifica nada; sin ella, el indicador indica que no se conoce. |
| **Notes from aGoldenHub** | Mientras la aplicación se ejecuta, busca aproximadamente dos veces por segundo dos pequeños archivos de notas en su propia carpeta `Ajustes`: `quit.txt`, dejado por [aGoldenHub](https://github.com/SirGoldenTaco/agoldenhub-public) antes de actualizar, desinstalar o cerrar la aplicación, o por una segunda copia de esta aplicación cuando eliges su **Force close** (la copia abierta luego se cierra de la forma normal), y `raise.txt`, dejado por aGoldenHub cuando haces clic en la aplicación allí mientras ya está abierta (pasa al frente). La aplicación elimina la nota y no lee nada de ella; también elimina una nota residual al iniciar. Nada se envía a internet. |
| **Writes** | `C:\Users\<you>\aGolden\aGoldenSpecs\Files` (los informes que guardas) y `C:\Users\<you>\aGolden\aGoldenSpecs\Settings` (ajustes, posición de la ventana, tus claves si agregas algunas, cifradas, compilaciones guardadas, partes escritas, un escaneo al día para Checks, juegos verificados, pruebas de velocidad). Solo con Backup activado: sus copias en `C:\Users\<you>\aGolden\aGoldenSpecs\Backups` y en la carpeta o unidad USB que elijas. |
| **Entrada del menú Inicio** | Windows recibe una para la aplicación la primera vez que muestra un aviso. En cada inicio la aplicación comprueba que esa entrada (y una copia anclada a la barra de tareas) abra el `.exe` que usted conserva, para que su icono y la entrada sigan funcionando después de una actualización. No se toca nada más del menú Inicio. |
| **Changes to Windows** | Solo si activas *Start with Windows*: una entrada en la lista de inicio de tu usuario (Administrador de tareas → Aplicaciones de inicio), eliminada cuando la desactivas. |
| **Administrator rights** | Nunca se solicitan. |

### Linux
| | |
|---|---|
| **Reads** | Información del hardware y del sistema, a través de la biblioteca de código abierto `systeminformation` (que lee los propios archivos y herramientas de Linux, como `/proc`, `/sys` y `lsblk`). No se modifica nada. Algunos detalles (módulos de memoria, placa base y BIOS) solo son legibles por el administrador del sistema, por lo que pueden faltar; la aplicación nunca solicita derechos de administrador. **Right now** lee la carga cada 3 segundos mientras está visible y ejecuta `nvidia-smi` para el indicador de gráficos si una tarjeta NVIDIA lo tiene (como en Windows). |
| **Writes** | `~/aGolden/aGoldenSpecs/Settings` (ajustes, posición de la ventana, tus claves si añades alguna, cifradas, compilaciones guardadas, partes escritas, un escaneo al día para Checks, juegos verificados, pruebas de velocidad) y `~/aGolden/aGoldenSpecs/Files` (los informes que guardas). Solo con Backup activado: sus copias en `~/aGolden/aGoldenSpecs/Backups` y en la carpeta o unidad USB que elijas. Mientras se instala una actualización que hayas elegido: el nuevo `.AppImage` se descarga junto al que estás ejecutando y se renombra sobre él. |
| **Changes to your system** | Solo si activas *Start when I sign in*: un archivo en `~/.config/autostart`, eliminado cuando lo desactivas. |
| **Administrator rights** | Nunca se solicitan. |

### Android
| | |
|---|---|
| **Lecturas** | Información de hardware y del sistema de Android. |
| **Escrituras** | `Documents/aGoldenApps/aGoldenSpecs` (los informes que guardas) y su propio almacenamiento privado. Solo con la copia de seguridad activada: copias de su configuración en la carpeta que elijas. |
| **Permisos** | Internet; estado de Wi-Fi (los detalles del adaptador Wi-Fi); instalación de sus propias actualizaciones (Android lo solicita). |
| **Root (opcional)** | Solo si lo permites: añade detalles que Android solo muestra a root (como los tamaños de las particiones de almacenamiento), leídos con `cat` / `blockdev`. No se modifica nada. |

## Lo que envía por internet

**Por sí solo:** nada. **Internet** (Ajustes → AI/Internet) empieza desactivado: hasta que lo actives, *Fetch again*, *Can it run this game?*, *Prueba de velocidad*, las copias de seguridad de WebDAV y las opciones de IA en línea no se conectan a internet. Las actualizaciones tienen sus propios interruptores: solo busca actualizaciones cuando pulsas *Buscar actualizaciones* (en Windows y Linux; o al deslizar hacia abajo en Android), o cada vez que se abre si activas *Buscar actualizaciones al abrir la app*. Nunca se instala por sí sola: pulsas Actualizar, a menos que actives *Instalar de inmediato al pulsar Buscar actualizaciones* (entonces una comprobación que inicies instala lo que encuentra).

- **En Windows,** el corrector ortográfico integrado está desactivado, por lo que no se descarga ningún diccionario de ortografía al abrir la app.

Todo lo demás ocurre solo cuando usas la función:

- **Comprobaciones de actualización:** Windows y Linux preguntan a `github.com`: a la dirección de la "última versión" de este repositorio (que es la versión más reciente) y al enlace de descarga directa del archivo cuando pulsas Actualizar. Android pregunta a `api.github.com` por la última versión de este repositorio. En Windows y Linux, GitHub no cuenta ninguna de las dos contra su límite horario; si alguna vez dice "demasiadas", la app te indica la hora para reintentar.
- **✨ Explícalo (opcional, IA empieza en Off):** el informe como texto (sin números de serie ni direcciones MAC) a la IA que elegiste: `api.anthropic.com` (Claude, tu clave), `openrouter.ai` (OpenRouter, tu clave), la dirección que escribiste (Otro servicio, tu clave) o `127.0.0.1:11434` (Ollama en este equipo: nada sale de él).
- **Fetch again (Editor de Compilación, Compare, Ranking; Internet activado):** descarga la lista de piezas más reciente, `web/parts.js` de este repositorio, desde `raw.githubusercontent.com`. No se envía nada sobre tu PC.
- **Can it run this game? (Comprobaciones; Internet activado):** cuando pulsas **Check**, el nombre que escribiste va a la búsqueda de la tienda de Steam (`store.steampowered.com`), y luego se leen los requisitos de ese juego desde los detalles de la tienda para él. No se envía nada sobre tu PC: la comparación se realiza en la app.
- **Prueba de velocidad (Internet activado):** cuando pulsas **Iniciar prueba**, la app descarga y sube datos de prueba sin significado con los servidores de prueba de velocidad de Cloudflare (`speed.cloudflare.com`): hasta 40 MB (Pequeña), 260 MB (Normal) o 650 MB (Larga). Cloudflare ve tu dirección de internet, como cualquier sitio que abres; la app no añade nada sobre tu dispositivo. Nunca lee, guarda ni comparte tu dirección, tu proveedor ni dónde estás. **Detener** la termina al momento.
- **Copia de seguridad a WebDAV / Nextcloud (opcional, desactivado):** cada copia va a la dirección que escribiste, con tu nombre de usuario y contraseña, solo mientras Internet esté activado.
- **Buscar ↗:** abre `duckduckgo.com` o el sitio web del fabricante de la pieza en tu navegador, solo cuando haces clic en ella.

- **La tarjeta y la barra de aGoldenHub** (Ajustes → aGoldenHub): la tarjeta muestra una de las otras aplicaciones públicas de aGolden, con un enlace a
  [aGoldenHub](https://github.com/SirGoldenTaco/agoldenhub-public); **Mostrar la barra de aGoldenHub en la parte inferior de la aplicación** (desactivada al principio) añade una barra que permite navegar entre ellas. Ambas son
  enlaces simples: no se carga ni se envía nada hasta que haces clic en uno.

Esa es la lista completa de direcciones en el código. No hay cuenta, no hay anuncios, no hay analítica y no hay servidor de registros. Una clave de IA, si añades una, permanece en tu dispositivo y solo se envía al servicio al que pertenece (con Claude, cada respuesta cuesta unos pocos centavos en tu propia cuenta de Claude Console).

## Pop-ups y ventanas de comandos

Cada pregunta y mensaje es un emergente propio de la app, con su propio aspecto. Una ventana de comandos solo aparece en dos casos, y un
emergente dentro de la app lo indica primero, explicando qué hace: mientras se instala una actualización (**Actualizar a v…**, **Forzar actualización** o
**Instalar de inmediato al pulsar Buscar actualizaciones**: el propio símbolo del sistema de Windows espera a que la app se cierre, coloca la
nueva versión en lugar del antiguo .exe, vuelve a abrir la app y se cierra por sí mismo), y para **Restablecer la app** / **Desinstalar**
en la Zona de peligro (termina el trabajo una vez que la app se ha cerrado).

**Forzar cierre** (se ofrece al abrir una segunda copia cuando ya hay una abierta): si la copia abierta se ejecuta como administrador y Windows se niega a cerrarla, una ventana emergente lo indica y pregunta primero. Solo tras **Sí**, la aplicación inicia Windows PowerShell una vez, sin ventana, para solicitar a Windows permisos de administrador (Windows muestra su propia pregunta) y cerrar esa copia; no se ejecuta nada más. **No** deja todo tal como está.

La pregunta **¿Salir …?** (que se muestra cuando **Preguntar antes de salir** está activado) tiene una casilla de **No volver a preguntar**: si se marca y se pulsa **Salir**, **Preguntar antes de salir** se desactiva, y Ajustes lo vuelve a activar. Ninguna otra ventana emergente tiene una casilla así; la Zona de peligro y cualquier acción que mueva o elimine archivos pregunta cada vez.

## Compruébalo tú mismo

- **El código:** todo lo que ejecuta la aplicación está en este repositorio (`desktop/` y `web/` para Windows y Linux, `android/` para Android).
- **Construido por GitHub:** cada lanzamiento se realiza mediante GitHub Actions a partir de este código ([`.github/workflows/build.yml`](.github/workflows/build.yml)), en las propias máquinas de GitHub; nada se sube manualmente. Cada lanzamiento nombra el commit y enlaza a la compilación exacta.
- **Atestaciones firmadas:** GitHub firma un registro de qué compilación generó cada archivo. Con la [GitHub CLI](https://cli.github.com):

  ```
  gh attestation verify aGoldenSpecs.exe -R SirGoldenTaco/agoldenspecs-public
  gh attestation verify aGoldenSpecs.apk -R SirGoldenTaco/agoldenspecs-public
  gh attestation verify aGoldenSpecs.AppImage -R SirGoldenTaco/agoldenspecs-public
  ```

- **SHA-256 y VirusTotal:** cada publicación lista el SHA-256 de cada archivo y enlaza su análisis de VirusTotal (aproximadamente 70 motores antivirus).
- **Sin servidor de registros:** la aplicación no tiene ninguna dirección a la que enviar registros o informes.
- **La clave de firma de Android** pertenece únicamente a las ediciones públicas de aGolden; su certificado no nombra a ninguna persona (`CN=aGolden public edition`).
- **Compilación:** haz un fork del repositorio y ejecuta el flujo de trabajo *Build apps*, o en tu PC:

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

## Eliminarlo

> ⚠️ **Reset the app** y **Uninstall** no se pueden deshacer: eliminan sus ajustes, tus claves, las compilaciones guardadas, las pruebas de velocidad, los escaneos conservados y su registro de errores. **Los archivos que guardaste permanecen** a menos que marques la casilla de abajo, y también las copias de Backup (`Backups`, y los lugares que elegiste): elimínalas tú mismo si quieres que desaparezcan.

**Desde la app:** Ajustes → **Danger zone** (rojo oscuro, plegado hasta que lo abras). Presiona un botón 3 veces, luego la app
pregunta una vez más y muestra exactamente qué se va y qué se queda; no sucede nada a menos que digas Sí.

- **Reset the app** vacía su carpeta `Settings` y la abre de nuevo.
- **Uninstall** elimina sus `Settings` y `bin`, sus accesos directos y el inicio con Windows (Linux: al iniciar sesión), luego te dice
  dónde está el .exe (se elimina también solo cuando está dentro de la carpeta de la app; de lo contrario, elimínalo tú mismo).
  **Los Informes que guardaste permanecen**, a menos que marques **Also delete my saved files (N files, X MB)** (desmarcado al principio). Una carpeta que
  elegiste tú mismo siempre permanece. La carpeta de la app se elimina solo si no queda nada en ella.

**Manualmente:**

**Windows:** Ciérrala (también desde la bandeja) y elimina `aGoldenSpecs.exe` donde lo hayas puesto, luego `C:\Users\<you>\aGolden\aGoldenSpecs`
(su carpeta `Files` contiene lo que guardaste: consérvala si la quieres). Si activaste *Start with Windows*, desactívalo primero.

**Linux:** Ciérrala (también desde la bandeja) y elimina `aGoldenSpecs.AppImage`, luego `~/aGolden/aGoldenSpecs`. Si activaste *Start when I sign in*,
desactívalo primero (o elimina su archivo en `~/.config/autostart`). Una clave guardada en tu anillo de claves del sistema permanece allí hasta que la elimines
con la app de anillo de claves de tu escritorio.

**Android:** Ajustes → Danger zone → **Uninstall** (con la misma casilla: cuando está marcada, tus archivos guardados en
`Documents/aGoldenApps/aGoldenSpecs` se eliminan de inmediato, incluso si luego cancelas la desinstalación propia de Android), o desinstálala
como cualquier app (mantén presionado su icono → Uninstall): sus ajustes y claves se van con ella; los archivos que guardaste en
`Documents/aGoldenApps/aGoldenSpecs` permanecen.

## Notas

- Windows 10 / 11 (64 bits), Linux (64 bits), Android 10 o posterior, Android TV / Google TV.
- Algunos detalles dependen de lo que informe el hardware (los portátiles, las máquinas virtuales y los televisores informan menos).
- Un proyecto de aficionado, proporcionado tal cual, sin garantía.
- ¿Encontraste un error? [Abre un problema](../../issues/new/choose) (no incluyas detalles personales en él). ¿Un problema de seguridad? Consulta [SECURITY.md](.github/SECURITY.md). En la app: **Ajustes → Proponer una idea o informar de un error** (abre esta página; la app no envía nada).

## Qué ha cambiado

Véase [CHANGELOG.md](CHANGELOG.md). Cada versión también enumera los archivos modificados desde la anterior, con un enlace a la comparación línea por línea.

## Licencia

[MIT](LICENSE).

## Acerca de

Un informe de especificaciones del dispositivo en el que se ejecuta (PCs con Windows y Linux, teléfonos, tabletas y TV con Android), guardado como una imagen y un archivo de texto. Sin cuenta, sin seguimiento.
