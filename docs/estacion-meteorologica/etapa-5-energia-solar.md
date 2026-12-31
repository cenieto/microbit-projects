# Etapa 5: energía del sol

¡La última etapa! La estación dejará de usar enchufes. Un **panel solar** cargará una **powerbank** durante el día, y la powerbank mantendrá la estación encendida por la noche.

Una **powerbank** es una batería con conectores USB, como las que cargan el móvil. Ya lleva dentro todo lo que hace falta para cargarse bien, así que no hay que montar baterías sueltas.

![El panel solar de 5 V va al USB-C del lado de la powerbank. Las dos salidas USB-A van al módem y a la placa Keyestudio. Un cable morado va del USB-C de arriba a la señal del pin 1](imagenes/etapa-5-powerbank.svg)

!!! danger "🧑 La powerbank la vigila el adulto"

    Una powerbank guarda mucha energía. **No la abras, no la pinches y no la mojes.** Si está hinchada, huele raro o quema al tocarla, no la uses: aléjate y avisa al adulto.

    **No la dejes nunca al sol.** El panel va al sol; la powerbank, siempre a la sombra.

🎬 ¿Prefieres verlo primero? Busca el vídeo de esta etapa en el [canal de Roby](https://www.youtube.com/@robotica-o7h){ target=_blank }, el robot cartero.

## Qué necesitas

- [ ] Todo lo de la etapa 4
- [ ] Una powerbank **Voltaic V50** (o la **V75**, que aguanta más días nublados)
- [ ] Un panel solar para exterior con **salida USB de 5 V**, de **10 W**, con cable USB-C
- [ ] Un conector **USB-C macho de 24 patillas** en una plaquita, **sin resistencias**, con la patilla **SBU1** o **SBU2** a la vista
- [ ] 1 cable Dupont hembra-hembra **morado**
- [ ] Una caja que no deje pasar el agua y bolsitas de sílice

!!! note "🧑 Con un adulto: por qué esta powerbank y no otra"

    Una powerbank normal da problemas, porque está pensada para cargar móviles. La de la estación tiene que cumplir tres cosas:

    1. **No apagarse sola** cuando gasta poco. Muchas se apagan a los pocos segundos si creen que no hay nada enchufado.
    2. **Dar energía mientras se carga** (*pass-through*). Si no, la estación se apaga cada vez que sale el sol.
    3. **Volver a encenderse sola** cuando se ha vaciado y llega el sol.

    La Voltaic cumple las tres según su fabricante. Si ya tenéis otra, haced con ella las pruebas del paso 1. Si las pasa, sirve, pero no se podrá medir su batería: saltaos el paso 2 y el reto, y dejad el `3.9` en el programa.

    Del panel, mirad los **amperios**, no solo los vatios: uno de 10 W de verdad da cerca de **2 A** a 5 V en pleno sol. Algunos anuncian 10 W y dan menos de la mitad.

## Paso 1: prueba en casa, sin sol

!!! note "🧑 Con un adulto: las conexiones"

    En casa, un **cargador de móvil** normal de 5 V hace de sol.

    1. Cargad la powerbank hasta que se enciendan todas sus luces.
    2. Enchufad el **módem**, con la antena puesta, a una salida **USB-A**, y la **placa Keyestudio** a la otra.
    3. El cargador, y después el panel, van siempre al **USB-C del lado**. El **USB-C de arriba**, el que está junto a los USB-A, no se usa para cargar: puede dejar la estación sin energía.

🧒 **Tú**: haz estas tres pruebas y apunta el resultado en tu cuaderno:

| Prueba | Qué haces | Está bien si... |
|---|---|---|
| 1. ¿Se apaga sola? | Déjala 2 horas **sin** el cargador | Siguen llegando datos a ThingSpeak |
| 2. ¿Aguanta el amanecer y el anochecer? | Enchufa el cargador, espera un minuto y desenchúfalo. Repítelo 5 veces | La micro:bit no se reinicia: no vuelve a salir el dibujo de la **antena** |
| 3. ¿Cuánto dura? | Déjala sin cargador hasta que se apague. Apunta cuántos días ha durado | Dura **3 días** o más |

!!! info "¿Y si dura menos de 3 días?"

    En invierno puede haber varios días seguidos de nubes. Si dura menos de 3 días, puede que la estación se apague en una semana nublada. Volverá cuando salga el sol, pero para evitarlo hace falta una powerbank más grande. Enviar menos veces ahorra poco: lo que más gasta es tener el módem encendido.

### La hora en esta etapa { #la-hora }

Funciona igual que en la [etapa 4](etapa-4-red-movil.md#la-hora): el módem se la pregunta a internet antes de cada envío. No hay que cambiar nada.

Aquí es más importante que nunca, porque no estarás delante. Si una semana nublada deja la estación **sin batería**, se apagará y se le olvidará la hora. Cuando vuelva el sol y se encienda, la preguntará ella sola.

🧒 **Tú**: compruébalo en casa. Apaga la estación, espera un minuto y enciéndela otra vez. El primer punto que llegue a ThingSpeak tiene que tener la hora bien en **Field 1**.

## Paso 2: mide la batería

Para saber si a la estación le queda energía, la micro:bit medirá la batería de la powerbank. La Voltaic enseña su tensión en una patilla que se llama **SBU**, dentro del USB-C de arriba.

!!! note "🧑 Con un adulto: un solo cable"

    1. Con todo desenchufado, meted la plaquita USB-C en el **USB-C de arriba** de la powerbank.
    2. Antes de conectar nada a la micro:bit, medid con un **polímetro** entre **SBU1** (o **SBU2**) y **GND** de la plaquita. Tiene que dar entre **1,6 V** y **2,1 V**.
    3. Si es así, poned el cable **morado** entre esa patilla **SBU** y la **señal** del pin **1** de la placa Keyestudio, el **P1** de la micro:bit.
    4. Comprobad que las salidas USB-A siguen dando energía con la plaquita puesta.

!!! danger "Solo SBU, nunca VBUS"

    En la plaquita hay patillas muy juntas. La **VBUS** puede llevar 5 V o más y **romper la micro:bit**. Lee el nombre dos veces antes de poner el cable, y si el polímetro da más de 3 V, no lo conectes.

🧒 **Tú**: cambia en el programa el `3.9` inventado por la medida de verdad. Pon este bloque **al principio de para siempre**, con tu variable de la batería, y quita el `3.9` de **al iniciar**:

```blocks
let bateria = 0
basic.forever(function () {
    bateria = pins.analogReadPin(AnalogPin.P1) / 1023 * 3.3 * 2
})
```

**lectura analógica pin P1** está en **Pines**, dentro de **Avanzado**. Las cuentas están en **Matemáticas**.

!!! info "¿Por qué se multiplica por 2?"

    La batería llega a 4,2 V, más de lo que la micro:bit puede medir. Por eso la powerbank enseña en SBU solo **la mitad**. Al multiplicar por 2, recuperas la tensión entera.

| Lo que mide la micro:bit | Cómo está la batería |
|---|---|
| Cerca de 4,2 V | Llena |
| Cerca de 3,2 V | Vacía |

🧒 **Tú**: compara con el adulto. El polímetro mide la mitad, así que multiplica por 2 lo que marque. Si la micro:bit da un número un poco distinto, ajustad la cuenta hasta que coincidan.

## Paso 3: 🏆 Reto: el aviso de batería baja

🧒 **Tú**: haz que la micro:bit avise cuando le quede poca energía.

- Si la batería baja de **3,5 V**, muestra un icono en las luces de la micro:bit.
- Y además, que espere **más tiempo entre envíos** para ahorrar energía. Por ejemplo, una hora en lugar de 15 minutos.
- Cuando la batería se recupere, el icono se apaga y vuelve a enviar cada 15 minutos.

??? tip "Pista"

    Necesitas un bloque **si ... si no** de **Lógica**, y comparar la tensión de la batería con 3.5. ¿Y si guardas en una variable cuánto tiempo tiene que esperar?

¿Atascado? Mira las [soluciones del reto 3](soluciones.md#reto-3).

El adulto puede preparar también una alerta en Grafana, para que llegue un aviso al móvil si la batería baja de 3,5 V.

## Paso 4: al huerto

1. 🧒 **Tú**: busca un sitio donde dé el sol todo el día. El panel tiene que **mirar al sur** y estar bastante inclinado en invierno, unos 60 grados.
2. 🧑 **Con un adulto**: metéis la powerbank, la placa Keyestudio con la micro:bit y el módem en la **caja estanca**. Los cables salen por unos agujeros especiales con tapón de goma.
3. Poned la caja **a la sombra**, por ejemplo detrás del panel, sin que lo toque. El cable del panel entra por abajo, para que el agua no resbale hacia dentro.
4. 🧒 **Tú**: mete dentro unas **bolsitas de sílice**. Chupan la humedad y protegen la electrónica.
5. Pon la antena alta, en el sitio donde mejor señal mediste.

!!! warning "Ni mucho frío ni mucho calor"

    La Voltaic **deja de cargarse** si está a menos de **0 °C** o a más de **45 °C**, para no estropearse. Con más de **60 °C** también apaga la estación. Se arregla sola cuando la temperatura vuelve a ser buena, pero una caja al sol en verano puede pasar de 45 °C. Por eso va a la sombra.

## ¿Lo has conseguido?

- [ ] La estación manda datos varios días seguidos sin que nadie la toque.
- [ ] En Grafana ves la gráfica de la batería (campo 5).
- [ ] 🧒 **Tú**: cada mañana, al despertarte, mira la batería en el móvil y apúntala en el apartado 8 de la [ficha de diseño](ficha-de-diseno.md). Si cada día amanece un poco más baja, el panel no da suficiente energía y hay que avisar al adulto: puede estar sucio, con sombra o mal orientado.

## ¡Enhorabuena! 🎉

Has construido una estación meteorológica de verdad, que funciona sola con el sol y te manda el tiempo al móvil. Ahora puedes:

- Comparar la temperatura del huerto con la de casa.
- Mirar si la presión baja antes de que llueva.
- Ver a qué hora del día hace más calor.

¡Apúntalo todo en tu cuaderno de científico!
