# Etapa 3: sin ordenador, con el wifi de casa

¡Adiós, ordenador! Ahora la micro:bit se conectará sola al wifi y mandará los datos directamente a ThingSpeak.

## Qué necesitas

- [ ] La micro:bit V2 y el sensor BMP280
- [ ] La placa wifi **IoT:bit**
- [ ] La pantalla OLED (si la tienes)
- [ ] El cable USB de la micro:bit, para programarla
- [ ] Otro cable USB para la IoT:bit
- [ ] Un cargador USB de pared de 5 V

## Paso 1: monta las placas

1. Saca la micro:bit de la placa Keyestudio y pínchala en la **IoT:bit**. Las dos placas usan el mismo conector, así que **no se pueden usar a la vez**.
2. Conecta el sensor BMP280 (y la pantalla OLED, si la tienes) al conector que pone **IIC** en la IoT:bit.

## Paso 2: el programa con wifi

1. En MakeCode, añade las **extensiones** de la IoT:bit (la del wifi) y de la pantalla OLED. Pide al adulto que mire en la página del fabricante cuáles son.
2. Comprueba que sigue estando la extensión **hora-internet**, la de la [etapa 1](etapa-1-simulador.md).
3. Cambia a **JavaScript**, borra todo lo que haya y copia este programa:

```typescript
let simulatedPressureInHectopascals: number = 1013
let simulatedHumidityInPercent: number = 50
let simulatedBatteryVoltageInVolts: number = 3.9

OLED.init(128, 64)
ESP8266_IoT.initWIFI(SerialPin.P8, SerialPin.P12, BaudRate.BaudRate115200)
ESP8266_IoT.connectWifi("NOMBRE_WIFI", "CLAVE_WIFI")
basic.pause(3000)

let isWifiConnected: boolean = ESP8266_IoT.wifiState(true)
if (isWifiConnected) {
    OLED.writeStringNewLine("WiFi OK")
} else {
    OLED.writeStringNewLine("WiFi FALLO")
}

// Activa el servicio de hora de internet. El 0 es la zona horaria: UTC
ESP8266_IoT.sendRequest("AT+CIPSNTPCFG=1,0,\"pool.ntp.org\",\"time.google.com\"", "OK", 3000)
ESP8266_IoT.connectThingSpeak()

basic.forever(function () {
    let timeAnswer: string = ESP8266_IoT.sendRequest("AT+CIPSNTPTIME?", "+CIPSNTPTIME:", 3000)
    internetTime.setClockFromWifiAnswer(timeAnswer)
    let isClockSet: boolean = internetTime.isClockSet()
    if (isClockSet) {
        ESP8266_IoT.setData(
            "TU_CLAVE_DE_ESCRITURA",
            internetTime.getUnixTimestampInSeconds(),
            input.temperature(),
            simulatedPressureInHectopascals,
            simulatedHumidityInPercent,
            simulatedBatteryVoltageInVolts
        )
        ESP8266_IoT.uploadData()
        basic.pause(900000)
    } else {
        basic.pause(2000)
    }
})
```

4. Vuelve a **Bloques** y cambia, igual que en la etapa 2, la temperatura y las variables inventadas por los bloques del BMP280 (la humedad se queda como está: ese sensor no la mide).

### La hora en esta etapa { #la-hora }

Ya no hay ordenador que le diga la hora, así que la micro:bit se la pregunta a un **servicio de hora**: un ordenador de internet que siempre la sabe. Lo hacen dos extensiones en equipo:

| Quién | Qué hace |
|---|---|
| La de la **IoT:bit** (`ESP8266_IoT`, de ELECFREAKS) | Se conecta al wifi, activa el servicio de hora y le pregunta |
| **hora-internet** | Entiende la respuesta y pone en hora la micro:bit |

En el programa son estas tres partes, que ya están puestas:

1. `AT+CIPSNTPCFG` **activa** el servicio de hora, en UTC. Se hace una vez, después de conectar el wifi.
2. `AT+CIPSNTPTIME?` **pregunta** la hora. Se hace antes de cada envío.
3. `setClockFromWifiAnswer` **pone en hora** la micro:bit con la respuesta.

