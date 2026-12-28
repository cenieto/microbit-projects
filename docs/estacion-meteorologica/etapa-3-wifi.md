# Etapa 3: sin ordenador, con el wifi de casa

¡Adiós, ordenador! Ahora la micro:bit se conectará sola al wifi y mandará los datos directamente a ThingSpeak.

🎬 ¿Prefieres verlo primero? Busca el vídeo de esta etapa en el [canal de Roby](https://www.youtube.com/@robotica-o7h){ target=_blank }, el robot cartero.

## Qué necesitas

- [ ] La micro:bit V2 y el sensor BME280
- [ ] La placa wifi **ELECFREAKS IoT:bit** (referencia N8123; la del fabricante es EF03426)
- [ ] Los 4 cables de la etapa 2: rojo, negro, amarillo y azul
- [ ] El cable USB de la micro:bit, para programarla
- [ ] Otro cable USB para la IoT:bit
- [ ] Un cargador USB de pared de 5 V

!!! info "¿Tienes otra placa wifi?"

    Seguro que hay otras que también funcionan. Tienen que ser para la micro:bit y llevar el chip wifi **ESP8266**. Estas instrucciones están hechas con la IoT:bit: con otra placa, pueden cambiar los pines y las extensiones. Pide ayuda al adulto.

## Paso 1: monta las placas

1. Saca la micro:bit de la placa Keyestudio y pínchala en la **IoT:bit**. Las dos placas usan el mismo conector, así que **no se pueden usar a la vez**.
2. Conecta el sensor, como se explica aquí abajo.

### Conecta el sensor

!!! danger "Con todo desenchufado"

    Quita los cables USB de la micro:bit y de la IoT:bit antes de conectar nada.

En la placa Keyestudio buscabas las letras **IIC**. En la IoT:bit **no lo pone en ningún sitio**: busca estas letras y números, y usa los mismos colores que en los dibujos:

| Color del cable | Patilla del sensor | Pin de la IoT:bit |
|---|---|---|
| 🔴 Rojo | **VIN** | **V** |
| ⚫ Negro | **GND** | **G** |
| 🟡 Amarillo | **SCL** | **19** |
| 🔵 Azul | **SDA** | **20** |

Hay **dos sitios** donde hacerlo. Los dos funcionan igual: elige **uno**.

**Opción A: los pines de colores de la derecha.** Es la más fácil, porque sirven los mismos cables hembra-hembra de la etapa 2.

![Opción A: SCL con cable amarillo a la columna 19 de la fila S, SDA con cable azul a la columna 20 de la fila S, VIN con cable rojo a un pin de la fila V y GND con cable negro a un pin de la fila G](imagenes/etapa-3-sensor-iotbit-pines.svg)

- **SCL** y **SDA** van a la fila **amarilla (S)**: SCL en la columna **19** y SDA en la **20**.
- **VIN** va a cualquier pin de la fila **roja (V)**.
- **GND** va a cualquier pin de la fila **negra (G)**.

**Opción B: el conector negro del centro.** Tiene agujeros en lugar de pines, así que hacen falta cables **macho-hembra**. Encima de cada columna pone **G**, **V**, **19** y **20**.

![Opción B: en el conector negro del centro, GND con cable negro a la columna G, VIN con cable rojo a la V, SCL con cable amarillo a la 19 y SDA con cable azul a la 20](imagenes/etapa-3-sensor-iotbit-conector.svg)

!!! danger "No pinches el sensor directamente en el conector negro"

    Parece que encaja, pero sus patillas van en otro orden (**VIN, GND**...) y el conector empieza por **G, V**. La energía entraría al revés y el sensor se podría quemar. Usa siempre los cables.

!!! danger "Rojo y negro: el error que rompe cosas"

    Los cables de la **energía** (VIN, rojo) y de **GND** (negro) son los más importantes:

    - **No los cambies de sitio.** Si VIN va a GND y GND a la energía, el sensor se puede quemar al enchufar.
    - **No dejes que se toquen**, ni los unas entre ellos. Eso se llama **cortocircuito**, y puede romper la placa, la micro:bit o el puerto USB del ordenador.

    Si algo se calienta o huele raro, **desenchufa enseguida** y avisa al adulto.

!!! note "🧑 Con un adulto: la revisión"

    Antes de enchufar, el adulto revisa los cuatro cables, comparando los colores con el dibujo. Empieza por el **rojo** y el **negro**.

## Paso 2: cambia el programa

Vas a partir del programa de la etapa 2. Ahora las medidas ya no se escriben en el cable: se mandan por el wifi.

### Añade la extensión del wifi

1. Abre tu proyecto `estacion` en MakeCode y pulsa **Extensiones**.
2. Pega este enlace en el buscador, pulsa ++enter++ y elige la extensión:

    ```text
    https://github.com/elecfreaks/pxt-esp8266iot
    ```

3. Aparece la categoría **ESP8266_IoT**. Dentro tiene otra más, **ThingSpeak**. Sus bloques están en inglés.

Las extensiones **BME280** y **Hora de internet** ya las tienes de la etapa 2.

### Al iniciar: conéctate

1. Quita **poner en hora por el cable USB**: ya no hay cable. Deja la variable de la batería, con su `3.9`.
2. Pon estos tres bloques, **en este orden**:

    | Bloque | Qué escribes | Para qué sirve |
    |---|---|---|
    | **set ESP8266** | RX en **P8**, TX en **P12** y velocidad **115200** | Pone en marcha el módulo wifi |
    | **connect Wifi** | En **SSID**, el nombre de tu wifi. En **KEY**, su contraseña | Se conecta al wifi de casa |
    | **connect thingspeak** | Nada | Prepara el envío a ThingSpeak |

!!! note "🧑 Con un adulto: las claves"

    El adulto escribe en los bloques el **nombre del wifi**, su **contraseña** y la **clave de escritura** de ThingSpeak. No hagas capturas de pantalla de esos bloques.

### Para siempre: pregunta la hora y manda las medidas

1. Quita la línea que se escribía por el cable (**serial escribir línea**) y su pausa.
2. Pon **poner en hora por wifi**, de **Hora de internet**.
3. Debajo, pon un bloque **si**, de **Lógica**, con **está en hora** como condición. Así no mandas nada si la micro:bit no sabe la hora.
4. **Dentro del si**, pon **set data to send ThingSpeak**. Pulsa el **+** hasta que veas el Field 5 y rellénalo:

    | Hueco | Qué pones |
    |---|---|
    | Write API key | La clave de escritura |
    | Field 1 | **hora real** |
    | Field 2 | **temperature**, en **C** |
    | Field 3 | **pressure**, en **hPa** |
    | Field 4 | **humidity** |
    | Field 5 | Tu variable de la batería |

5. Debajo, todavía dentro del **si**, pon **Upload data to ThingSpeak**. Es el que manda las medidas.
6. Y al final del **si**, una **pausa** de **15 minutos**: `900000` milisegundos.

??? tip "¿No te sale? El programa entero"

    Inténtalo tú primero. Si te atascas, compáralo con el de las [soluciones](soluciones.md#etapa-3).

### La hora en esta etapa { #la-hora }

Ya no hay ordenador que le diga la hora, así que la micro:bit se la pregunta a un **servicio de hora**: un ordenador de internet que siempre la sabe. Son dos pasos:

1. **Conectarse al wifi.** Lo hacen los bloques de la extensión de la IoT:bit, con el nombre y la clave de tu wifi.
2. **Preguntar la hora.** Lo hace un solo bloque de **Hora de internet**: **poner en hora por wifi**. Está dentro de **para siempre**, así que la micro:bit la pregunta antes de cada envío.

**No tienes que hacer nada al encenderla.** Mientras espera, la micro:bit dibuja un **reloj**. Cuando sabe la hora, sale un **✔** y manda las medidas. Si sale una **✖**, no lo ha conseguido y vuelve a intentarlo ella sola.

!!! tip "Si sale una ✖ todo el rato"

    No le llega la hora de internet. Comprueba que el wifi funciona, que el nombre y la clave están bien escritos y que la red es de **2,4 GHz**: la IoT:bit no ve las de 5 GHz.

!!! info "El orden importa"

    El programa hace las cosas en este orden: **1)** enciende el módulo wifi, **2)** se conecta al wifi de casa, **3)** prepara ThingSpeak, y **4)** para siempre, cada 15 minutos, pregunta la hora y manda los datos. Si cambias el orden, no funcionará.

