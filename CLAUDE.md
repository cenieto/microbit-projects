# microbit-projects

Instrucciones paso a paso para construir proyectos con la micro:bit, publicadas con MkDocs Material en <https://cenieto.github.io/microbit-projects/>. Hoy hay un proyecto: la estación meteorológica (`docs/estacion-meteorologica/`).

## Para quién se escribe

Niños de unos 11 años que ya programan en MakeCode y trabajan con un adulto, en Windows. Al escribir o cambiar páginas:

- **Español**, tuteando al niño, con frases cortas y palabras sencillas. Cada término nuevo se explica la primera vez (ver los recuadros "¿Qué es JSON?").
- Lo que hace o vigila el adulto va en un recuadro `!!! note "🧑 Con un adulto"`.
- La clave de ThingSpeak es secreta: no aparece en capturas, ejemplos ni preguntas a una IA. Los ejemplos usan `TU_CLAVE` o similar.
- Cada etapa termina con una lista "¿Lo has conseguido?" de casillas (`- [ ]`) que se pueden comprobar.
- Los retos ("🏆 Reto") dan pistas plegadas (`??? tip`) y la solución en `soluciones.md`, nunca en la misma página.

## Estación meteorológica

Etapas: 0 ThingSpeak, 1 simulador, 2 sensor por USB, 3 wifi, 4 red móvil, 5 energía solar. La `ficha-de-diseno.md` es la hoja donde el niño apunta resultados (mapeo de campos, consumo de datos por mensaje y al día y a 30 días con un mensaje al minuto y a la hora, comprobación de campos en cada etapa, ensayo del explorador de señal y mensajes que llegan en un día en la etapa 4, y batería de cada mañana en la etapa 5): todas las etapas remiten a ella por el número de apartado. Habla de "tu equipo", sin nombrar la estación ni dónde se instala. Su PDF descargable (`ficha-de-diseno.pdf`) se genera desde ese mismo Markdown con `python scripts/build_ficha_pdf.py` (weasyprint): si cambias la ficha, regénéralo y súbelo; el workflow de `docs.yaml` también lo regenera al publicar. El menú está en `docs/estacion-meteorologica/navigation.md` (mkdocs-literate-nav): una página nueva va también ahí, y en las tablas de `index.md` y `antes-de-empezar.md`.

Hay dos cosas que comparten todas las etapas y no se cambian sin revisar las demás:

