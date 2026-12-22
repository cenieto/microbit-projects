# Etapa 1: prueba el programa en el simulador

En esta etapa **no necesitas cables ni placas**. Solo el ordenador. Vas a escribir el programa de la micro:bit y a probarlo en el **simulador**, que es una micro:bit de mentira que vive en la pantalla.

Después guardarás las medidas del simulador en un archivo y, con un programa del ordenador, las subirás a **ThingSpeak**. ¡Tus primeros datos en internet!

El simulador tiene termómetro, pero no tiene sensor de presión ni de humedad. Así que de momento tendrás que **inventarte** esas medidas. ¿Cómo? Eso lo decides tú.

## Paso 1: abre MakeCode

1. Entra en [makecode.microbit.org](https://makecode.microbit.org).
2. Pulsa **Nuevo proyecto** y ponle de nombre `estacion`.

## Paso 2: 🏆 Reto: inventa las medidas

Tienes que programar una micro:bit que se comporte como una estación meteorológica de mentira.

!!! abstract "Tu programa tiene que..."

    1. Cada **20 segundos**, escribir por el **puerto serie** una línea con las cuatro medidas, exactamente con esta forma:

        ```
        T=21,P=1013,H=50,B=3.9
        ```

        | Letra | Medida | Valores que tienen sentido |
        |---|---|---|
        | `T` | Temperatura en °C | La de verdad: el simulador tiene termómetro |
        | `P` | Presión en hPa | Entre 980 y 1040. Lo normal es unos 1013 |
        | `H` | Humedad en % | Entre 0 y 100 |
        | `B` | Batería en voltios | 3.9, de momento no cambia |

    2. Hacer que la **presión** y la **humedad** cambien. Si siempre valen lo mismo, ¡las gráficas serán una raya aburrida!

No hay una única forma de hacerlo. Piensa cómo cambia el tiempo de verdad y busca tu manera.

??? tip "Pista 1: ¿qué bloques necesito?"

    - Para escribir por el puerto serie: **Avanzado → Serie → serie escribir línea**.
    - Para pegar textos y números en una sola línea: **Avanzado → Texto → unir**. Pulsa el **+** del bloque para añadir más trozos.
    - Para la temperatura: **Entrada → temperatura (°C)**.
    - Para esperar: **Básico → pausa (ms)**. Recuerda que 1 segundo son 1000 milisegundos.

??? tip "Pista 2: ¿dónde guardo la presión y la humedad?"

    En **variables**. Crea una para la presión, otra para la humedad y otra para la batería. Dales un valor al principio, en el bloque **al iniciar**: por ejemplo 1013, 50 y 3.9.

??? tip "Pista 3: ¿cómo hago que cambien?"

    Hay muchas formas. Aquí tienes dos ideas:

    - **Tú decides:** usa los **botones A y B** para subir y bajar la presión.
    - **La suerte decide:** en **Matemáticas** está el bloque **elegir al azar de ... a ...**. ¿Y si cada vez le sumas a la presión un número al azar pequeño, como de -1 a 1?

    ¿Se te ocurre otra?

!!! question "¿Te has atascado?"

    Si llevas un buen rato probando y no te sale, no pasa nada: mira las [soluciones del reto 1](soluciones.md#reto-1). Pero inténtalo de verdad antes. ¡Así es como se aprende!

## Paso 3: pruébalo

1. En el simulador aparecerá un botón **Mostrar consola**. Púlsalo para ver lo que escribe la micro:bit.
2. Espera 20 segundos. Debe aparecer una línea parecida a esta:

    ```
    T=21,P=1013,H=50,B=3.9
    ```

3. Mueve el **termómetro** del simulador. Si tu programa usa botones, púlsalos. Espera a la siguiente línea.

### ¿Funciona el simulador?

- [ ] Al mover el termómetro, cambia el número que va detrás de `T=`.
- [ ] Los números de `P=` y `H=` cambian y tienen valores con sentido.
- [ ] La línea siempre tiene la forma `T=..,P=..,H=..,B=..` y ocupa una sola línea.

!!! warning "No cambies la forma de la línea"

    Esa línea es el **idioma** que usa la micro:bit para hablar con el programa del ordenador. Si cambias una letra o una coma, el programa no la entenderá.

## Paso 4: prepara tu canal de ThingSpeak

**ThingSpeak** es la web donde se guardarán las medidas. Cada estación tiene su propio **canal**, que es como un cajón con cinco compartimentos, uno para cada medida.

!!! note "🧑 Con un adulto"

    El adulto crea una cuenta gratuita en [ThingSpeak](https://thingspeak.com). Luego, en **Channels → New Channel**, crea un canal con estos cinco campos:

    | Campo | Nombre |
    |---|---|
    | Field 1 | Tiempo |
    | Field 2 | Temperatura |
    | Field 3 | Presión |
    | Field 4 | Humedad |
    | Field 5 | Batería |

    En la pestaña **API Keys** del canal está la **Write API Key**, la clave de escritura. Es la clave secreta de la que hablan las reglas de oro: con ella, el programa puede escribir en el canal. Apuntadla en un sitio seguro.

    También prepara el panel de **Grafana Cloud**. Cada gráfica lee las medidas del canal y elige su campo: la temperatura del campo 2, la presión del 3 y la humedad del 4.

## Paso 5: guarda las medidas en un archivo

1. Vuelve a poner en marcha el simulador y abre la consola.
2. Deja que escriba unas **10 líneas**. Tardará unos 3 minutos. Mientras tanto, mueve el termómetro (y pulsa los botones, si tu programa los usa): así, luego, las gráficas tendrán subidas y bajadas.
3. Encima de la consola hay un botón para **descargar** los datos, con una flecha hacia abajo. Púlsalo. Se guardará un archivo en tu carpeta **Descargas**.
4. Busca el archivo, cámbiale el nombre a `datos` y muévelo a una carpeta nueva que se llame `estacion`, por ejemplo en el Escritorio.

!!! tip "Si no encuentras el botón de descargar"

    Selecciona con el ratón todas las líneas de la consola, cópialas (++ctrl+c++), pégalas en el **Bloc de notas** (++ctrl+v++) y guarda el archivo como `datos.txt` en la carpeta `estacion`.

## Paso 6: descarga el programa que envía los datos

El simulador no puede llegar a internet. Para subir las medidas hay un programa que se llama **`estacion-thingspeak.exe`**. Funciona como un **cartero**: lee tus medidas y las lleva a ThingSpeak, una a una.

1. Entra en la [página de descargas del programa](https://github.com/cenieto/estacion-thingspeak/releases).
2. Descarga la última versión de `estacion-thingspeak.exe`.
3. Guárdalo en tu carpeta `estacion`, junto al archivo de datos.

!!! note "🧑 Con un adulto"

    Es un programa descargado de internet, así que Windows o el antivirus pueden avisar antes de abrirlo. El adulto comprueba que viene de la página de arriba y decide si se ejecuta.

## Paso 7: envía las medidas a ThingSpeak

1. Abre la carpeta `estacion`.
2. Haz clic en la **barra de direcciones** de la carpeta (donde pone la ruta), escribe `cmd` y pulsa ++enter++. Se abrirá una ventana negra: la **terminal**. Ya está dentro de tu carpeta.
3. Escribe esta orden, cambiando `TU_CLAVE` por la clave de escritura y `datos.txt` por el nombre de tu archivo:

    ```
    estacion-thingspeak.exe fichero --clave TU_CLAVE --fichero datos.txt
    ```

4. Pulsa ++enter++. El programa irá subiendo las líneas, una cada 20 segundos, y te avisará con un mensaje por cada una:

    ```
    Entrada 1 subida
    Entrada 2 subida
    ...
    ```

!!! note "🧑 Con un adulto"

    La clave se queda escrita en la terminal. Cerrad la ventana al terminar y no hagáis capturas de pantalla.

!!! info "¿Por qué tarda tanto?"

    ThingSpeak gratis solo deja subir un dato **cada 15 segundos**. Si se manda más rápido, **tira los datos sin avisar**. Por eso el programa espera 20 segundos entre una línea y la siguiente. Con 10 líneas, tardará unos 3 minutos.

## ¿Lo has conseguido?

- [ ] El simulador escribe las líneas con la forma `T=..,P=..,H=..,B=..`.
- [ ] Tienes el archivo de datos en la carpeta `estacion`.
- [ ] El programa ha escrito `Entrada ... subida` por cada línea.
- [ ] En ThingSpeak, las gráficas del canal tienen tus puntos. ¿Ves cómo suben y bajan tus medidas inventadas?
- [ ] En Grafana, al pulsar **Refresh**, aparecen tus medidas.
