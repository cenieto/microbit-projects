# Etapa 2: tu primer sensor de verdad

Ahora la micro:bit va a medir el aire de verdad con el sensor **BME280**. La micro:bit estará conectada al ordenador por el cable USB, y el programa `estacion-thingspeak.exe` de las etapas anteriores leerá las medidas por el cable y las subirá a ThingSpeak al momento.

## Qué necesitas

- [ ] La micro:bit V2
- [ ] La placa de expansión Keyestudio
- [ ] El sensor BME280
- [ ] 4 cables Dupont hembra-hembra
- [ ] El cable USB de la micro:bit (uno **de datos**, no solo de carga)

Además, de la etapa 1 necesitas:

- [ ] La **clave de escritura** de tu canal de ThingSpeak
- [ ] El **número del canal** y el programa `estacion-thingspeak.exe` en tu carpeta `estacion`

## Paso 1: conecta el sensor

!!! danger "Con la micro:bit desenchufada"

    Quita el cable USB antes de conectar nada.

1. Pincha la micro:bit en la placa Keyestudio.
2. Conecta el sensor con los cuatro cables. Fíjate bien en las letras que hay escritas en el sensor y en la placa:

    | Patilla del sensor | Patilla de la placa | Para qué sirve |
    |---|---|---|
    | **VCC** o **3V** | **3V** | Le da energía |
    | **GND** | **GND** | El "menos" de la energía |
    | **SDA** | **P20** | Por aquí viajan los datos |
    | **SCL** | **P19** | Marca el ritmo, como un metrónomo |

!!! tip "Mira las letras de la placa"

    Las letras impresas en la placa se llaman **serigrafía**. Si tu placa Keyestudio pone **SDA** y **SCL** en otro sitio, haz caso a la placa.

3. Pide al adulto que revise los cables antes de enchufar.

## Paso 2: cambia el programa

1. Abre tu proyecto `estacion` en MakeCode.
2. Pulsa **Extensiones** (está en la lista de bloques, abajo), busca `BME280` y añádela.
3. Aparecerá una categoría nueva de bloques. En ella hay bloques para leer la **presión** y la **humedad**.
4. Ahora cambia los números inventados por los de verdad. La línea que escribe la micro:bit **no cambia**: tiene los mismos nombres y el mismo orden que en la etapa 1, para que cada medida caiga en el mismo campo de ThingSpeak. Eso incluye la hora real de `field1`, pero ahora se consigue de otra manera: mira el recuadro de abajo.
    - Donde ponía la variable de **presión**, pon el bloque de presión del BME280.
    - Donde ponía la variable de **humedad**, pon el bloque de humedad del BME280.
    - Si la extensión tiene bloque de temperatura, úsalo también: es más preciso que el termómetro de la micro:bit.
    - La **batería** se queda en `3.9` de momento. La medirás de verdad en la etapa 5.
5. Deja la pausa en **20 segundos** para las pruebas. Cuando todo funcione, cámbiala a **15 minutos**, que son `900000` milisegundos.

!!! info "La hora real: ahora la pones tú"

    El bloque **hora real** de la etapa 1 solo funciona en el simulador: en la micro:bit de verdad vale `0`. La micro:bit no puede mirar el reloj del ordenador, así que hay que ponerla en hora:

    1. Pulsa **Extensiones**, busca `timeanddate` y añádela.
    2. En **al iniciar**, pon la fecha y la hora de tu reloj con los bloques **set date** y **set 24 hour time**. Descarga el programa justo después: así la micro:bit arranca con tu hora.
    3. Dentro de **para siempre**, usa **numeric time**: te da la hora, los minutos, los segundos, el mes, el día y el año.
    4. Con esos seis números, la función `buildUnixTimestampInSeconds` calcula el timestamp Unix. Pon su resultado donde estaba el bloque **hora real**. Le dices cuántas horas va tu hora por delante de UTC (`hoursAheadOfUtc`): **1** en invierno y **2** en verano en España o Francia.

    Para tener la función, cambia a **JavaScript**, pégala al final del programa y vuelve a **Bloques**:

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

    !!! warning "Cada vez que enciendes, hay que poner la hora"

        La micro:bit se olvida de la hora cuando se apaga. Cuando la desenchufas y la vuelves a enchufar, empieza otra vez con la hora que escribiste en **al iniciar**, y `field1` se queda atrasado. **Cada vez que la enciendas**, cambia la fecha y la hora de **al iniciar** por las de ahora y pulsa **Descargar** otra vez. Las micro:bit con una pila de reloj no se olvidan: la tendrás en la [etapa 3](etapa-3-wifi.md).

