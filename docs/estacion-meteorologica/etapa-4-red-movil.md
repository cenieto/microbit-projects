# Etapa 4: la red de móviles

En el huerto no hay wifi. La solución es un **módem**: un aparato que se conecta a la red de móviles, como un teléfono, y que lleva una tarjeta **SIM**. Este módem es especial: usa una red pensada para aparatos que gastan muy poca energía, que se llama **LTE-M** o **NB-IoT**.

!!! note "🧑 Esta etapa la dirige el adulto"

    El módem es la parte más difícil del proyecto. El adulto elige la tarjeta SIM, conecta la alimentación y escribe la parte del programa que habla con el módem. Tú le ayudas en los pasos que tienen tu nombre: 🧒 **Tú**.

## Qué necesitas

- [ ] Todo lo de la etapa 3
- [ ] El módem **Waveshare SIM7000E** con su antena
- [ ] Una tarjeta SIM para aparatos IoT
- [ ] Un condensador de 1000 µF
- [ ] Un cargador USB de 5 V y 2 A con dos puertos (o dos cargadores)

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
| `AT+CSQ` | ¿Cuánta señal tienes? | Un número de 10 o más (ver la tabla de abajo) |
| `AT+CEREG?` | ¿Te has conectado a la red? | Un `1` o un `5` |

## Paso 3: conecta el módem a la micro:bit

!!! note "🧑 Con un adulto"

    El adulto conecta los cables con todo desenchufado:

    | Módem | micro:bit (por la regleta de la IoT:bit) |
    |---|---|
    | RX | P15 |
    | TX | P14 |
    | GND | GND |
    | 5 V | La salida de 5 V del cargador. **Nunca** el pin 3V de la micro:bit |

    Antes hay que comprobar en el esquema de la IoT:bit que P14 y P15 están libres, y en la guía del módem por dónde se alimenta. El condensador de 1000 µF va entre 5 V y GND, pegado al módem: le ayuda cuando necesita mucha energía de golpe.

    La IoT:bit y el módem llevan **un cable de alimentación cada uno**. El módem gasta tanto en algunos momentos que la micro:bit no podría con él.

## Paso 4: el programa

Ahora la micro:bit hablará con el módem por los pines P14 y P15. Ya no puede mandar mensajes al ordenador por el cable, así que los avisos salen en la pantalla OLED.

El programa empieza con una función que manda un comando AT y lee la respuesta:

```typescript
serial.redirect(SerialPin.P15, SerialPin.P14, BaudRate.BaudRate115200)

function sendAtCommandAndReadReply(atCommandText: string, waitMilliseconds: number): string {
    serial.writeString(atCommandText + "\r\n")
    basic.pause(waitMilliseconds)
    return serial.readString()
}
```

### La hora en esta etapa { #la-hora }

Aquí no hay wifi, así que la extensión de la IoT:bit ya no sirve para preguntar la hora. Ahora la pregunta a internet la hace el **módem**, y la extensión **hora-internet** se encarga de todo: le manda los comandos AT, entiende la respuesta y pone en hora la micro:bit. Va antes de cada envío:

```typescript
basic.forever(function () {
    internetTime.setClockFromModem("APN_DE_LA_SIM")
    let isClockSet: boolean = internetTime.isClockSet()
    if (isClockSet) {
        // Aquí va el envío, con internetTime.getUnixTimestampInSeconds() en el campo 1
        basic.pause(900000)
    }
})
```

El **APN** es el nombre de la puerta de entrada a internet de tu tarjeta SIM: lo dice la empresa de la tarjeta. Si hay poca señal, la hora puede tardar un par de minutos en llegar.

Mientras espera, la micro:bit dibuja un **reloj**. Si sale un **✔**, ya está en hora. Si sale una **✖**, no lo ha conseguido y vuelve a intentarlo: mirad la señal y que el APN esté bien escrito.

Quita del programa las extensiones y los bloques del wifi: en esta etapa no se usan.

### El envío

Con la función `sendAtCommandAndReadReply`, el adulto escribe la secuencia completa: comprobar el módem, comprobar la SIM, esperar a la red, abrir los datos, mandar las medidas a ThingSpeak y cerrar. Los comandos exactos dependen de la SIM y están en el manual de comandos AT de SIMCom para la serie SIM7000.

!!! warning "El wifi y el módem no van juntos"

    La micro:bit solo puede hablar con uno de los dos. En esta etapa no se usa el wifi.

## ¿Lo has conseguido?

- [ ] Antes de instalar nada, medisteis la señal en el huerto (mira [Explorador de señal](explorador-de-senal.md)).
- [ ] ThingSpeak recibe datos **con el wifi de casa apagado**.
- [ ] El Field 1 se parece al timestamp de [unixtimestamp.com](https://www.unixtimestamp.com/): el módem ha preguntado bien la hora.
- [ ] Durante un día, contaste cuántos envíos se perdieron y lo apuntaste en el apartado 6 de la [ficha de diseño](ficha-de-diseno.md).
