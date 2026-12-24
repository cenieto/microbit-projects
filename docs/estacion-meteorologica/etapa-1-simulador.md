# Etapa 1: prueba el programa en el simulador

En esta etapa **no necesitas cables ni placas**. Solo el ordenador. Vas a escribir el programa de la micro:bit y a probarlo en el **simulador**, que es una micro:bit de mentira que vive en la pantalla.

Después guardarás las medidas del simulador en un archivo y, con el programa de la [etapa 0](etapa-0-thingspeak.md), las subirás a tu canal de **ThingSpeak**. ¡Tus primeras medidas de una micro:bit en internet!

El simulador tiene termómetro, pero no tiene sensor de presión ni de humedad. Así que de momento tendrás que **inventarte** esas medidas. ¿Cómo? Eso lo decides tú.

## Paso 1: abre MakeCode

1. Entra en [makecode.microbit.org](https://makecode.microbit.org).
2. Pulsa **Nuevo proyecto** y ponle de nombre `estacion`.

## Paso 2: 🏆 Reto: inventa las medidas

Tienes que programar una micro:bit que se comporte como una estación meteorológica de mentira.

!!! abstract "Tu programa tiene que..."

    1. Cada **20 segundos**, escribir por el **puerto serie** una línea con la hora y las cuatro medidas en formato **JSON**, exactamente con esta forma:

        ```json
        {"field1":1798101720,"field2":21,"field3":1013,"field4":50,"field5":3.9}
        ```

        | Nombre | Medida | Valores que tienen sentido |
        |---|---|---|
        | `field1` | Hora real de la medida | Timestamp Unix: los segundos desde el 1/1/1970 en UTC. `1798101720` es el 24/12/2026 a las 08:42:00 UTC |
        | `field2` | Temperatura en °C | La de verdad: el simulador tiene termómetro |
        | `field3` | Presión en hPa | Entre 980 y 1040. Lo normal es unos 1013 |
        | `field4` | Humedad en % | Entre 0 y 100 |
        | `field5` | Batería en voltios | 3.9, de momento no cambia |

        Cada nombre es **el del campo de ThingSpeak** al que va la medida. Es el mismo en todas las etapas, así la línea nunca cambia.

    2. Hacer que la **presión** y la **humedad** cambien. Si siempre valen lo mismo, ¡las gráficas serán una raya aburrida!

!!! info "¿Te acuerdas del JSON?"

    Es lo mismo que escribiste a mano en el archivo de prueba de la [etapa 0](etapa-0-thingspeak.md#paso-3-escribe-un-archivo-de-medidas-de-prueba). Cada medida tiene un **nombre** entre comillas, dos puntos `:` y su **valor**. Las medidas se separan con comas `,` y todo va entre llaves `{ }`.

    Fíjate en que los nombres son `field1`, `field2`... hasta `field5`, como los campos de tu canal. La hora (`field1`) la escribe la micro:bit en la línea, como las demás medidas. Ahora no hacen falta los corchetes `[ ]` ni la coma del final: la micro:bit escribe cada medida en su propia línea.

!!! info "La hora real: la extensión `timeanddate`"

    La micro:bit no sabe qué hora es. Hay que decírselo, y la línea lleva esa hora en `field1`. Hazlo así:

    1. Pulsa **Extensiones**, busca `timeanddate` y añádela.
    2. En **al iniciar**, pon la fecha y la hora de tu reloj con los bloques **set date** y **set 24 hour time**. Descarga el programa justo después: así la micro:bit arranca con tu hora.
    3. Dentro de **para siempre**, usa **numeric time**: te da la hora, los minutos, los segundos, el mes, el día y el año.
    4. Con esos seis números, la función `buildUnixTimestampInSeconds` calcula el timestamp Unix, el que va en `field1`. Le dices cuántas horas va tu hora por delante de UTC (`hoursAheadOfUtc`): **1** en invierno y **2** en verano en España o Francia.

    ```typescript
    function buildUnixTimestampInSeconds(year: number, month: number, day: number, hour: number, minute: number, second: number, hoursAheadOfUtc: number): number {
        let yearStartingInMarch = year
        let monthStartingInMarch = month - 3
        let isJanuaryOrFebruary = month <= 2
        if (isJanuaryOrFebruary) {
            yearStartingInMarch = year - 1
            monthStartingInMarch = month + 9
        }
        let eraNumber = Math.idiv(yearStartingInMarch, 400)
        let yearOfEra = yearStartingInMarch - eraNumber * 400
        let dayOfYearStartingInMarch = Math.idiv(153 * monthStartingInMarch + 2, 5) + day - 1
        let dayOfEra = yearOfEra * 365 + Math.idiv(yearOfEra, 4) - Math.idiv(yearOfEra, 100) + dayOfYearStartingInMarch
        let daysSinceUnixEpoch = eraNumber * 146097 + dayOfEra - 719468
        return daysSinceUnixEpoch * 86400 + (hour - hoursAheadOfUtc) * 3600 + minute * 60 + second
    }
    ```

    En las pistas y en las soluciones, la hora ya hecha se llama `horaReal`.

    !!! warning "Cada vez que enciendes, hay que poner la hora"

        La micro:bit se olvida de la hora cuando se apaga. **Cada vez que la enciendas, tienes que poner el reloj en hora otra vez**, descargando el programa de nuevo. Las micro:bit con una pila de reloj no se olvidan: la tendrás en la [etapa 3](etapa-3-wifi.md).

No hay una única forma de hacerlo. Piensa cómo cambia el tiempo de verdad y busca tu manera.

??? tip "Pista 1: ¿qué bloques necesito?"

    - Para escribir por el puerto serie: **Avanzado → Serie → serie escribir línea**.
    - Para pegar textos y números en una sola línea: **Avanzado → Texto → unir**. Pulsa el **+** del bloque para añadir más trozos.
    - Las llaves, las comillas, los dos puntos y las comas son **texto**: escríbelos dentro de los bloques de texto del **unir**, junto a los nombres. Por ejemplo, el primer trozo es `{"field1":` y el segundo es la hora.
    - Para la hora: mira el recuadro de arriba, *La hora real*. Aquí la llamamos `horaReal`.
    - Para la temperatura: **Entrada → temperatura (°C)**.
    - Para esperar: **Básico → pausa (ms)**. Recuerda que 1 segundo son 1000 milisegundos.

??? tip "Pista 2: ¿dónde guardo la presión y la humedad?"

    En **variables**. Crea una para la presión, otra para la humedad y otra para la batería. Dales un valor al principio, en el bloque **al iniciar**: por ejemplo 1013, 50 y 3.9.

??? tip "Pista 3: ¿cómo empiezo el bloque unir?"

    Así empieza. Cada trozo de texto termina justo antes de un número y el siguiente empieza con una coma:

    ```blocks
    let horaReal = 1798101720
    serial.writeLine('{"field1":' + horaReal + ',"field2":' + input.temperature() + ',"field3":' + 1013 + '}')
    ```

    Faltan la humedad y la batería: añade más trozos con el **+** y termina con `}`. Y cambia el `1013` por tu variable de la presión.

??? tip "Pista 4: ¿cómo hago que cambien?"

    Hay muchas formas. Aquí tienes dos ideas:

    - **Tú decides:** usa los **botones A y B** para subir y bajar la presión.
    - **La suerte decide:** en **Matemáticas** está el bloque **elegir al azar de ... a ...**. ¿Y si cada vez le sumas a la presión un número al azar pequeño, como de -1 a 1?

    ¿Se te ocurre otra?

!!! question "¿Te has atascado?"

    Si llevas un buen rato probando y no te sale, no pasa nada: mira las [soluciones del reto 1](soluciones.md#reto-1). Pero inténtalo de verdad antes. ¡Así es como se aprende!

## Paso 3: pruébalo

1. En el simulador aparecerá un botón **Mostrar consola**. Púlsalo para ver lo que escribe la micro:bit.
2. Espera 20 segundos. Debe aparecer una línea parecida a esta:

    ```json
    {"field1":1798101720,"field2":21,"field3":1013,"field4":50,"field5":3.9}
    ```

3. Mueve el **termómetro** del simulador. Si tu programa usa botones, púlsalos. Espera a la siguiente línea.

!!! tip "¿Es la hora correcta?"

    Mira el `field1` y compáralo con el timestamp de ahora en [unixtimestamp.com](https://www.unixtimestamp.com/), una web que enseña el timestamp Unix de este momento. Tienen que empezar por **las mismas cifras** y ser parecidos.

    **Es una comprobación aproximada.** El número de la web sigue subiendo cada segundo y el de tu medida es de cuando se midió, así que nunca serán iguales. Una diferencia de unos minutos es normal. Si es de horas, la hora de la micro:bit está mal puesta: mira las horas que va por delante de UTC.

### ¿Funciona el simulador?

- [ ] La hora, `"field1":`, sube con cada línea y se parece al timestamp de unixtimestamp.com.
- [ ] Al mover el termómetro, cambia el número que va detrás de `"field2":`.
- [ ] Los números de `"field3":` y `"field4":` cambian y tienen valores con sentido.
- [ ] La línea empieza por `{`, termina por `}` y ocupa una sola línea.
- [ ] Cada nombre está entre comillas y no hay espacios ni comas de más.

!!! warning "No cambies la forma de la línea"

    Esa línea es el **idioma** que usa la micro:bit para hablar con el programa del ordenador. Si te falta unas comillas, una coma o una llave, o cambias un nombre, el programa no la entenderá.

## Paso 4: prepara el panel de Grafana

Tu canal de ThingSpeak ya está listo desde la [etapa 0](etapa-0-thingspeak.md). Ahora falta **Grafana**, la web que convierte las medidas en gráficas bonitas para el móvil.

!!! note "🧑 Con un adulto"

    El adulto prepara el panel de **Grafana Cloud**. Cada gráfica lee las medidas del canal y elige su campo: la temperatura del campo 2, la presión del 3 y la humedad del 4.

## Paso 5: guarda las medidas en un archivo

1. Vuelve a poner en marcha el simulador y abre la consola.
2. Deja que escriba unas **10 líneas**. Tardará unos 3 minutos. Mientras tanto, mueve el termómetro (y pulsa los botones, si tu programa los usa): así, luego, las gráficas tendrán subidas y bajadas.
3. Encima de la consola hay un botón para **descargar** los datos, con una flecha hacia abajo. Púlsalo. Se guardará un archivo en tu carpeta **Descargas**.
4. Busca el archivo, cámbiale el nombre a `datos` y muévelo a tu carpeta `estacion`, la de la etapa 0.

!!! tip "Si no encuentras el botón de descargar"

    Selecciona con el ratón todas las líneas de la consola, cópialas (++ctrl+c++), pégalas en el **Bloc de notas** (++ctrl+v++) y guarda el archivo como `datos.txt` en la carpeta `estacion`.

## Paso 6: envía las medidas a ThingSpeak

El simulador no puede llegar a internet. Para subir sus medidas usarás el cartero de la etapa 0: el programa **`estacion-thingspeak.exe`**.

1. Abre tu carpeta `estacion` y haz doble clic en `estacion-thingspeak.exe`.
2. Rellena la ventana como en la [etapa 0](etapa-0-thingspeak.md#paso-4-envia-las-medidas-a-thingspeak): el **número del canal**, la **clave de escritura**, los campos como vienen y **20** segundos entre envíos. Hay dos diferencias:

    - Esta vez entra en la pestaña **Log**, no en **Fichero**. Un *log* es un fichero en el que un programa va apuntando lo que hace, una línea detrás de otra. Tu archivo `datos` es un log: tiene una medida en cada línea y no lleva corchetes.
    - Pulsa **Elegir fichero…** y elige tu archivo `datos`, no el `prueba.json`. Al elegirlo, el programa comprueba que está bien escrito.

    !!! tip "Si no ves tu archivo"

        En la ventana de elegir, abajo a la derecha, cambia **Ficheros de datos** por **Todos los ficheros**.

3. Pulsa **Empezar a enviar**. El programa irá subiendo las líneas, una cada 20 segundos, y te avisará por cada una:

    ```
    Entrada 6 subida: field1=1798101720, field2=21, field3=1013, field4=50, field5=3.9
    Entrada 7 subida: field1=1798101740, field2=22, field3=1012, field4=51, field5=3.9
    ...
    ```

    Los números de entrada siguen por donde se quedaron en la etapa 0: el canal es el mismo.

4. Cuando ponga **No quedan líneas por enviar**, es que ha subido todas. Debajo saldrá el resumen de los datos gastados. El programa se para solo y sale **Parado.** Puedes cerrar la ventana.

!!! note "🧑 Con un adulto"

    La clave se queda escrita en la ventana mientras está abierta. Cerradla al terminar y no hagáis capturas de pantalla con la clave a la vista.

!!! info "Si el archivo trae otras cosas"

    La consola de MakeCode a veces apunta la hora delante de cada línea. Si pasa, el programa no envía nada y te dice **Error: La línea N no está bien escrita**. Abre el fichero en el Bloc de notas y borra, en esa línea, todo lo que haya antes de `{` y después de `}`. Cada línea tiene que ser un solo objeto JSON completo.

## Paso 7: apunta cuántos datos gastas

Igual que en la etapa 0, el programa ha escrito el resumen de lo que han gastado los envíos. Apúntalo en la columna de la **etapa 1** de la [ficha de diseño](ficha-de-diseno.md), y comprueba que cada medida ha caído en su campo.

¿Gasta lo mismo cada mensaje del simulador que cada mensaje de la etapa 0? ¿Por qué crees que es así?

## ¿Lo has conseguido?

- [ ] El simulador escribe las líneas en JSON, con la forma `{"field1":..,"field2":..,"field3":..,"field4":..,"field5":..}`.
- [ ] Tienes el archivo de datos en la carpeta `estacion`.
- [ ] El programa ha escrito `Entrada ... subida` por cada línea.
- [ ] En ThingSpeak, las gráficas del canal tienen tus puntos. ¿Ves cómo suben y bajan tus medidas inventadas?
- [ ] En Grafana, al pulsar **Refresh**, aparecen tus medidas.
- [ ] Has apuntado en la ficha de diseño el consumo de datos de la etapa 1.
