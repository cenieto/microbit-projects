# Etapa 5: energía del sol

¡La última etapa! La estación dejará de usar enchufes. Un **panel solar** cargará unas **baterías** durante el día, y las baterías mantendrán la estación encendida por la noche.

```
Panel solar ──► Gestor solar ◄──► 3 baterías
                     │
              Salida de 5 V
              ┌──────┴──────┐
          micro:bit       Módem
```

El **gestor solar** es el cerebro de la energía: decide cuándo cargar las baterías y reparte la energía a la micro:bit y al módem.

!!! danger "🧑 Las baterías son cosa del adulto"

    Las baterías de litio guardan mucha energía y pueden ser peligrosas si se montan mal. **El adulto las monta la primera vez y vigila la primera carga.** Tú no las toques hasta que el adulto te diga que está todo bien.

## Qué necesitas

- [ ] Todo lo de la etapa 4
- [ ] El gestor **Waveshare Solar Power Manager (C)**
- [ ] 3 baterías **Samsung 18650-35E** iguales
- [ ] Un panel solar de 20 W
- [ ] 2 resistencias de 100 kΩ y un condensador de 100 nF
- [ ] Una caja que no deje pasar el agua y bolsitas de sílice

## Paso 1: prueba en casa, sin sol

!!! note "🧑 Con un adulto"

    Primero se prueba todo en casa. En lugar del panel, el adulto usa un **adaptador de corriente** de 12 a 18 V que hace como si fuera el sol. Pone las tres baterías en el gestor y conecta la IoT:bit a una salida USB y el módem a la otra.

    El gestor tiene un interruptor llamado **MPPT**. Se pone en el valor más parecido a la tensión del adaptador (o del panel, cuando se use).

### La hora en esta etapa { #la-hora }

Funciona igual que en la [etapa 4](etapa-4-red-movil.md#la-hora): el módem se la pregunta a internet antes de cada envío. No hay que cambiar nada.

Aquí es más importante que nunca, porque no estarás delante. Si una semana nublada deja la estación **sin batería**, se apagará y se le olvidará la hora. Cuando vuelva el sol y se encienda, la preguntará ella sola.

🧒 **Tú**: compruébalo en casa. Apaga la estación, espera un minuto y enciéndela otra vez. El primer punto que llegue a ThingSpeak tiene que tener la hora bien en **Field 1**.

## Paso 2: mide la batería

Para saber si a la estación le queda energía, la micro:bit medirá la batería.

!!! note "🧑 Con un adulto"

    El adulto conecta las dos resistencias en fila entre el **+** de la batería y **GND**. El punto del medio va al pin **P1** de la micro:bit, y el condensador va entre P1 y GND.

🧒 **Tú**: añade esta función al programa y úsala en lugar de la variable de batería inventada:

```typescript
function readBatteryVoltageInVolts(): number {
    let rawBatteryReading: number = pins.analogReadPin(AnalogPin.P1)
    return rawBatteryReading / 1023 * 3.3 * 2
}
```

!!! info "¿Por qué dos resistencias?"

    La batería tiene más tensión de la que la micro:bit puede medir. Las dos resistencias iguales la **parten por la mitad**. Por eso, en la función, el resultado se multiplica por 2.

🧒 **Tú**: comprueba con el adulto la medida con un **polímetro**. Si la micro:bit da un número un poco distinto, ajustad la cuenta de la función hasta que coincidan.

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
2. 🧑 **Con un adulto**: metéis el gestor, las baterías, la IoT:bit y el módem en la **caja estanca**. Los cables salen por unos agujeros especiales con tapón de goma.
3. 🧒 **Tú**: mete dentro unas **bolsitas de sílice**. Chupan la humedad y protegen la electrónica.
4. Pon la antena alta, en el sitio donde mejor señal mediste.

!!! warning "Cuidado con el frío"

    Las baterías de litio **no se deben cargar si hiela**. Por eso van bien protegidas dentro de la caja.

## ¿Lo has conseguido?

- [ ] La estación manda datos varios días seguidos sin que nadie la toque.
- [ ] En Grafana ves la gráfica de la batería (campo 5).
- [ ] 🧒 **Tú**: cada mañana, al despertarte, mira la batería en el móvil y apúntala en el apartado 7 de la [ficha de diseño](ficha-de-diseno.md). Si cada día amanece un poco más baja, el panel no da suficiente energía y hay que avisar al adulto.

## ¡Enhorabuena! 🎉

Has construido una estación meteorológica de verdad, que funciona sola con el sol y te manda el tiempo al móvil. Ahora puedes:

- Comparar la temperatura del huerto con la de casa.
- Mirar si la presión baja antes de que llueva.
- Ver a qué hora del día hace más calor.

¡Apúntalo todo en tu cuaderno de científico!
