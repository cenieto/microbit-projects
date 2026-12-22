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

Etapas: 0 ThingSpeak, 1 simulador, 2 sensor por USB, 3 wifi, 4 red móvil, 5 energía solar. El menú está en `docs/estacion-meteorologica/navigation.md` (mkdocs-literate-nav): una página nueva va también ahí, y en las tablas de `index.md` y `antes-de-empezar.md`.

Hay dos cosas que comparten todas las etapas y no se cambian sin revisar las demás:

- **La línea que escribe la micro:bit**: un objeto JSON por línea, `{"temperatura":21,"presion":1013,"humedad":50,"bateria":3.9}`, con nombres sin tilde.
- **Los campos del canal**: Field 1 hora de subida, 2 temperatura, 3 presión, 4 humedad, 5 batería. Grafana lee los campos 2, 3 y 4.

`design-doc/` tiene el diseño original, pero git lo ignora: solo está en el ordenador del autor, no en el repositorio. Puede ir por detrás de las páginas (por ejemplo, ahí Field 1 es tiempo Unix y no hay etapa 0): las páginas de `docs/` mandan.

## El programa `estacion-thingspeak.exe`

Vive en otro repositorio, `microbit-projects-tools`. Es una ventana: clave de escritura, segundos entre envíos (15 como mínimo), qué variable va en cada campo y un fichero elegido con el ratón. Las etapas 0 y 1 citan sus textos exactos ("Empezar a enviar", "Elegir fichero…", "No quedan líneas por enviar", "Entrada N subida: ..."): si cambian allí, cambian aquí.

Pendiente: la etapa 2 usa `estacion-thingspeak.exe usb --puerto COM3` desde la terminal, que el programa no tiene. Hay que reescribir esa página cuando exista la lectura por USB en la ventana.

## Bloques de MakeCode

Un bloque de código ` ```blocks ` con JavaScript de MakeCode se dibuja como bloques en la página (`docs/javascripts/makecode-blocks.js`, con el renderizador oficial de MakeCode). Úsalo en pistas y soluciones en vez de capturas.

## Comandos

Local, con Docker: `./stack build`, `./stack start`, `./stack serve` (en <http://localhost:8000>), `./stack stop`.

Sin Docker (por ejemplo, en Claude Code en la web):

```bash
pip install -r requirements.txt
mkdocs build --strict -d /tmp/site
```

Antes de dar un cambio por bueno, `mkdocs build --strict` sin avisos. No valida las anclas (`pagina.md#paso-3-...`): comprueba a mano que existen en el HTML generado. `site/` es la salida de la compilación y no se edita.

Al hacer push a `main`, `.github/workflows/docs.yaml` publica la web en GitHub Pages.