!!! tip "Si no encuentras un bloque"

    Cada extensión llama a sus bloques de una forma un poco distinta. Busca en su categoría los que digan *pressure* (presión) y *humidity* (humedad).

## Paso 3: pasa el programa a la micro:bit

1. Conecta la micro:bit al ordenador con el cable USB.
2. En MakeCode pulsa **Descargar**. La micro:bit parpadeará un poco mientras recibe el programa.

## Paso 4: busca el puerto de la micro:bit

El ordenador le da un nombre al cable de la micro:bit, que se llama **puerto**. En Windows es la palabra `COM` y un número, por ejemplo `COM3`. El programa necesita saber cuál es el tuyo para leer las medidas.

### Con el programa

1. **Enchufa la micro:bit** al ordenador con el cable USB. Espera a que se encienda.
2. Abre `estacion-thingspeak.exe` y entra en la pestaña **USB**.
3. Pulsa **Buscar puertos**. El programa reconoce la micro:bit por sus números de identificación USB y la deja elegida en **Puerto de la micro:bit**, con este aspecto:

    ```
    COM3 (micro:bit)
    ```

    Y escribe abajo: `La micro:bit está en COM3.` Apunta el nombre de tu puerto en la libreta.

4. Si no la encuentra, mira qué dice:

    | Lo que dice | Qué hacer |
    |---|---|
    | **No veo la micro:bit** | Comprueba que está enchufada y que la luz de detrás está encendida. Prueba con **otro cable**: algunos cables solo cargan y no pasan datos. Después, pulsa **Buscar puertos** otra vez |
    | **Hay varias micro:bit enchufadas** | Desenchufa las que no uses y pulsa **Buscar puertos** |

!!! info "¿Cómo sabe cuál es la micro:bit?"

    Todos los aparatos USB llevan dos números de identificación, como un carnet. El de la micro:bit es `0D28:0204`. El programa mira el carnet de cada puerto del ordenador y se queda con el que lo lleva.

### Sin el programa: el Administrador de dispositivos

Si prefieres comprobarlo tú mismo, o el programa no la encuentra:

