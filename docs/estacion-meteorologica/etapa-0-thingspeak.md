# Etapa 0: prepara ThingSpeak

Antes de programar la micro:bit, vas a preparar el sitio de internet donde se guardarán las medidas: tu **canal de ThingSpeak**. Y lo vas a probar enviándole unas medidas que escribirás tú a mano.

Así, cuando lleguen las medidas de verdad, ya sabrás que el canal funciona. Si algo falla más adelante, el problema no estará aquí.

En esta etapa **no necesitas la micro:bit**. Solo el ordenador.

🎬 ¿Prefieres verlo primero? Busca el vídeo de esta etapa en el [canal de Roby](https://www.youtube.com/@robotica-o7h){ target=_blank }, el robot cartero.

## Paso 1: crea el canal de ThingSpeak

**ThingSpeak** es la web donde se guardarán las medidas. Cada estación tiene su propio **canal**, que es como un cajón con compartimentos, uno para cada medida. Los compartimentos se llaman **campos** (*fields*, en inglés).

!!! note "🧑 Con un adulto"

    El adulto crea una cuenta gratuita en [ThingSpeak](https://thingspeak.com). Luego, en **Channels → New Channel**, crea un canal con estos cinco campos:

    | Campo | Nombre |
    |---|---|
    | Field 1 | Tiempo |
    | Field 2 | Temperatura |
    | Field 3 | Presión |
    | Field 4 | Humedad |
    | Field 5 | Batería |

    Para tener los cinco, marca las casillas de **Field 1** a **Field 5**. Al final de la página, pulsa **Save Channel**.

    En la pestaña **API Keys** del canal está la **Write API Key**, la clave de escritura. Es la clave secreta de la que hablan las reglas de oro: con ella, el programa puede escribir en el canal. Apuntadla en un sitio seguro.

    Apuntad también el **Channel ID**, el número del canal. Sale arriba, en la página del canal. Ese número no es secreto.

## Paso 2: descarga el programa que envía los datos

Para subir las medidas hay un programa que se llama **`estacion-thingspeak.exe`**. Funciona como un **cartero**: lee tus medidas de un archivo y las lleva a ThingSpeak, una a una.

1. Crea una carpeta nueva que se llame `estacion`, por ejemplo en el Escritorio. Ahí guardarás todo lo de la estación.
2. Descarga el programa: [estacion-thingspeak.exe](https://github.com/cenieto/microbit-projects-tools/releases/latest/download/estacion-thingspeak.exe). Si no se descarga, entra en la [página de descargas](https://github.com/cenieto/microbit-projects-tools/releases/latest) y elige `estacion-thingspeak.exe`.
3. Espera a que termine la descarga.
4. Guárdalo en tu carpeta `estacion`.

!!! note "🧑 Con un adulto"

    Es un programa descargado de internet, así que Windows o el antivirus pueden avisar antes de abrirlo. Si sale **Windows protegió su PC**, el adulto comprueba que el programa viene de la página de arriba y decide si pulsa **Más información → Ejecutar de todas formas**.

## Paso 3: escribe un archivo de medidas de prueba

Vas a inventarte unas medidas y a escribirlas en un archivo. Cada línea lleva cinco datos: la **hora real** a la que se hizo la medida, como un **timestamp Unix**: los segundos que han pasado desde el 1 de enero de 1970 a las 00:00 en UTC (la hora del meridiano de Greenwich). Por ejemplo, `1798101720` es el 24 de diciembre de 2026 a las 08:42:00 UTC, que son las 09:42:00 en Francia o en España en invierno y cuatro medidas (temperatura, presión, humedad y batería). Las medidas se escriben en **JSON**.

### La hora en esta etapa { #la-hora }

Aquí no hay micro:bit, así que la hora la pones **tú, a mano**. En el ejemplo de abajo ya está escrita. Si quieres poner la de ahora:

1. Entra en [unixtimestamp.com](https://www.unixtimestamp.com/) y copia el número que enseña: es el timestamp de este momento.
2. Ponlo en el `field1` de la primera línea.
3. En cada línea siguiente, suma **20**: son 20 segundos más.

!!! info "¿Qué es JSON?"

    **JSON** es una forma de escribir datos que entienden casi todos los programas del mundo. Cada medida tiene un **nombre** entre comillas, dos puntos `:` y su **valor**. Las medidas se separan con comas `,` y todo va entre llaves `{ }`:

    ```json
    {"field1":1798101720,"field2":20,"field3":1013,"field4":50,"field5":3.9}
    ```

    Los nombres de las medidas son **el nombre del campo de ThingSpeak** al que va cada una: `field1` va al Field 1 (la hora real de la medición), `field2` al Field 2 (la temperatura), `field3` al Field 3 (la presión), `field4` al Field 4 (la humedad) y `field5` al Field 5 (la batería). **La hora la escribe la micro:bit en la línea**, como las demás medidas: el programa no añade nada. Así la micro:bit habla siempre igual en todas las etapas. Y los decimales se escriben con punto, no con coma: `3.9`.

    Si hay varias medidas, se pone **cada una en su línea**, una debajo de otra. Entre una línea y otra no va ninguna coma.

1. Abre el **Bloc de notas** de Windows.
2. Copia este texto y pégalo:

    ```json
    {"field1":1798101720,"field2":20,"field3":1013,"field4":50,"field5":3.9}
    {"field1":1798101740,"field2":21,"field3":1012,"field4":55,"field5":3.9}
    {"field1":1798101760,"field2":23,"field3":1010,"field4":60,"field5":3.9}
    {"field1":1798101780,"field2":22,"field3":1008,"field4":70,"field5":3.9}
    {"field1":1798101800,"field2":19,"field3":1009,"field4":80,"field5":3.9}
    ```

3. Cambia algunos números por los que tú quieras. Cada línea es una medida de la estación: ¿qué tiempo está haciendo en tu estación de mentira? ¿Va a llover?
4. Pon el cursor al final de la última línea y pulsa **Intro**. Así el programa sabe que esa línea está terminada.
5. Guárdalo en **Archivo → Guardar como**:
    - Busca tu carpeta `estacion`.
    - En **Nombre**, escribe `prueba.txt`.
    - Pulsa **Guardar**.

!!! tip "Si no te sale"

    Si te cuesta escribirlo, puedes [descargar el archivo de prueba](prueba.txt){ download="prueba.txt" } y guardarlo en tu carpeta `estacion`. Pero inténtalo antes: ¡en la etapa 1 tu micro:bit escribirá líneas como estas!

!!! warning "Cada medida, en su línea"

    Cada línea empieza por `{` y termina por `}`, sin nada antes ni después. Y al final de **todas** las líneas, también de la última, hay que pulsar **Intro**. Si hay un error, el programa no envía nada y te dice en qué línea está.

## Paso 4: envía las medidas a ThingSpeak

1. Abre tu carpeta `estacion` y haz doble clic en `estacion-thingspeak.exe`. Se abrirá la ventana del programa.
2. Rellénala de arriba abajo:

    | En la ventana | Qué pones |
    |---|---|
    | **1. Número del canal** | El **Channel ID** de tu canal |
    | **1. Clave de escritura** | La **Write API Key** del canal. Pulsa **Ver** si quieres comprobar que está bien escrita |
    | Pestaña **Fichero** → **Segundos entre envíos** | Déjalo en **20** |
    | Pestaña **Fichero** → **Fichero de datos** | Pulsa **Elegir fichero…** y elige tu `prueba.txt` |

    La pestaña **Fichero** sirve para archivos que ya están terminados, como `prueba.txt`. La pestaña **USB** la usarás en la etapa 2.

3. Al elegir el fichero, el programa **comprueba que está bien escrito**. Si todo va bien, escribe abajo:

    ```
    El fichero está bien: 5 líneas con datos.
    ```

    Si no, te dice en rojo qué línea tiene el error, para que lo arregles en el Bloc de notas y lo elijas otra vez.

4. Pulsa **Empezar a enviar**. El programa enviará una línea cada 20 segundos, **sin cambiar tu fichero**: va leyéndolo de arriba abajo. Mientras lo envía, tú tampoco puedes cambiarlo: el programa lo tiene cogido. Por cada envío te dice qué ha enviado, cómo ha contestado ThingSpeak (`HTTPS 200` quiere decir que todo ha ido bien) y cuántos datos ha gastado:

    ```
    Entrada 1 subida: field1=1798101720, field2=20, field3=1013, field4=50, field5=3.9 (HTTPS 200; este mensaje ha gastado ...)
    Entrada 2 subida: field1=1798101740, field2=21, field3=1012, field4=55, field5=3.9 (HTTPS 200; ...)
    ...
    ```

5. Cuando ponga **No quedan líneas por enviar**, es que ha enviado todas. Verás debajo el resumen de los datos que ha gastado (lo usarás en el paso 6). El programa se para solo y sale **Parado.**: los botones **Empezar a enviar** vuelven a estar activos. Puedes cerrar la ventana.

!!! note "🧑 Con un adulto"

    La clave se queda escrita en la ventana mientras está abierta. Cerradla al terminar y no hagáis capturas de pantalla con la clave a la vista.

!!! info "¿Por qué tarda tanto?"

    ThingSpeak gratis solo deja subir un dato **cada 15 segundos**. Si se manda más rápido, **tira los datos sin avisar**. Por eso el programa espera 20 segundos entre una línea y la siguiente, y no te deja poner menos de 15. Con 5 líneas, tardará un minuto y medio.

!!! tip "Si sale un mensaje en rojo"

    - **ThingSpeak no ha guardado los datos. Revisa la clave de escritura:** la clave está mal copiada, o es la *Read API Key* en vez de la *Write API Key*.
    - **No puedo conectar con ThingSpeak. ¿Hay internet?:** comprueba que el ordenador tiene internet.
    - **La línea ..., la última, no está terminada:** abre el archivo en el Bloc de notas, pulsa **Intro** al final de la última línea, guárdalo y vuelve a elegirlo.
    - **No puedo abrir el fichero: puede que otro programa lo esté usando:** cierra los otros programas que tengan abierto el archivo y vuelve a intentarlo.
    - **Error: La línea ... no está bien escrita:** esa línea tiene un error. Ábrela en el Bloc de notas y busca la coma, la comilla o la llave que falta, o las que sobran (comillas repetidas, una coma al final...). Arréglala, vuelve a elegir el fichero y pulsa **Empezar a enviar**: mientras el archivo esté mal, el programa no envía nada.

## Paso 5: mira tus medidas en ThingSpeak

1. Entra en ThingSpeak, abre tu canal y ve a la pestaña **Private View**.
2. Verás una gráfica por cada campo. Las de **Temperatura**, **Presión**, **Humedad** y **Batería** tienen que tener 5 puntos, los de tu archivo.

La gráfica de **Tiempo** enseña la hora de cada medida como un número muy largo, como `1798101720`: son los números de `field1` de tu archivo, y suben de 20 en 20 porque tus medidas van separadas 20 segundos.

### ¿Cada medida ha caído en su campo?

Esto es muy importante: si una medida cae en el campo equivocado, la gráfica de la temperatura podría enseñarte la humedad. Compruébalo con la **última línea** de tu archivo:

1. Mira los valores de esa línea en `prueba.txt`.
2. Pasa el ratón por el último punto de cada gráfica de ThingSpeak y mira su valor.
3. Apúntalos en el apartado 4 de la [ficha de diseño](ficha-de-diseno.md). ¿Coincide cada uno con el de su medida?

## Paso 6: mide cuántos datos gastas

Para guardar las medidas en ThingSpeak, el programa las tiene que mandar por internet, y **eso gasta datos**. Más adelante la estación estará en el huerto, sin wifi, y usará la **red de móviles**. Esa red se paga **por los datos que se gastan**, así que hay que saber cuántos son.

Al enviar la última línea, el programa escribió un resumen parecido a este:

```
Mensajes enviados: 5.
Consumo total para enviarlos: 0,0250 MB (25,00 KB).
Consumo medio por mensaje: 5,00 KB.
Consumo al día, enviando un mensaje cada 20 segundos: 21,60 MB.
```

(Los números de aquí son de ejemplo: los tuyos serán distintos.)

El programa cuenta **todo** lo que viaja, también el saludo con el que se abre cada conexión segura (el *handshake*), porque la tarifa también lo cobra.

!!! info "¿Por qué gasta tantos KB un mensaje tan pequeño?"

    Tu medida son unas pocas letras. Pero antes de mandarlas, el ordenador y ThingSpeak tienen que **saludarse y ponerse de acuerdo en un código secreto**, para que nadie pueda leer el mensaje. Ese saludo gasta más datos que las medidas.

## Paso 7: apunta y haz las cuentas

Abre la [ficha de diseño](ficha-de-diseno.md) y:

1. Apunta el **mapeo de los campos** y el **número de tu canal**.
2. Apunta el **consumo medio por mensaje** y el resto del resumen, en la columna de la etapa 0.
3. Calcula cuántos datos gastaría tu estación en **un día y en 30 días**, si mandase **un mensaje cada minuto** y si mandase **un mensaje cada hora**.

## 🧪 Experimento: rompe una línea

¿Qué pasa si una medida no está bien escrita en JSON? ¡Compruébalo!

1. Abre `prueba.txt` en el Bloc de notas y añade al final una línea con un error. Por ejemplo, sin las comillas de `field4`:

    ```json
    {"field1":1798101720,"field2":20,"field3":1013,field4:50,"field5":3.9}
    ```

    Pulsa **Intro** al final de esa línea y guarda el archivo.

2. Elige el fichero otra vez en el programa. ¿Qué te dice nada más elegirlo? Pulsa **Empezar a enviar** y mira qué hace. ¿Ha llegado algo a ThingSpeak? Después arregla la línea y comprueba que ya funciona.

Así de exigentes son los ordenadores: si falta una comilla, ya no entienden nada. Acuérdate en la etapa 1, cuando tu micro:bit escriba sus propias líneas.

## ¿Lo has conseguido?

- [ ] Tienes un canal de ThingSpeak con los cinco campos, y tenéis apuntadas la **Write API Key** y el **Channel ID**.
- [ ] Tienes `estacion-thingspeak.exe` y `prueba.txt` en tu carpeta `estacion`.
- [ ] El programa ha escrito `Entrada ... subida` por cada línea.
- [ ] En ThingSpeak, las gráficas del canal tienen tus puntos.
- [ ] Has comprobado que cada medida ha caído en su campo.
- [ ] Has apuntado en la ficha de diseño el consumo medio por mensaje y el de un día y 30 días, para un mensaje al minuto y uno a la hora.

¡Ya tienes dónde guardar las medidas! Ahora toca que las mida una micro:bit: [sigue con la etapa 1](etapa-1-simulador.md).