- **La línea que escribe la micro:bit**: un objeto JSON por línea, `{"field1":1798101720,"field2":21,"field3":1013,"field4":50,"field5":3.9}`; la clave de cada valor es el nombre del campo de ThingSpeak al que va (`field1` hora real de la medición, timestamp Unix en segundos (UTC), p. ej. 1798101720; las etapas enlazan a unixtimestamp.com para compararlo y avisan de que la comprobación es aproximada; `field2` temperatura, `field3` presión, `field4` humedad, `field5` batería). La hora la pone la micro:bit en la línea con el bloque **hora real** de la extensión `hora-internet`, del repositorio [microbit-projects-extensions](https://github.com/cenieto/microbit-projects-extensions). A quién se la pregunta depende de la etapa: 1, al reloj del ordenador (simulador); 2, al ordenador por el cable USB (`estacion-thingspeak.exe`, desde la versión 0.1.3, escribe `hora:1798101720` en el puerto al empezar y cada 10 segundos); 3, a un servicio NTP por wifi: la extensión `ESP8266_IoT` de ELECFREAKS solo conecta y `hora-internet` pregunta la hora, con un único bloque (`setClockFromWifi`); 4 y 5, a un servicio NTP con los comandos AT del módem: `modem-a7670` conecta y `hora-internet` pregunta (`setClockFromModem`, sin APN), sin ninguna extensión de wifi. Cada etapa lo explica en su apartado «La hora en esta etapa» (ancla `#la-hora`), y `antes-de-empezar.md` tiene la tabla de todas. No se usa el reloj RTC de la IoT:bit: el programa no añade nada.
- **El sensor y la placa de la etapa 2**: BME280 de cuatro patillas (VIN, GND, SCL, SDA) en el bloque **IIC** de la placa Keyestudio (G, V2, 19, 20): VIN–V2, GND–G, SCL–19, SDA–20, con el puente V2 en 3V3. Mide también la humedad (`field4` es de verdad desde esta etapa; con un BMP280 habría que inventarla). La extensión `BME280` da la presión en Pa o en hPa: se elige hPa. Lee la calibración del sensor en la dirección 0x76 al arrancar, así que con un sensor en la 0x77 no funciona. El programa entero está en `soluciones.md#etapa-2`.
- **Las placas**: la IoT:bit de ELECFREAKS (N8123, EF03426) solo se usa en la etapa 3. En las etapas 2, 4 y 5 la micro:bit va en la placa Keyestudio. El módem Waveshare A7670E Cat-1 HAT (4G normal y 2G, no LTE-M) se conecta a ella: RX–P15, TX–P14 y GND–G, con su propia alimentación USB-C. Sus dos puentes amarillos van en VCC–3V3 (señales a 3,3 V; en 5V puede romper la micro:bit) y 3V3–PWR (se enciende solo). La placa ya lleva condensador: no se pide otro. No se usa pantalla OLED.
- **La energía de la etapa 5**: panel con salida USB de 5 V y powerbank Voltaic V50 (o V75), sin baterías sueltas ni gestor solar. El panel va al USB-C del lado; el módem y la placa Keyestudio, a los dos USB-A, que no se apagan solos. El USB-C de arriba solo se usa para medir: su patilla SBU da la mitad de la tensión de la batería (1,6 a 2,1 V) y va a P1, por eso la cuenta multiplica por 2. La plaquita no debe llevar resistencias en CC, para que ese puerto no dé energía. Otra powerbank solo sirve si pasa las pruebas del paso 1, y entonces `field5` se queda en 3.9. No está probado con el material de verdad.
- **Colores de los cables**, los mismos en todos los dibujos y tablas (`antes-de-empezar.md` tiene la lista): VIN rojo, GND negro, SCL amarillo, SDA azul, RX del módem verde, TX naranja, medida de la batería morado. Los esquemas están en `docs/estacion-meteorologica/imagenes/` (SVG propios, no copias de los del fabricante). Cada montaje avisa de que cambiar o juntar energía y GND puede romper cosas.
- **El sensor en la IoT:bit** (etapa 3): la placa no pone "IIC". Opción A, pines de colores de la derecha (SCL a S19, SDA a S20, VIN a la fila V, GND a la fila G). Opción B, conector negro del centro (G, V, 19, 20), con cables macho-hembra. La V es de 3 V.
- **Los programas los hace el niño con bloques**: las etapas explican qué bloque va en cada sitio y no dan el programa hecho; el programa entero está en `soluciones.md` (`#etapa-2`, `#etapa-3`, `#etapa-4`, `#explorador`). En las etapas 4 y 5 usa la extensión `modem-a7670` de microbit-projects-extensions.
- **Los campos del canal**: Field 1 hora de la medición (timestamp Unix), 2 temperatura, 3 presión, 4 humedad, 5 batería. Las etapas 0 a 2 no hablan de Grafana: el panel (repositorio `microbit-projects-services-gitops`) se explicará más adelante.

`design-doc/` tiene el diseño original, pero git lo ignora: solo está en el ordenador del autor, no en el repositorio. Puede ir por detrás de las páginas (por ejemplo, ahí Field 1 es tiempo Unix y no hay etapa 0): las páginas de `docs/` mandan.

## El programa `estacion-thingspeak.exe`

Vive en otro repositorio, `microbit-projects-tools`, y se descarga de sus releases (el workflow lo construye al publicar una release). Es una ventana con la clave y el número del canal y dos pestañas: **Fichero** (un fichero ya terminado, como `prueba.txt` de la etapa 0 y el `datos.txt` que guarda la consola de MakeCode en la etapa 1: un objeto JSON por línea, todas terminadas con un salto de línea, también la última; con segundos entre envíos y un fichero elegido con el ratón, que se comprueba al elegirlo; lo bloquea mientras lo envía y se para solo al acabar) y **USB** (puerto de la micro:bit, que "Buscar puertos" detecta por su identificador USB 0D28:0204; lee el cable cada segundo y sube la última línea). La ventana no pide ningún mapeo de campos: el programa sube cada número de la línea al campo de su clave (`field1`..`field8`), y la comprobación del fichero avisa si una clave no es de ese tipo. La ventana ejecuta la línea de órdenes (`estacion-thingspeak fichero|usb`; la orden `log`, para un fichero que sigue creciendo, no tiene pestaña), y cuenta los bytes de cada mensaje, con el *handshake*. Las etapas citan sus textos exactos ("Empezar a enviar", "Elegir fichero…", "Buscar puertos", "La micro:bit está en COM3", "No veo la micro:bit", "El fichero está bien", "No quedan líneas por enviar", "Parado.", "La línea N no está bien escrita", "La línea N, la última, no está terminada", "No puedo abrir el fichero", "Entrada N subida: ...", "Consumo medio por mensaje"): si cambian allí, cambian aquí.

## Vídeos de Roby

Están en el canal de YouTube <https://www.youtube.com/@robotica-o7h>, no en este repositorio. Cada etapa enlaza al canal con una línea "🎬 ¿Prefieres verlo primero?" antes de su primer apartado.

## Bloques de MakeCode

Un bloque de código ` ```blocks ` con JavaScript de MakeCode se dibuja como bloques en la página (`docs/javascripts/makecode-blocks.js`, con el renderizador oficial de MakeCode). Úsalo en pistas y soluciones en vez de capturas.

## Estilo del código Python (`scripts/` y el repositorio `microbit-projects-tools`)

Las reglas completas están en el `CLAUDE.md` de `microbit-projects-tools`. En resumen:

- Un `if`, `elif` o `while` solo lleva una variable `bool`: la comparación se evalúa antes y se guarda en una variable con nombre (`is_interval_too_short = seconds < MINIMUM_INTERVAL_S`).
- Variables, argumentos y funciones con nombres descriptivos y verbosos, sin abreviaturas.
- Funciones pequeñas: si tienen lógica compleja, se saca una parte a otra función con nombre propio.

## Comandos

Local, con Docker: `./stack build`, `./stack start`, `./stack serve` (en <http://localhost:8000>), `./stack stop`.

Sin Docker (por ejemplo, en Claude Code en la web):

```bash
pip install -r requirements.txt
mkdocs build --strict -d /tmp/site
```

Antes de dar un cambio por bueno, `mkdocs build --strict` sin avisos. No valida las anclas (`pagina.md#paso-3-...`): comprueba a mano que existen en el HTML generado. `site/` es la salida de la compilación y no se edita.

Al hacer push a `main`, `.github/workflows/docs.yaml` publica la web en GitHub Pages.
