# Etapa 4: la red de móviles

En el huerto no hay wifi. La solución es un **módem**: un aparato que se conecta a la red de móviles, como un teléfono, y que lleva una tarjeta **SIM**. Este módem es especial: usa una red pensada para aparatos que gastan muy poca energía, que se llama **LTE-M** o **NB-IoT**.

!!! note "🧑 Esta etapa la dirige el adulto"

    El módem es la parte más difícil del proyecto. El adulto elige la tarjeta SIM, conecta la alimentación y lo prueba desde el ordenador. **El programa lo haces tú**, con bloques. Tus pasos llevan tu nombre: 🧒 **Tú**.

🎬 ¿Prefieres verlo primero? Busca el vídeo de esta etapa en el [canal de Roby](https://www.youtube.com/@robotica-o7h){ target=_blank }, el robot cartero.

## Qué necesitas

- [ ] La micro:bit V2
- [ ] La placa de expansión **Keyestudio** y el sensor BME280, conectados como en la [etapa 2](etapa-2-sensor.md#paso-1-conecta-el-sensor)
- [ ] El módem **Waveshare SIM7000E** con su antena
- [ ] Una tarjeta SIM para aparatos IoT
- [ ] 3 cables Dupont hembra-hembra para el módem: uno **verde**, uno **naranja** y uno **negro**
- [ ] Un condensador de 1000 µF
- [ ] Un cargador USB de 5 V y 2 A con dos puertos (o dos cargadores)
- [ ] 2 cables USB: uno para la placa Keyestudio y otro para el módem

La placa wifi de la etapa 3 **no se usa** aquí.

!!! danger "La regla del módem"

    **Nunca enciendas el módem sin la antena puesta.** Se puede estropear.

## Paso 1: 🧒 Tú: prepara el módem

1. Enrosca la antena **LTE** en su conector. La otra antena, la de **GPS**, no se usa.
2. Mete la tarjeta SIM en su ranura, con el adulto mirando.

## Paso 2: habla con el módem

Antes de conectarlo a la micro:bit, vais a hablar con el módem desde el ordenador. Se le escriben **comandos AT**, que son órdenes cortas que empiezan por `AT`.

!!! note "🧑 Con un adulto"

    El adulto conecta el módem al ordenador con su cable USB y abre un programa de terminal (por ejemplo PuTTY o `screen`) a 115200 baudios.

🧒 **Tú**: escribe estos comandos uno a uno, pulsa **Intro** después de cada uno y apunta la respuesta en tu cuaderno:

| Escribe | Qué le preguntas | Respuesta buena |
|---|---|---|
| `AT` | ¿Me oyes? | `OK` |
| `AT+CPIN?` | ¿Tienes bien la SIM? | `READY` |
| `AT+CSQ` | ¿Cuánta señal tienes? | Un número de 10 o más (mira [cómo leer la señal](explorador-de-senal.md#como-leer-la-senal)) |
| `AT+CEREG?` | ¿Te has conectado a la red? | Un `1` o un `5` |

## Paso 3: conecta el módem a la micro:bit

!!! danger "Con todo desenchufado"

    Quita los cables USB de la micro:bit, de la placa Keyestudio y del módem antes de conectar nada.

1. Saca la micro:bit de la placa wifi y pínchala en la placa **Keyestudio**.
2. Conecta el sensor BME280 al bloque **IIC**, igual que en la [etapa 2](etapa-2-sensor.md#paso-1-conecta-el-sensor), con el puente **V2** en **3V3**.
3. Une el módem con la placa Keyestudio con tres cables. Cada pin de la placa tiene una fila de tres patillas: la señal, que lleva el número del pin; la energía, y la **G**. Usa **los mismos colores que el dibujo**:

    ![El módem en la placa Keyestudio: RXD con cable verde a la señal del pin 15, TXD con cable naranja a la señal del pin 14 y GND con cable negro a una patilla G](imagenes/etapa-4-modem-keyestudio.svg)

    | Color del cable | Módem | Placa Keyestudio | Para qué sirve |
    |---|---|---|---|
    | 🟢 Verde | **RXD** | Señal del pin **15** | Por aquí el módem **escucha** a la micro:bit |
    | 🟠 Naranja | **TXD** | Señal del pin **14** | Por aquí el módem **contesta** |
    | ⚫ Negro | **GND** | Una patilla **G** | El "menos" de la energía, que comparten los dos |

!!! danger "GND, solo a la G"

    Si el cable negro va a una patilla de **energía** en lugar de a la **G**, se produce un **cortocircuito**: se pueden romper el módem, la placa y la micro:bit. Comprueba ese cable dos veces antes de enchufar.

!!! note "🧑 Con un adulto: la energía"

    - La placa Keyestudio y el módem llevan **un cable USB cada uno**, los dos al cargador. En algunos momentos el módem gasta tanto que la micro:bit no podría con él.
    - **No conectéis** el pin de 5 V del módem a la placa Keyestudio, ni nada del módem al pin 3V de la micro:bit.
    - El condensador de 1000 µF va entre **5V** y **GND** del módem, pegado a él: le ayuda cuando necesita mucha energía de golpe. Tiene un lado "menos", marcado con una raya: va a **GND**.
    - El módem Waveshare habla a 3,3 V tal como viene de fábrica, igual que la micro:bit. Si es de segunda mano, comprobad en su manual que nadie lo ha cambiado a 5 V.
    - Revisad los cables antes de enchufar, comparando los colores con los dibujos. Los primeros, el **negro** del módem y el **rojo** y el **negro** del sensor. Y recordad la regla: **la antena, siempre puesta**.

## Paso 4: el programa

El módem solo entiende comandos AT, los que escribiste en el paso 2. Pero no tienes que programarlos: una **extensión** los escribe por ti.

### Añade la extensión del módem

1. 🧒 **Tú**: abre tu proyecto en MakeCode y pulsa **Extensiones**.
2. Pega este enlace **entero** en el buscador y pulsa ++enter++:

    ```text
    https://github.com/cenieto/microbit-projects-extensions/modem-sim7000
    ```

3. Aparece la categoría **Módem**. Las extensiones **BME280** y **Hora de internet** ya las tienes de las etapas anteriores.
4. Quita los bloques del wifi (**ESP8266_IoT**): en esta etapa no se usan. La micro:bit solo puede hablar con uno de los dos.

### Al iniciar: conecta el módem

🧒 **Tú**: deja la variable de la batería, con su `3.9`, y pon el bloque **conectar el módem**:

| Hueco | Qué pones |
|---|---|
| APN | El APN de la tarjeta SIM. Os lo dice el adulto |
| RX del módem en | **P15** |
| TX del módem en | **P14** |

El **APN** es el nombre de la puerta de entrada a internet de tu tarjeta SIM. Lo dice la empresa de la tarjeta.

Mientras se conecta, la micro:bit dibuja una **antena**. Puede tardar un par de minutos. Después sale un **✔** si lo ha conseguido, o una **✖** si no.

### Para siempre: pregunta la hora y manda las medidas

🧒 **Tú**:

1. Pon **poner en hora por el módem**, de **Hora de internet**, y escribe el mismo APN.
2. Debajo, pon un bloque **si** con **está en hora** como condición.
3. **Dentro del si**, pon **enviar a ThingSpeak**, de **Módem**, y rellénalo:

    | Hueco | Qué pones |
    |---|---|
    | clave de escritura | La clave del canal. La escribe el adulto |
    | campo 1 | **hora real** |
    | campo 2 | **temperature**, en **C** |
    | campo 3 | **pressure**, en **hPa** |
    | campo 4 | **humidity** |
    | campo 5 | Tu variable de la batería |

4. Debajo, pon un **si ... si no** con **el último envío ha llegado** como condición. Si es verdad, muestra un **✔**. Si no, una **✖**.
5. Termina con una **pausa** de **15 minutos**: `900000` milisegundos. Va dentro del primer **si**.

??? tip "¿No te sale? El programa entero"

    Inténtalo tú primero. Si te atascas, compáralo con el de las [soluciones](soluciones.md#etapa-4).

!!! info "Pruébalo antes en el simulador"

    El simulador no tiene módem, pero los bloques hacen como si todo fuera bien. En la **consola** verás lo que se enviaría: `ThingSpeak: field1=...`. ¿Está cada medida en su campo?

### Pasa el programa a la micro:bit

1. Desenchufa del cargador la placa Keyestudio y el módem, y saca la micro:bit de la placa.
2. Conéctala al ordenador con su cable USB y pulsa **Descargar** en MakeCode.
3. Vuelve a pincharla en la placa Keyestudio.
4. Enchufa primero el **módem**, con la antena puesta, y después la **placa**.

### La hora en esta etapa { #la-hora }

Aquí no hay wifi, así que la pregunta a internet la hace el **módem**. El bloque **poner en hora por el módem** le manda los comandos AT, entiende la respuesta y pone en hora la micro:bit. Está dentro de **para siempre**, así que la pregunta antes de cada envío.

Mientras espera, la micro:bit dibuja un **reloj**. Si sale un **✔**, ya está en hora. Si sale una **✖**, no lo ha conseguido y vuelve a intentarlo.

### Si algo falla

| Lo que ves | Qué mirar |
|---|---|
| Sale una **✖** después de la **antena** | ¿Está encendido el módem? ¿Están bien los cables de **RXD** y **TXD**, o cruzados? ¿Está bien escrito el APN? ¿Hay señal? |
| Sale una **✖** después del **reloj** | El módem no ha conseguido la hora. Mira la señal y el APN |
| Sale una **✖** después del **envío** | ThingSpeak no ha guardado la medida. Revisa la clave de escritura y que haya al menos 15 segundos entre envíos |

## Paso 5: explora la señal

Antes de llevar la estación al huerto, hay que saber si allí llega la red. Haced el ensayo del [explorador de señal](explorador-de-senal.md) y apuntad los resultados en el apartado 6 de la [ficha de diseño](ficha-de-diseno.md).

## ¿Lo has conseguido?

- [ ] Al encender la estación, sale el ✔ después de la antena.
- [ ] Antes de instalar nada, medisteis la señal en el huerto y el apartado 6 de la [ficha de diseño](ficha-de-diseno.md) está relleno.
- [ ] ThingSpeak recibe datos **con el wifi de casa apagado**.
- [ ] El Field 1 se parece al timestamp de [unixtimestamp.com](https://www.unixtimestamp.com/): el módem ha preguntado bien la hora.
- [ ] Durante un día, contaste cuántos envíos se perdieron y lo apuntaste en el apartado 7 de la [ficha de diseño](ficha-de-diseno.md).
