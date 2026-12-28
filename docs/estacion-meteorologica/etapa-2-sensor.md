# Etapa 2: tu primer sensor de verdad

Ahora la micro:bit va a medir el aire de verdad con el sensor **BME280**: mide la **temperatura**, la **presión** y la **humedad**. La micro:bit estará conectada al ordenador por el cable USB, y el programa `estacion-thingspeak.exe` de las etapas anteriores leerá las medidas por el cable y las subirá a ThingSpeak al momento.

🎬 ¿Prefieres verlo primero? Busca el vídeo de esta etapa en el [canal de Roby](https://www.youtube.com/@robotica-o7h){ target=_blank }, el robot cartero.

## Qué necesitas

- [ ] La micro:bit V2
- [ ] La placa de expansión Keyestudio
- [ ] El sensor BME280 (el que tiene cuatro patillas: VIN, GND, SCL y SDA)
- [ ] 4 cables Dupont hembra-hembra: uno **rojo**, uno **negro**, uno **amarillo** y uno **azul**
- [ ] El cable USB de la micro:bit (uno **de datos**, no solo de carga)

Además, de la etapa 1 necesitas:

- [ ] La **clave de escritura** de tu canal de ThingSpeak
- [ ] El **número del canal** y el programa `estacion-thingspeak.exe` en tu carpeta `estacion`

## Paso 1: conecta el sensor

!!! danger "Con la micro:bit desenchufada"

    Quita el cable USB antes de conectar nada.

1. Pincha la micro:bit en la placa Keyestudio.
2. Busca en la placa el puente **V2** (una pieza pequeña de plástico que une dos patillas) y ponlo en **3V3**. La placa puede dar 3,3 o 5 voltios por el pin V2, y el sensor y la micro:bit trabajan a 3,3.
3. Busca en la placa el bloque de cuatro pines que pone **IIC**. Sus pines se llaman **G**, **V2**, **19** y **20**.
4. Une cada patilla del sensor con su pareja de la placa. Mira las letras, no el orden, y usa **los mismos colores que el dibujo**: así es mucho más fácil comprobarlo.

    ![El sensor en el bloque IIC de la placa Keyestudio: VIN a V2 con cable rojo, GND a G con cable negro, SCL a 19 con cable amarillo y SDA a 20 con cable azul](imagenes/etapa-2-sensor-keyestudio.svg)

    | Color del cable | Patilla del sensor | Pin de la placa (bloque IIC) | Para qué sirve |
    |---|---|---|---|
    | 🔴 Rojo | **VIN** | **V2** | Le da energía |
    | ⚫ Negro | **GND** | **G** | El "menos" de la energía |
    | 🟡 Amarillo | **SCL** | **19** | Marca el ritmo, como un metrónomo |
    | 🔵 Azul | **SDA** | **20** | Por aquí viajan los datos |

!!! danger "Rojo y negro: el error que rompe cosas"

    Los cables de la **energía** (VIN, rojo) y de **GND** (negro) son los más importantes:

    - **No los cambies de sitio.** Si VIN va a GND y GND a la energía, el sensor se puede quemar al enchufar.
    - **No dejes que se toquen**, ni los unas entre ellos. Eso se llama **cortocircuito**, y puede romper la placa, la micro:bit o el puerto USB del ordenador.

    Si algo se calienta o huele raro, **desenchufa enseguida** y avisa al adulto.

Si cambias **SCL** y **SDA** (amarillo y azul), no se rompe nada, pero el sensor no contesta.

!!! note "🧑 Con un adulto: la revisión"

    Antes de enchufar, el adulto revisa los cuatro cables, uno por uno, comparando los colores con el dibujo. Empieza por el **rojo** y el **negro**. Comprueba también que el puente **V2** está en **3V3**.

!!! info "¿Tu sensor es un BME280 o un BMP280?"

    Se parecen mucho, y muchas placas llevan impresos los dos nombres. El **BME280** mide la **humedad**; el **BMP280** no.

    Lo sabrás cuando lleguen las medidas: **echa el aliento** cerca del sensor. Si la humedad sube y luego baja, es un BME280. Si no se mueve, o siempre sale 0 o 100, seguramente es un BMP280. La temperatura y la presión funcionan igual, pero la humedad la tendrás que inventar, como en la etapa 1.

## Paso 2: cambia el programa

1. Abre tu proyecto `estacion` en MakeCode.
2. Pulsa **Extensiones** (está en la lista de bloques, abajo), busca `BME280` y añádela.
3. Aparece una categoría nueva, **BME280**. Tiene tres bloques que necesitas: **temperature** (temperatura), **pressure** (presión) y **humidity** (humedad).
4. Ahora cambia los números inventados por los de verdad. La línea que escribe la micro:bit **no cambia**: tiene los mismos nombres y el mismo orden que en la etapa 1, para que cada medida caiga en el mismo campo de ThingSpeak.
    - **Temperatura:** donde ponía **temperatura (°C)** de la micro:bit, pon **temperature** y elige **C** (grados centígrados).
    - **Presión:** donde ponía la variable, pon **pressure** y elige **hPa** (hectopascales). Si dejas **Pa**, saldrá un número cien veces más grande: `101300` en lugar de `1013`.
    - **Humedad:** donde ponía la variable, pon **humidity**. Ya es un tanto por ciento.
    - **Batería:** se queda en `3.9` de momento. La medirás de verdad en la etapa 5.
    - **Hora:** deja el bloque **hora real** donde está y añade **poner en hora por el cable USB**. Lo explica [el apartado de abajo](#la-hora).
5. Deja la pausa en **20 segundos** para las pruebas. Cuando todo funcione, cámbiala a **15 minutos**, que son `900000` milisegundos.

??? tip "¿No te sale? El programa entero"

    Inténtalo tú primero. Si te atascas, compáralo con el de las [soluciones](soluciones.md#etapa-2).

### La hora en esta etapa { #la-hora }

La micro:bit de verdad **no sabe qué hora es** cuando la enciendes. Alguien se lo tiene que decir. En esta etapa está unida al ordenador por el cable USB, así que se lo pregunta a él:

1. Abre **Hora de internet** en la lista de bloques.
2. Arrastra **poner en hora por el cable USB** dentro de **al iniciar**.
3. Deja el bloque **hora real** donde estaba, detrás de `"field1":`.

El ordenador solo contesta si el programa `estacion-thingspeak.exe` está enviando. En las etapas siguientes, sin ordenador, la micro:bit le preguntará la hora a **internet**.

**¿No tienes Hora de internet?** Añade la extensión como en la [etapa 1](etapa-1-simulador.md#la-hora).

## Paso 3: pasa el programa a la micro:bit

1. Conecta la micro:bit al ordenador con el cable USB.
2. En MakeCode pulsa **Descargar**. La micro:bit parpadeará un poco mientras recibe el programa.
3. En las luces aparece el dibujo de un **reloj**. ¡Va bien! La micro:bit está esperando a que le digan la hora. Lo harás en el paso 5.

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
3. Desenchufa la micro:bit y mira qué puerto desaparece. Vuelve a enchufarla y mira cuál aparece. ¡Ese es el tuyo! Suele llamarse **mbed Serial Port** o **Dispositivo de serie USB**.
4. Escribe ese nombre (`COM3`, por ejemplo) en **Puerto de la micro:bit**.

!!! note "🧑 Con un adulto: si no sale ningún puerto"

    Si al enchufar la micro:bit no aparece ningún puerto nuevo, el adulto prueba con otro cable de datos y otro puerto USB del ordenador. Si sigue sin salir, comprueba que la micro:bit tiene el programa (debe parpadear al descargarlo) y que Windows está actualizado: el controlador se instala solo.

## Paso 5: haz el puente con el ordenador

Ahora el programa no lee un archivo, sino **el cable**: cada vez que la micro:bit escribe una línea, el programa la sube a ThingSpeak. Por eso se dice que hace de **puente**.

1. **Cierra MakeCode** en el navegador. Si lo dejas abierto, se queda con el cable y el programa no podrá leerlo.
2. Abre tu carpeta `estacion` y haz doble clic en `estacion-thingspeak.exe`.
3. Rellena el **número del canal**, la **clave de escritura** y deja los campos como vienen, igual que en la [etapa 0](etapa-0-thingspeak.md#paso-4-envia-las-medidas-a-thingspeak).
4. Abre la pestaña **USB**. En **Puerto de la micro:bit**, pulsa **Buscar puertos**: debería salir `COM3 (micro:bit)`, con el número que apuntaste en el paso 4.
5. Pulsa **Empezar a enviar**. Lo primero que hace el programa es **decirle la hora a la micro:bit** por el cable. El dibujo del reloj cambia a un **✔**: ¡ya está en hora!
6. Ahora empiezan los envíos. Cada segundo, el programa mira el cable, **coge todo lo que ha llegado y se queda solo con la última línea**. Si no ha llegado nada, no envía nada. Cada vez que sube una medida, escribe:

    ```
    Entrada 1 subida: field1=1798101720, field2=22, field3=1013, field4=50, field5=3.9 (HTTPS 200; este mensaje ha gastado ...)
    ```

    Y debajo, cuánto gasta cada mensaje, la **media**, el **total** y lo que gastarías **al día** a ese ritmo.
7. Para pararlo, pulsa **Parar**.

### Cada vez que enciendas la micro:bit, ponla en hora

Si desenchufas la micro:bit o pulsas su botón de reinicio, se le olvida la hora. Al encenderla otra vez:

1. **Enchúfala** al ordenador. Sale el dibujo del **reloj**.
2. Comprueba que **MakeCode está cerrado**.
3. En la pestaña **USB** del programa, pulsa **Empezar a enviar**. Si ya estaba enviando, no toques nada: le dice la hora él solo.
4. Espera al **✔**. Hasta entonces, la micro:bit no manda ninguna medida, así que nunca llegará una con la hora mal.

!!! tip "Si el reloj no se va"

    La micro:bit no ha recibido la hora. Mira estas tres cosas:

    - Necesitas la versión **0.1.3** del programa o una más nueva: las anteriores no dicen la hora. [Descárgalo otra vez](https://github.com/cenieto/microbit-projects-tools/releases/latest) y cambia el de tu carpeta `estacion`.
    - MakeCode tiene que estar cerrado.
    - El puerto tiene que ser el de la micro:bit: pulsa **Parar**, **Buscar puertos** y **Empezar a enviar**.

!!! note "🧑 Con un adulto: la prueba de un día"

    Para la prueba de un día entero, el ordenador tiene que estar encendido todo el tiempo. Quitad la suspensión en **Configuración → Sistema → Inicio/apagado y suspensión**, o el ordenador se dormirá y dejará de enviar.

!!! tip "Si sale un error con el puerto"

    - Comprueba que has elegido el puerto correcto: pulsa **Buscar puertos** otra vez.
    - Comprueba que MakeCode está cerrado.
    - Desenchufa la micro:bit, vuelve a enchufarla, pulsa **Buscar puertos** y prueba otra vez.

## Paso 6: comprueba los campos y apunta los consumos

1. En ThingSpeak, abre la pestaña **Private View** y mira que cada medida ha caído en **su** campo: la temperatura en **Temperatura**, la presión en **Presión** y la humedad en **Humedad**. Apúntalo en el apartado 4 de la [ficha de diseño](ficha-de-diseno.md).
2. Deja el programa enviando un rato y apunta en la ficha, en la columna de la **etapa 2**, el consumo medio por mensaje.
3. Con ese consumo, vuelve a calcular los datos que gastarías en **30 días** para los **mismos ritmos de la etapa 0**: un mensaje cada minuto y un mensaje cada hora. ¿Se parecen a los de la etapa 0?

!!! tip "¿Es la hora correcta?"

    Mira el `field1` y compáralo con el timestamp de ahora en [unixtimestamp.com](https://www.unixtimestamp.com/), una web que enseña el timestamp Unix de este momento. Tienen que empezar por **las mismas cifras** y ser parecidos.

    **Es una comprobación aproximada.** El número de la web sigue subiendo cada segundo y el de tu medida es de cuando se midió, así que nunca serán iguales. Una diferencia de unos minutos es normal. Si es de horas, mira el reloj de tu ordenador: la micro:bit copia su hora. Si `field1` es `0`, falta el bloque **poner en hora por el cable USB** en **al iniciar**.

## ¿Lo has conseguido?

- [ ] En la ventana sale `Entrada 1 subida`, luego `Entrada 2 subida`...
- [ ] En ThingSpeak, cada gráfica del canal recibe un punto nuevo.
- [ ] Pon un dedo encima del sensor, sin apretar, durante medio minuto: la temperatura debería subir un poco.
- [ ] Al enchufar la micro:bit sale el reloj, y al pulsar **Empezar a enviar** sale el ✔.
- [ ] Cada medida cae en su campo.
- [ ] El Field 1 se parece al timestamp de unixtimestamp.com (sabes que la comprobación es aproximada).
- [ ] Has apuntado en la ficha los consumos de 30 días, para un mensaje al minuto y uno a la hora.

!!! info "¿Por qué no se sube cada segundo?"

    ThingSpeak gratis solo deja subir un dato **cada 15 segundos**. Si mandas más rápido, **tira los datos sin avisar**. Por eso la micro:bit manda una línea cada 20 segundos en las pruebas y cada 15 minutos cuando ya funciona. El programa mira el cable cada segundo, pero solo sube lo que llega.