1. Haz clic derecho en el botón de **Inicio** de Windows y elige **Administrador de dispositivos**.
2. Abre la sección **Puertos (COM y LPT)**.
3. Desenchufa la micro:bit y mira qué puerto desaparece. Vuelve a enchufarla y mira cuál aparece. ¡Ese es el tuyo! Suele llamarse **mbed Serial Port** o **Dispositivo de serie USB**. Como la has desenchufado, [pon la hora de nuevo](#paso-2-cambia-el-programa).
4. Escribe ese nombre (`COM3`, por ejemplo) en **Puerto de la micro:bit**.

!!! note "🧑 Con un adulto: si no sale ningún puerto"

    Si al enchufar la micro:bit no aparece ningún puerto nuevo, el adulto prueba con otro cable de datos y otro puerto USB del ordenador. Si sigue sin salir, comprueba que la micro:bit tiene el programa (debe parpadear al descargarlo) y que Windows está actualizado: el controlador se instala solo.

## Paso 5: haz el puente con el ordenador

Ahora el programa no lee un archivo, sino **el cable**: cada vez que la micro:bit escribe una línea, el programa la sube a ThingSpeak. Por eso se dice que hace de **puente**.

1. **Cierra MakeCode** en el navegador. Si lo dejas abierto, se queda con el cable y el programa no podrá leerlo.
2. Abre tu carpeta `estacion` y haz doble clic en `estacion-thingspeak.exe`.
3. Rellena el **número del canal**, la **clave de escritura** y deja los campos como vienen, igual que en la [etapa 0](etapa-0-thingspeak.md#paso-4-envia-las-medidas-a-thingspeak).
4. Abre la pestaña **USB**. En **Puerto de la micro:bit**, pulsa **Buscar puertos**: debería salir `COM3 (micro:bit)`, con el número que apuntaste en el paso 4.
5. Pulsa **Empezar a enviar**. Cada segundo, el programa mira el cable, **coge todo lo que ha llegado y se queda solo con la última línea**. Si no ha llegado nada, no envía nada. Cada vez que sube una medida, escribe:

    ```
    Entrada 1 subida: field1=1798101720, field2=22.5, field3=1013, field4=48, field5=3.9 (HTTPS 200; este mensaje ha gastado ...)
    ```

    Y debajo, cuánto gasta cada mensaje, la **media**, el **total** y lo que gastarías **al día** a ese ritmo.
6. Para pararlo, pulsa **Parar**.

!!! note "🧑 Con un adulto: la prueba de un día"

    Para la prueba de un día entero, el ordenador tiene que estar encendido todo el tiempo. Quitad la suspensión en **Configuración → Sistema → Inicio/apagado y suspensión**, o el ordenador se dormirá y dejará de enviar.

!!! tip "Si sale un error con el puerto"

    - Comprueba que has elegido el puerto correcto: pulsa **Buscar puertos** otra vez.
    - Comprueba que MakeCode está cerrado.
    - Desenchufa la micro:bit, vuelve a enchufarla, pulsa **Buscar puertos** y prueba otra vez. Después [pon la hora de nuevo](#paso-2-cambia-el-programa): la micro:bit la ha olvidado.

## Paso 6: comprueba los campos y apunta los consumos

1. En ThingSpeak, abre la pestaña **Private View** y mira que cada medida ha caído en **su** campo: la temperatura en **Temperatura**, la presión en **Presión** y la humedad en **Humedad**. Apúntalo en el apartado 4 de la [ficha de diseño](ficha-de-diseno.md).
2. Deja el programa enviando un rato y apunta en la ficha, en la columna de la **etapa 2**, el consumo medio por mensaje.
3. Con ese consumo, vuelve a calcular los datos que gastarías en **30 días** para los **mismos ritmos de la etapa 0**: un mensaje cada minuto y un mensaje cada hora. ¿Se parecen a los de la etapa 0?

!!! tip "¿Es la hora correcta?"

    Mira el `field1` y compáralo con el timestamp de ahora en [unixtimestamp.com](https://www.unixtimestamp.com/), una web que enseña el timestamp Unix de este momento. Tienen que empezar por **las mismas cifras** y ser parecidos.

    **Es una comprobación aproximada.** El número de la web sigue subiendo cada segundo y el de tu medida es de cuando se midió, así que nunca serán iguales. Una diferencia de unos minutos es normal. Si es mayor, la hora de la micro:bit está mal: ponla otra vez y mira también las horas que va por delante de UTC.

## ¿Lo has conseguido?

- [ ] En la ventana sale `Entrada 1 subida`, luego `Entrada 2 subida`...
- [ ] En ThingSpeak, cada gráfica del canal recibe un punto nuevo.
- [ ] En Grafana, al pulsar **Refresh**, aparecen tus medidas.
- [ ] Sopla con cuidado cerca del sensor: la humedad debería subir un poco.
- [ ] Cada medida cae en su campo.
- [ ] El Field 1 se parece al timestamp de unixtimestamp.com (sabes que la comprobación es aproximada).
- [ ] Has apuntado en la ficha los consumos de 30 días, para un mensaje al minuto y uno a la hora.

!!! info "¿Por qué no se sube cada segundo?"

    ThingSpeak gratis solo deja subir un dato **cada 15 segundos**. Si mandas más rápido, **tira los datos sin avisar**. Por eso la micro:bit manda una línea cada 20 segundos en las pruebas y cada 15 minutos cuando ya funciona. El programa mira el cable cada segundo, pero solo sube lo que llega.
