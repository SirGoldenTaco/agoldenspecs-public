<!-- source-sha256: 241ed2a3ad5c9da6d14244a5ca019924191cb110039c06ab3346427b584075ef -->
> Esta página se tradujo automáticamente y puede contener errores. La página en inglés es la referencia: [README.md](README.md).

# aGoldenSpecs

Un informe de especificaciones del dispositivo en el que se ejecuta: PCs con Windows y Linux, teléfonos y tabletas Android, y Android TV / Google TV.

Libre y de código abierto. Las descargas se crean a partir del código de este repositorio por GitHub, y puedes comprobarlo tú mismo (ver [Checking it yourself](#checking-it-yourself)).

## Idiomas

[English](README.md) · [Français](README.fr.md) · [Español](README.es.md) · [Deutsch](README.de.md) · [Português (Brasil)](README.pt-BR.md) · [Italiano](README.it.md) · [Nederlands](README.nl.md) · [Polski](README.pl.md) · [Русский](README.ru.md) · [Українська](README.uk.md) · [Türkçe](README.tr.md) · [日本語](README.ja.md) · [한국어](README.ko.md) · [简体中文](README.zh-CN.md) · [繁體中文](README.zh-TW.md)

15 idiomas: English, Français, Español, Deutsch, Português (Brasil), Italiano, Nederlands, Polski, Русский,
Українська, Türkçe, 日本語, 한국어, 简体中文 y 繁體中文. El francés está escrito a mano; los demás se tradujeron con modelos de IA
(uno local, y Claude para las líneas nuevas de la 2.0) y luego se revisaron: algunas líneas pueden leerse un poco rígidas.
Las correcciones son bienvenidas (abre un issue).

La app se abre en el idioma de tu dispositivo si lo tiene, en inglés en caso contrario. **Settings → Language** lo cambia en cualquier momento: un menú que puedes plegar, con una caja de búsqueda, cada idioma escrito en su propio nombre. Todo el texto está dentro de la app misma (`web/lang/`): nada se traduce en línea y nada se descarga. El informe en pantalla, tanto las imágenes como el informe .txt, sigue el idioma (títulos, etiquetas y valores; los nombres de los modelos se mantienen como están). En Android, algunos valores compuestos por varias partes aún pueden mostrarse en inglés.

## Especial agradecimiento

- **Leyley** ([@blankedblaze-a11y](https://github.com/blankedblaze-a11y)): cerebro humano, pruebas e ideas
- **ryuuko-kryoto** ([@ryuuko-kryoto](https://github.com/ryuuko-kryoto)): cerebro humano, pruebas e ideas
- **licorecoil** ([@licorecoil](https://github.com/licorecoil)): cerebro humano, pruebas e ideas
- **paranoid.K** ([@ParanoidKryoTo](https://github.com/ParanoidKryoTo)): cerebro humano, pruebas e ideas

## Vista previa

<table>
<tr><td align="center" valign="top"><a href="docs/screenshots/specs-specs-dark.png"><img src="docs/screenshots/specs-specs-dark.png" width="420" alt="The Specs screen"></a><br><b>La pantalla de Especificaciones</b></td><td align="center" valign="top"><a href="docs/screenshots/specs-build-dark.png"><img src="docs/screenshots/specs-build-dark.png" width="420" alt="Build editor"></a><br><b>Configurador</b></td></tr>
<tr><td align="center" valign="top"><a href="docs/screenshots/specs-specs-light.png"><img src="docs/screenshots/specs-specs-light.png" width="420" alt="Highly detailed (light)"></a><br><b>Altamente detallado (claro)</b></td><td align="center" valign="top"><a href="docs/screenshots/specs-settings-dark.png"><img src="docs/screenshots/specs-settings-dark.png" width="420" alt="Settings"></a><br><b>Ajustes</b></td></tr>
<tr><td align="center" valign="top" colspan="2"><a href="docs/screenshots/specs-phone-amoled.png"><img src="docs/screenshots/specs-phone-amoled.png" width="220" alt="Phone look (AMOLED)"></a><br><b>Aspecto de teléfono (AMOLED)</b></td></tr>
</table>

<sub>Las capturas de pantalla muestran las propias pantallas de la aplicación con un PC inventado y un teléfono inventado (nombres de piezas reales, el dispositivo de nadie): nada de lo que aparece en ellas se leyó de un ordenador real. La imagen del teléfono es la misma página en tamaño de teléfono.</sub>

## Primer inicio

La primera vez que lo abras (y una vez después de una actualización), un breve **Asistente de inicio** recorre cada ajuste. Nada cambia a menos que lo cambies tú; **Conservar todo y empezar** deja todo como está, y Ajustes → Asistente de inicio → **Ejecutar el asistente de inicio de nuevo** lo muestra de nuevo. En un ordenador, los pasos son iconos en un camino a lo largo de la parte superior (haz clic en cualquiera para saltar a él), cada paso muestra lo que cambiaste con **Deshacer**, y Atrás y Siguiente siempre están a la vista. En una tableta es una sola pantalla de revisión rápida; en un teléfono, un grupo por pantalla. **Preguntar antes de salir** (Ajustes, desactivado) hace que la X y Salir pregunten primero.

## Qué hace

- **La pantalla de Especificaciones:** tu dispositivo como un banner con sus partes principales y una puntuación global; en una ventana de ordenador amplia también **Ahora mismo** (lo ocupados que están el procesador, la tarjeta gráfica y la memoria y lo llena que está la unidad del sistema, leído de este PC cada 3 segundos mientras la pantalla está abierta) y una tarjeta por cada parte principal con su puntuación.
- **Cuatro niveles:** Mínimo, General, Detallado y Altamente detallado.
- **Una tarjeta por parte:** sistema, procesador, gráficos, memoria, placa base, unidades, pantallas, red, audio, batería, cámaras, sistema operativo…
- **Cuatro pestañas más (Windows y Linux):**
  - **Configurador:** tus piezas a la izquierda; elige una y cámbiala por otra de la lista completa (búsqueda, orden, **Solo lo que cabe**) para ver qué puntuación tendría el PC modificado para juegos, trabajo y uso diario, las comprobaciones de **Antes de comprar** (socket y placa base, tipo de memoria, fuente de alimentación, la longitud de la tarjeta gráfica frente a tu caja, un procesador que frenaría a la tarjeta) y una estimación de fps para 12 juegos. Windows no puede leer la fuente de alimentación, la caja ni el disipador, así que los escribes una vez. **Guardar como montaje**, **Obtener su código para compartir**, **Comparar con mi PC**, **Volver a mi PC**.
  - **Comparar:** tus montajes guardados (renombrar, quitar) y códigos para compartir. Un código (como `AGS1-0400-800N-…`) solo contiene las piezas: sin nombres y sin números de serie. Ambas puntuaciones lado a lado, pieza por pieza y por uso.
  - **Clasificación:** dónde queda tu PC entre 5.000 PC típicos, con búsqueda y filtros, tu pieza más débil y dónde te dejaría un cambio. Los PC típicos se crean según lo común que es cada pieza (porcentajes de la Steam Hardware Survey, guardados dentro de la app): no son PC reales de nadie.
  - **Comprobaciones:** avisos (unidades que se llenan, salud de las unidades, memoria por debajo de su velocidad nominal o un solo módulo, una BIOS antigua, discos duros, desgaste de la batería), **Lo que aún admite** (ranuras de memoria, unidades, pantallas, USB, alimentación), **Cambios desde** un escaneo anterior (se guarda un escaneo al día, los 30 más recientes) y **¿Puede ejecutar este juego?** (ver *Lo que envía a través de internet*).
  - Las puntuaciones salen de una lista de piezas dentro de la app (`web/parts.js`); **Descargar de nuevo** obtiene la copia más reciente de ese archivo desde este repositorio.
- **Guardar como JPEG + TXT:** `C:\Users\<you>\aGolden\aGoldenSpecs\Files` (Windows) o `~/aGolden/aGoldenSpecs/Files` (Linux), o la carpeta que elijas (ver *Dónde lo guarda*); `Documents/aGoldenApps/aGoldenSpecs` en Android: una imagen de todo el hardware y la misma lista como texto.
- **Imagen de resumen rápido:** una imagen para compartir. En una ventana amplia se sitúa junto al informe, exactamente como se guardará, con **Guardar imagen** y **Copiar imagen** (la copia al portapapeles, solo cuando la pulses). Encima, los cuatro niveles son cuatro imágenes pequeñas: pulsa una para elegir el nivel. En una ventana estrecha, el botón **Imagen de resumen rápido** la guarda. Sigue el nivel que elijas y mantiene lo que el informe tiene a ese nivel: Mínimo muestra las seis partes principales con cada elemento solo por nombre; los otros niveles muestran cada parte y cada elemento (cada unidad, cada pantalla) con sus propios datos. Nada se recorta ni se resume, por lo que la imagen crece con el nivel. El nivel se escribe en la parte inferior de la imagen.
- **Seguro para compartir:** el nombre que le diste al dispositivo (por ejemplo, "El PC de Alex") y los nombres de los dispositivos Bluetooth se omiten de la página, los archivos guardados, sus nombres de archivo y la imagen de resumen; en su lugar, se muestra el fabricante y el modelo. Permanecen ocultos hasta que pulses **Mostrar información personal** en la pantalla de Especificaciones o actives **Configuración → Privacidad → Mostrar información personal (nombre del dispositivo, usuario y Bluetooth)**, desactivado por defecto.
- **Añadir un enlace "Hecho con" (opcional, desactivado):** una casilla de verificación en la pantalla de Especificaciones. Marcada, la imagen y el texto guardados terminan con un enlace a este repositorio; desmarcada, nombran la aplicación y su versión pero no llevan ningún enlace.
- **Buscar ↗:** junto a cada parte: una búsqueda para ella (en la página web de su fabricante cuando se conoce), en tu navegador.
- **✨ Explicar (opcional, la IA empieza en Desactivado):** en qué es bueno y débil el dispositivo, y qué actualizar primero, según la IA que elijas.
- **Internet empieza desactivado.** Ajustes → IA/Internet → **Internet** está desactivado la primera vez que abres la app: **Descargar de nuevo** está fuera de la vista y **¿Puede ejecutar este juego?** dice *Internet está desactivado en esta app* hasta que lo actives. Al volver a desactivarlo, primero se enumera todo lo que detiene. No lo detiene: *Buscar actualizaciones* (sus propios interruptores en Actualizaciones).
- **La IA empieza en Desactivado.** Ajustes → IA/Internet → **Quién responde a ✨** empieza en **Desactivado**: el botón ✨ está fuera de la vista y nada se envía nunca a una IA. Las opciones: **Claude** (tu propia clave API de Claude), **OpenRouter** (tu propia clave de OpenRouter; modelos gratuitos o de pago), **Otro servicio** (cualquier dirección compatible con OpenAI y la clave que escribas) y **En este PC (Ollama)** (un modelo en este ordenador: nada sale de él). Con Internet desactivado, solo Ollama puede responder.
- **Copia de seguridad (opcional, desactivada, Windows y Linux):** el icono de guardar junto a Ajustes. Una copia de los ajustes de la app (tus claves solo en una copia bloqueada con contraseña) va a los lugares que elijas: **una carpeta** (las carpetas de OneDrive, Google Drive o Dropbox también sirven), **una memoria USB** (se copia cuando está conectada) o **WebDAV / Nextcloud** (una dirección que escribes; solo mientras Internet está activado). **Con cada cambio**, **Una vez al día** o **Solo cuando lo pulse**; se conservan las últimas 10 copias en cada lugar, y cada copia también se guarda en `C:\Users\<you>\aGolden\aGoldenSpecs\Backups`. **Bloquear con contraseña**: la copia se encripta (AES-256-GCM, con una clave obtenida de tu contraseña mediante scrypt); la contraseña no se puede recuperar. **Comparar** muestra lo que cambiaría una copia y **Restaurar** la restaura (antes se hace una copia del estado actual). Cada copia nombra el dispositivo con una etiqueta inventada (como *PC 4F2A*), nunca con el nombre de tu PC.
- **Ajustes en una ventana amplia:** cada grupo es una tarjeta, en 2 o 3 columnas, con una sola búsqueda arriba, y Actualizaciones y la Zona de peligro a lo ancho de la parte inferior.
- **Pantallas táctiles:** desliza a la izquierda o a la derecha para cambiar de pestaña.
- **Sin números de serie, sin direcciones MAC, sin direcciones IP, sin nombres de Wi-Fi:** nunca se recopilan. Un adaptador de red cuya velocidad Windows no informa muestra **Desconocido** en lugar de un número inventado.
- **Guardar un informe por sí solo (opcional, desactivado):** guarda un nuevo informe cuando algo cambió. Desactivado: los informes se guardan solo cuando pulsas Guardar.
- **Actualizaciones:** *Buscar actualizaciones* (arriba y en Configuración → Actualizaciones; Android: tirar hacia abajo) abre una pantalla con cada paso; instaladas solo cuando pulsas Actualizar. *Buscar actualizaciones cuando se abra la aplicación* es opcional. *Instalar inmediatamente cuando pulse Buscar actualizaciones* (Configuración → Actualizaciones, desactivado) instala una versión que una comprobación que iniciaste encuentra.
- **Tu apariencia:** Temas claro, oscuro y AMOLED, tamaño de texto, opciones de bandeja del sistema y *Iniciar con Windows* (Linux: *Iniciar cuando inicie sesión*), todo desactivado. En Linux, el icono de la bandeja del sistema necesita soporte para AppIndicator (en GNOME, una extensión).

**Todo comienza desactivado.** Cada interruptor en Configuración está desactivado la primera vez que lo abres (Internet también, y la IA en Desactivado), y la aplicación no se conecta a Internet hasta que activas Internet y presionas algo (o presionas *Buscar actualizaciones*). El tema sigue la configuración de claro/oscuro de tu dispositivo hasta que eliges uno.

## Descargar y ejecutar

### Windows 10 / 11 (64-bit)
1. Descarga **`aGoldenSpecs.exe`** desde la [última versión](https://github.com/SirGoldenTaco/agoldenspecs-public/releases/latest).
2. Ejecútalo. No hay nada que instalar.
3. El archivo no está firmado digitalmente (eso cuesta dinero cada año), por lo que Windows podría decir *"Windows protegió tu PC"*: haz clic en **Más información → Ejecutar de todos modos**. Para estar seguro de que el archivo realmente se creó a partir de este código, consulta [Verificarlo tú mismo](#checking-it-yourself).

### Linux (64-bit)
1. Descarga **`aGoldenSpecs.AppImage`** desde la [última versión](https://github.com/SirGoldenTaco/agoldenspecs-public/releases/latest).
2. Hazlo ejecutable: clic derecho → Propiedades → *Permitir ejecutar el archivo como programa*, o `chmod +x aGoldenSpecs.AppImage`.
3. Ábrelo. No hay nada que instalar, no se necesitan derechos de administrador. Si no se abre, inícialo desde una terminal para ver por qué; algunos sistemas necesitan FUSE 2 para AppImages (Ubuntu 24.04 o más reciente: `sudo apt install libfuse2t64`).

### Android 10 o más reciente (teléfonos, tabletas, televisores)
1. Descarga **`aGoldenSpecs.apk`** desde la [última versión](https://github.com/SirGoldenTaco/agoldenspecs-public/releases/latest) en tu teléfono.
2. Ábrelo y permite que tu navegador instale aplicaciones cuando Android lo pregunte.
3. Instala. Las actualizaciones provienen únicamente de este repositorio.

O instálalo desde [aGoldenHub](https://github.com/SirGoldenTaco/agoldenhub-public), que instala y actualiza todas las aplicaciones de aGolden.

El .exe y el AppImage se ejecutan desde cualquier carpeta que pongas, y puedes moverlos en cualquier momento: lo que la aplicación guarda está en su propia carpeta (ver [Where it keeps things](#where-it-keeps-things)), nunca al lado.

## Dónde guarda las cosas

- **Windows:** todo lo que la app guarda está en una carpeta de tu cuenta de Windows, `C:\Users\<you>\aGolden\aGoldenSpecs`:
  `Settings` (sus ajustes, posición de la ventana, tus claves si añades alguna, tus montajes guardados y las piezas que escribiste, un escaneo al día para Comprobaciones (los 30 más recientes, solo piezas), los juegos que comprobaste, y la lista de piezas si pulsas *Descargar de nuevo*), `Files` (los informes que guardas, a menos que elijas otra carpeta), `Backups` (solo si usas la Copia de seguridad) y, si la app necesita un programa auxiliar, `bin` (comprobado con su
  SHA-256 antes de cada inicio; nada se ejecuta desde una carpeta temporal). Solo tu cuenta puede abrirla, así que cada cuenta
  en un PC compartido tiene la suya propia.
- **Linux:** lo mismo, en `~/aGolden/aGoldenSpecs`.
- **Android:** los ajustes y las claves se guardan dentro de la app; los archivos que guardes van a `Documents/aGoldenApps/aGoldenSpecs` (las carpetas antiguas se mueven allí una vez; un archivo que Android no permita mover se queda donde está).
- **El .exe (o AppImage) puede estar en cualquier carpeta** y puedes moverlo cuando quieras: nada depende de dónde esté. Nunca
  se mueve por sí solo.
- **Migrando desde una versión anterior:** sus ajustes se mueven aquí una vez desde `%APPDATA%\aGoldenSpecs` (Linux `~/.config/aGoldenSpecs`);
  la carpeta antigua se elimina solo después de comprobar la copia. Una carpeta de archivos que una versión anterior usaba y que aún contiene
  archivos sigue siendo utilizada (nada se mueve por sí solo).
- **Las claves y contraseñas (tus claves de IA, y las contraseñas de WebDAV y de la Copia de seguridad) se guardan encriptadas:** en Windows con la propia protección de Windows para tu cuenta (DPAPI), en Linux en el
  anillo de claves del sistema (sin anillo de claves: solo mientras la app se ejecuta, así que la tendrás que volver a introducir la próxima vez), en Android en el Android Keystore.
  Una clave que una versión anterior guardaba en texto plano se encripta la primera vez que se lee.

**Settings → Where files are saved → Change…** elige otra carpeta; **Use the default** vuelve a la predeterminada. Cuando la cambias, la app pregunta si quieres mover lo que ya está guardado: nada se mueve de una carpeta que hayas elegido (solo de su propia carpeta Files); cualquier otra cosa en esa carpeta se queda, y si no hay nada propio, no se pregunta nada. Settings → **This app's folder** → **Open** muestra dónde está la propia app.

## Qué toca en tu PC

### Windows
| | |
|---|---|
| **Lee** | Información de hardware y de Windows, a través de la biblioteca de código abierto `systeminformation` (que consulta a Windows mismo, por ejemplo con WMI). Nada se modifica. Mientras la pantalla de Especificaciones muestra **Ahora mismo**, la carga del procesador, la memoria y la unidad del sistema se lee cada 3 segundos. |
| **Ejecuta** | Solo para el indicador de gráficos de **Ahora mismo**, y solo si hay una tarjeta NVIDIA: `nvidia-smi` (la herramienta propia de NVIDIA, instalada con su controlador) cada 3 segundos mientras esa pantalla está abierta, para leer lo ocupada que está la tarjeta. Sin ventana, nada se modifica; sin ella, el indicador dice que no se conoce. |
| **Notas de aGoldenHub** | Mientras la app se ejecuta, busca aproximadamente dos veces por segundo dos pequeños archivos de nota en su propia carpeta `Settings`: `quit.txt`, dejado por [aGoldenHub](https://github.com/SirGoldenTaco/agoldenhub-public) antes de actualizar, desinstalar o cerrar la app, o por una segunda copia de esta app cuando eliges su **Cerrar forzadamente** (la copia abierta se cierra de forma normal), y `raise.txt`, dejado por aGoldenHub cuando haces clic en la app allí mientras ya está abierta (sale al frente). La app borra la nota y no lee nada de ella; también borra una sobrante al iniciarse. Nada se envía en línea. |
| **Escribe** | `C:\Users\<you>\aGolden\aGoldenSpecs\Files` (los informes que guardas) y `C:\Users\<you>\aGolden\aGoldenSpecs\Settings` (configuración, posición de la ventana, tus claves si añades alguna, encriptadas, montajes guardados, piezas escritas, un escaneo al día para Comprobaciones, juegos comprobados). Solo con la Copia de seguridad activada: sus copias en `C:\Users\<you>\aGolden\aGoldenSpecs\Backups` y en la carpeta o memoria USB que elijas. |
| **Cambios en Windows** | Solo si activas *Iniciar con Windows*: una entrada en la lista de inicio de tu usuario (Administrador de tareas → Aplicaciones de inicio), que se elimina cuando lo desactivas. |
| **Derechos de administrador** | Nunca se solicitan. |

### Linux
| | |
|---|---|
| **Lee** | Información de hardware y del sistema, a través de la biblioteca de código abierto `systeminformation` (que lee los propios archivos y herramientas de Linux, como `/proc`, `/sys` y `lsblk`). Nada se modifica. Algunos detalles (módulos de memoria, placa base y BIOS) solo son legibles por el administrador del sistema, por lo que podrían faltar; la aplicación nunca solicita derechos de administrador. **Ahora mismo** lee la carga cada 3 segundos mientras se muestra, y ejecuta `nvidia-smi` para el indicador de gráficos si una tarjeta NVIDIA lo tiene (como en Windows). |
| **Escribe** | `~/aGolden/aGoldenSpecs/Settings` (configuración, posición de la ventana, tus claves si añades alguna, encriptadas, montajes guardados, piezas escritas, un escaneo al día para Comprobaciones, juegos comprobados) y `~/aGolden/aGoldenSpecs/Files` (los informes que guardas). Solo con la Copia de seguridad activada: sus copias en `~/aGolden/aGoldenSpecs/Backups` y en la carpeta o memoria USB que elijas. Al instalar una actualización que elijas: el nuevo `.AppImage` se descarga junto al que estás ejecutando y lo reemplaza. |
| **Cambios en tu sistema** | Solo si activas *Iniciar al iniciar sesión*: un archivo en `~/.config/autostart`, que se elimina al desactivarlo. |
| **Derechos de administrador** | Nunca se solicitan. |

### Android
| | |
|---|---|
| **Lee** | Información de hardware y del sistema de Android. |
| **Escribe** | `Documents/aGoldenApps/aGoldenSpecs` (los informes que guardas) y su propio almacenamiento privado. |
| **Permisos** | Internet; estado de Wi-Fi (detalles del adaptador Wi-Fi); instalar sus propias actualizaciones (Android pregunta). |
| **Root (opcional)** | Solo si lo permites: añade detalles que Android solo muestra a root (como los tamaños de las particiones de almacenamiento), leídos con `cat` / `blockdev`. Nada se modifica. |

## Lo que envía a través de internet

**Por sí sola:** nada. **Internet** (Ajustes → IA/Internet) empieza desactivado: hasta que lo actives, *Descargar de nuevo*, *¿Puede ejecutar este juego?*, las copias de seguridad en WebDAV y las opciones de IA en línea no se conectan. Las actualizaciones tienen sus propios interruptores: solo comprueba si hay actualizaciones cuando presionas *Buscar actualizaciones* (Windows y Linux; o al deslizar hacia abajo en Android), o cada vez que se abre si activas *Buscar actualizaciones al abrir la app*. Nunca se instala por sí sola: presionas Actualizar, a menos que actives *Instalar inmediatamente al presionar Buscar actualizaciones* (entonces una comprobación que inicias instala lo que encuentra).

- **En Windows,** el corrector ortográfico integrado está desactivado, por lo que no se descarga ningún diccionario de ortografía cuando se abre la app.

Todo lo demás ocurre solo cuando usas la función:

- **Comprobaciones de actualización:** Windows y Linux consultan `github.com`: donde apunta la dirección de la "versión más reciente" de este repositorio (es decir, la versión más reciente), y el enlace de descarga directa del archivo cuando presionas Actualizar. Android consulta `api.github.com` para la versión más reciente de este repositorio. En Windows y Linux, GitHub no cuenta ninguno de los dos dentro de su límite por hora; si alguna vez dice "demasiadas", la app te indica cuándo volver a intentarlo.
- **✨ Explícalo (opcional, la IA empieza en Desactivado):** el informe como texto (sin números de serie ni direcciones MAC) a la IA que elegiste: `api.anthropic.com` (Claude, tu clave), `openrouter.ai` (OpenRouter, tu clave), la dirección que escribiste (Otro servicio, tu clave) o `127.0.0.1:11434` (Ollama en este ordenador: nada sale de él).
- **Descargar de nuevo (Configurador, Comparar, Clasificación; Internet activado):** descarga la lista de piezas más reciente, `web/parts.js` de este repositorio, desde `raw.githubusercontent.com`. No se envía nada sobre tu PC.
- **¿Puede ejecutar este juego? (Comprobaciones; Internet activado):** cuando pulsas **Comprobar**, el nombre que escribiste va a la búsqueda de la tienda de Steam (`store.steampowered.com`), y luego los requisitos de ese juego se leen de la ficha del juego en la tienda. No se envía nada sobre tu PC: la comparación se hace en la app.
- **Copia de seguridad en WebDAV / Nextcloud (opcional, desactivada):** cada copia va a la dirección que escribiste, con tu nombre de usuario y contraseña, solo mientras Internet está activado.
- **Buscar ↗:** abre `duckduckgo.com` o el sitio web del fabricante de la pieza en tu navegador, solo cuando haces clic en él.

- **La tarjeta y la barra de aGoldenHub** (Configuración → aGoldenHub): la tarjeta muestra una de las otras apps públicas de aGolden, con un enlace a [aGoldenHub](https://github.com/SirGoldenTaco/agoldenhub-public); **Mostrar la barra de aGoldenHub en la parte inferior de la app** (desactivada por defecto) agrega una barra que recorre todas ellas. Ambos son enlaces simples: nada se carga ni se envía hasta que haces clic en uno.

Esa es la lista completa de direcciones en el código. No hay cuenta, no hay anuncios, no hay analíticas y no hay servidor de registro. Una clave de IA, si la agregas, permanece en tu dispositivo y solo va al servicio al que pertenece (con Claude, cada respuesta cuesta unos centavos en tu propia cuenta de Consola de Claude).

## Ventanas emergentes y ventanas de comando

Cada pregunta y mensaje es una ventana emergente propia de la app, con su propia apariencia. Una ventana de comando solo aparece en dos casos, y una ventana emergente dentro de la app lo indica primero, con lo que hace: durante la instalación de una actualización (**Actualizar a v…**, **Forzar actualización** o **Instalar inmediatamente al pulsar Comprobar actualizaciones**: el símbolo del sistema propio de Windows espera a que la app se cierre, coloca la nueva versión en lugar del .exe antiguo, abre la app de nuevo y se cierra), y para **Restablecer la app** / **Desinstalar** en la Zona de peligro (termina el trabajo una vez que la app se ha cerrado).

**Cerrar forzadamente** (ofrecido al abrir una segunda copia mientras una ya está abierta): si la copia abierta se ejecuta como administrador y Windows se niega a cerrarla, una ventana emergente lo indica y pregunta primero. Solo después de **Sí** la app inicia Windows PowerShell una vez, sin ventana, para pedir a Windows derechos de administrador (Windows muestra su propia pregunta) y cerrar esa copia; no se ejecuta nada más. **No** deja todo como está.

La pregunta **¿Salir…?** (mostrada cuando **Preguntar antes de salir** está activada) tiene una casilla **No volver a preguntar**: marcarla y pulsar **Salir** desactiva **Preguntar antes de salir**, y Configuración lo vuelve a activar. Ninguna otra ventana emergente tiene dicha casilla; la Zona de peligro y cualquier cosa que mueva o elimine archivos pregunta cada vez.

## Comprobarlo tú mismo

- **El código:** todo lo que ejecuta la app está en este repositorio (`desktop/` y `web/` para Windows y Linux, `android/` para Android).
- **Construido por GitHub:** cada lanzamiento se crea con GitHub Actions a partir de este código ([`.github/workflows/build.yml`](.github/workflows/build.yml)), en las propias máquinas de GitHub; nada se sube manualmente. Cada lanzamiento nombra el commit y enlaza al build exacto.
- **Atestaciones firmadas:** GitHub firma un registro de qué build creó cada archivo. Con el [CLI de GitHub](https://cli.github.com):

  ```
  gh attestation verify aGoldenSpecs.exe -R SirGoldenTaco/agoldenspecs-public
  gh attestation verify aGoldenSpecs.apk -R SirGoldenTaco/agoldenspecs-public
  gh attestation verify aGoldenSpecs.AppImage -R SirGoldenTaco/agoldenspecs-public
  ```

- **SHA-256 y VirusTotal:** cada lanzamiento lista el SHA-256 de cada archivo y enlaza a su escaneo en VirusTotal (aproximadamente 70 motores antivirus).
- **Sin servidor de registro:** la aplicación no tiene ninguna dirección a la que enviar registros o informes.
- **La clave de firma de Android** pertenece únicamente a las ediciones públicas de aGolden; el nombre de su certificado no corresponde a ninguna persona (`CN=aGolden public edition`).
- **Compílalo tú mismo:** bifurca el repositorio y ejecuta el flujo de trabajo *Build apps*, o en tu PC:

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

> ⚠️ **Reset the app** y **Uninstall** no se pueden deshacer: borran su configuración, tus claves, los montajes guardados y los escaneos conservados. **Los archivos que guardaste permanecen** a menos que marques la casilla de abajo, y lo mismo las copias de la Copia de seguridad (`Backups`, y los lugares que elegiste): bórralas tú mismo si quieres que desaparezcan.

**Desde la app:** Settings → **Danger zone** (rojo oscuro, plegado hasta que lo abras). Pulsa un botón 3 veces, luego la app
te pregunta una vez más y muestra exactamente qué se va y qué permanece; nada ocurre a menos que digas Sí.

- **Reset the app** vacía su carpeta `Settings` y la abre de nuevo.
- **Uninstall** elimina sus carpetas `Settings` y `bin`, sus accesos directos y al iniciar con Windows (Linux: al iniciar sesión), luego te
  indica dónde está el .exe (también se elimina solo si está dentro de la carpeta de la app; de lo contrario, elimínalo tú mismo).
  **Los informes que guardaste permanecen**, a menos que marques **También eliminar mis archivos guardados (N archivos, X MB)** (desmarcada al principio). Una carpeta que
  elegiste siempre permanece. La carpeta de la app solo se elimina si no queda nada en ella.

**Manualmente:**

**Windows:** Cierra la app (también desde la bandeja del sistema) y elimina `aGoldenSpecs.exe` donde lo hayas puesto, luego `C:\Users\<you>\aGolden\aGoldenSpecs`
(su carpeta `Files` contiene lo que guardaste: consérvala si la quieres). Si activaste *Start with Windows*, desactívala primero.

**Linux:** Cierra la app (también desde la bandeja del sistema) y elimina `aGoldenSpecs.AppImage`, luego `~/aGolden/aGoldenSpecs`. Si activaste *Start when I sign in*,
desactívala primero (o elimina su archivo en `~/.config/autostart`). Una clave guardada en tu sistema keyring permanece allí hasta que la elimines
con la app de keyring de tu escritorio.

**Android:** Settings → Danger zone → **Uninstall** (con la misma casilla: cuando está marcada, tus archivos guardados en
`Documents/aGoldenApps/aGoldenSpecs` se eliminan inmediatamente, incluso si luego cancelas la desinstalación propia de Android), o desinstálala
como cualquier app (mantén pulsado su icono → Uninstall): su configuración y claves se eliminan con ella; los archivos que guardaste en
`Documents/aGoldenApps/aGoldenSpecs` permanecen.

## Notes

- Windows 10 / 11 (64-bit), Linux (64-bit), Android 10 o posterior, Android TV / Google TV.
- Algunos detalles dependen de lo que reporte el hardware (portátiles, máquinas virtuales y televisores reportan menos).
- Un proyecto personal, proporcionado tal cual, sin garantía.
- ¿Encontraste un error? [Abrir un problema](../../issues/new/choose) (evita incluir detalles personales). ¿Un problema de seguridad? Consulta [SECURITY.md](.github/SECURITY.md).

## Qué ha cambiado

Consulta [CHANGELOG.md](CHANGELOG.md). Cada lanzamiento también enumera los archivos modificados desde el anterior, con un enlace a la comparación línea por línea.

## Licence

[MIT](LICENSE).

## About

Un informe de especificaciones del dispositivo en el que se ejecuta (PCs con Windows y Linux, teléfonos, tabletas y televisores Android), guardado como una imagen y un archivo de texto. Sin cuenta, sin seguimiento.