!!! tip "🏆 Reto: el aviso del wifi"

    Haz que **las luces de la micro:bit** avisen al encenderla: un ✔ si se ha conectado al wifi y una ✖ si no.

    ??? tip "Pista"

        En **ESP8266_IoT** hay un bloque que dice si el wifi está conectado: **Wifi connected**. ¿Con qué bloque de **Lógica** lo juntarías? ¿Y en qué parte del programa va?

    ¿Atascado? Mira las [soluciones del reto 2](soluciones.md#reto-2).

## Paso 3: pasa el programa y enchufa

1. **Saca la micro:bit de la IoT:bit** y conéctala directamente al ordenador para descargar el programa. Si lo haces con la IoT:bit puesta, puede fallar.
2. Vuelve a pincharla en la IoT:bit.
3. Enchufa el cargador de pared al **USB de la IoT:bit**, no al de la micro:bit.
4. Pon el interruptor de la IoT:bit en **ON**.

## Paso 4: haz un ensayo de envío directo

1. Con la micro:bit y la IoT:bit enchufadas al cargador, y **el ordenador apagado o sin el programa abierto**, espera a que la micro:bit envíe sus primeras medidas. Para el ensayo, deja la pausa en 1 minuto (`60000`).
2. Mira las luces: primero sale el **reloj** y después el **✔**.
3. Entra en ThingSpeak, abre tu canal y ve a **Private View**. Tienen que aparecer puntos nuevos, aunque el ordenador esté apagado. ¡Esa es la prueba de que la estación manda los datos sola!

## Paso 5: comprueba los datos en ThingSpeak

1. Mira que cada medida ha caído en **su** campo, con el mismo mapeo de siempre: Field 2 la temperatura, Field 3 la presión, Field 4 la humedad y Field 5 la batería. Apúntalo en el apartado 4 de la [ficha de diseño](ficha-de-diseno.md).
2. Pon la pausa en **15 minutos** (`900000`) y déjala un día entero. Apunta en el apartado 5 de la ficha si ha funcionado o qué ha fallado.

!!! tip "¿Es la hora correcta?"

    Mira el `field1` y compáralo con el timestamp de ahora en [unixtimestamp.com](https://www.unixtimestamp.com/), una web que enseña el timestamp Unix de este momento. Tienen que empezar por **las mismas cifras** y ser parecidos.

    **Es una comprobación aproximada.** El número de la web sigue subiendo cada segundo y el de tu medida es de cuando se midió, así que nunca serán iguales. Una diferencia de unos minutos es normal. La hora de `field1` está en UTC, igual que la de la web.

## ¿Lo has conseguido?

- [ ] Al encenderla, la micro:bit enseña el reloj y después el ✔.
- [ ] El ensayo de envío directo ha funcionado con el ordenador apagado.
- [ ] Cada medida cae en su campo de ThingSpeak.
- [ ] El Field 1 enseña la hora real de la medida y se parece al timestamp de unixtimestamp.com (la comprobación es aproximada).
- [ ] ThingSpeak recibe un punto cada 15 minutos.
- [ ] Al día siguiente, en la gráfica no falta ningún punto.

!!! tip "Para probar más rápido"

    Mientras pruebas, puedes cambiar la pausa a 1 minuto (`60000`). Pero **nunca** a menos de 15 segundos.