**No tienes que poner nada en hora**, tampoco al encenderla. Mientras espera, la micro:bit dibuja un **reloj** y vuelve a preguntar cada 2 segundos. Cuando sabe la hora, sale un **✔** y manda las medidas.

!!! tip "Si el reloj no se va"

    No le llega la hora de internet. Comprueba que el wifi funciona, que el nombre y la clave están bien escritos y que la red es de **2,4 GHz**: la IoT:bit no ve las de 5 GHz.

!!! note "🧑 Con un adulto: las claves"

    El adulto escribe en los bloques el **nombre del wifi**, su **contraseña** y la **clave de escritura** de ThingSpeak. No hagas capturas de pantalla de esos bloques.

!!! info "El orden importa"

    El programa hace las cosas en este orden: **1)** enciende el módulo wifi, **2)** se conecta al wifi de casa, **3)** se conecta a ThingSpeak, y **4)** para siempre, cada 15 minutos, pregunta la hora y manda los datos. Si cambias el orden, no funcionará.

!!! tip "🏆 Reto: ¿y si no tienes pantalla OLED?"

    Cambia el programa para que, en lugar de la pantalla, sean **las luces de la micro:bit** las que avisen: un ✔ si el wifi va bien y una ✖ si falla. Acuérdate de quitar también lo que pone en marcha la pantalla.

    ¿Atascado? Mira las [soluciones del reto 2](soluciones.md#reto-2).

## Paso 3: pasa el programa y enchufa

1. **Saca la micro:bit de la IoT:bit** y conéctala directamente al ordenador para descargar el programa. Si lo haces con la IoT:bit puesta, puede fallar.
2. Vuelve a pincharla en la IoT:bit.
3. Enchufa el cargador de pared al **USB de la IoT:bit**, no al de la micro:bit.

## Paso 4: haz un ensayo de envío directo

1. Con la micro:bit y la IoT:bit enchufadas al cargador, y **el ordenador apagado o sin el programa abierto**, espera a que la micro:bit envíe sus primeras medidas. Para el ensayo, deja la pausa en 1 minuto (`60000`).
2. Mira la pantalla (o las luces): tiene que decir que el wifi funciona.
3. Entra en ThingSpeak, abre tu canal y ve a **Private View**. Tienen que aparecer puntos nuevos, aunque el ordenador esté apagado. ¡Esa es la prueba de que la estación manda los datos sola!

## Paso 5: comprueba los datos en ThingSpeak

1. Mira que cada medida ha caído en **su** campo, con el mismo mapeo de siempre: Field 2 la temperatura, Field 3 la presión, Field 4 la humedad y Field 5 la batería. Apúntalo en el apartado 4 de la [ficha de diseño](ficha-de-diseno.md).
2. Pon la pausa en **15 minutos** (`900000`) y déjala un día entero. Apunta en el apartado 5 de la ficha si ha funcionado o qué ha fallado.

!!! tip "¿Es la hora correcta?"

    Mira el `field1` y compáralo con el timestamp de ahora en [unixtimestamp.com](https://www.unixtimestamp.com/), una web que enseña el timestamp Unix de este momento. Tienen que empezar por **las mismas cifras** y ser parecidos.

    **Es una comprobación aproximada.** El número de la web sigue subiendo cada segundo y el de tu medida es de cuando se midió, así que nunca serán iguales. Una diferencia de unos minutos es normal. La hora de `field1` está en UTC, igual que la de la web.

## ¿Lo has conseguido?

- [ ] La pantalla dice `WiFi OK` (o la micro:bit muestra el ✔).
- [ ] El ensayo de envío directo ha funcionado con el ordenador apagado.
- [ ] Cada medida cae en su campo de ThingSpeak.
- [ ] El Field 1 enseña la hora real de la medida y se parece al timestamp de unixtimestamp.com (la comprobación es aproximada).
- [ ] ThingSpeak recibe un punto cada 15 minutos.
- [ ] Al día siguiente, en la gráfica no falta ningún punto.

!!! tip "Para probar más rápido"

    Mientras pruebas, puedes cambiar la pausa a 1 minuto (`60000`). Pero **nunca** a menos de 15 segundos.
