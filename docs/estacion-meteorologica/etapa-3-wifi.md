# Etapa 3: sin ordenador, con el wifi de casa

¡Adiós, ordenador! Ahora la micro:bit se conectará sola al wifi y mandará los datos directamente a ThingSpeak.

## Qué necesitas

- [ ] La micro:bit V2 y el sensor BMP280
- [ ] La placa wifi **IoT:bit**
- [ ] La pantalla OLED (si la tienes)
- [ ] El cable USB de la micro:bit, para programarla
- [ ] Otro cable USB para la IoT:bit
- [ ] Una pila de botón **CR1220** para el reloj de la IoT:bit (si no la tienes, hay que poner la hora cada vez que se enciende)
- [ ] Un cargador USB de pared de 5 V

## Paso 1: monta las placas

1. Saca la micro:bit de la placa Keyestudio y pínchala en la **IoT:bit**. Las dos placas usan el mismo conector, así que **no se pueden usar a la vez**.
2. Conecta el sensor BMP280 (y la pantalla OLED, si la tienes) al conector que pone **IIC** en la IoT:bit.

!!! tip "La pila pequeña de la IoT:bit: el reloj"

    La IoT:bit tiene un **reloj** (se llama RTC, *real time clock*) que guarda la hora real. Para que siga contando la hora aunque la apagues, necesita una **pila de botón CR1220**. La pila no viene con la placa: hay que comprarla y ponerla en su hueco, con el adulto.

    - **Con la pila CR1220:** pones el reloj en hora una vez y la IoT:bit se acuerda de la hora, aunque la desenchufes.
    - **Sin la pila:** el reloj se olvida de la hora cada vez que se apaga. **Hay que ponerlo en hora cada vez que se enciende.**

    Este reloj es el que usa `field1`, la hora real de cada medida.

## Paso 2: el programa con wifi

1. En MakeCode, añade las **extensiones** de la IoT:bit (la del wifi) y de la pantalla OLED. Pide al adulto que mire en la página del fabricante cuáles son.
2. Cambia a **JavaScript**, borra todo lo que haya y copia este programa. No lleva el bloque **poner en hora el reloj** de la etapa 2: sin el cable del ordenador se quedaría esperando. Aquí la hora sale del reloj de la IoT:bit.

```typescript
let simulatedPressureInHectopascals: number = 1013
let simulatedHumidityInPercent: number = 50
let simulatedBatteryVoltageInVolts: number = 3.9
let realTimeNumber: number = 0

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

ESP8266_IoT.connectThingSpeak()

basic.forever(function () {
    // Step 4 of the page: replace the zeros with the RTC blocks of the IoT:bit extension
    realTimeNumber = buildUnixTimestampInSeconds(0, 0, 0, 0, 0, 0, 1)
    ESP8266_IoT.setData(
        "TU_CLAVE_DE_ESCRITURA",
        realTimeNumber,
        input.temperature(),
        simulatedPressureInHectopascals,
        simulatedHumidityInPercent,
        simulatedBatteryVoltageInVolts
    )
    ESP8266_IoT.uploadData()
    basic.pause(900000)
})
```

3. Vuelve a **Bloques** y cambia, igual que en la etapa 2, la temperatura y las variables inventadas por los bloques del BMP280 (la humedad se queda como está: ese sensor no la mide).

4. **Pon la hora real.** En la extensión de la IoT:bit busca los bloques del **reloj** (RTC): unos para **poner** la fecha y la hora, y otros para **leer** año, mes, día, hora, minuto y segundo. Cambia los seis primeros ceros de `buildUnixTimestampInSeconds` por los bloques que leen la hora. El último número, el `1`, son las horas que va tu hora por delante de UTC: 1 en invierno y 2 en verano. Pon la hora de tu reloj una sola vez en **al iniciar**, descarga el programa, y después quita ese bloque si tienes la pila CR1220 (así no se pone en hora otra vez al encender). Sin la pila, déjalo: se pondrá la hora cada vez que enciendas, así que descarga el programa justo antes de dejarlo trabajando.

!!! note "🧑 Con un adulto: las claves"

    El adulto escribe en los bloques el **nombre del wifi**, su **contraseña** y la **clave de escritura** de ThingSpeak. No hagas capturas de pantalla de esos bloques.

!!! info "El orden importa"

    El programa hace las cosas en este orden: **1)** enciende el módulo wifi, **2)** se conecta al wifi de casa, **3)** se conecta a ThingSpeak, y **4)** manda datos para siempre, cada 15 minutos. Si cambias el orden, no funcionará.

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

    **Es una comprobación aproximada.** El número de la web sigue subiendo cada segundo y el de tu medida es de cuando se midió, así que nunca serán iguales. Una diferencia de unos minutos es normal. Si es de horas, la hora de la micro:bit está mal puesta: mira las horas que va por delante de UTC.

## ¿Lo has conseguido?

- [ ] La pantalla dice `WiFi OK` (o la micro:bit muestra el ✔).
- [ ] El ensayo de envío directo ha funcionado con el ordenador apagado.
- [ ] Cada medida cae en su campo de ThingSpeak.
- [ ] El Field 1 enseña la hora real de la medida y se parece al timestamp de unixtimestamp.com (la comprobación es aproximada). Si no tienes la pila CR1220, has puesto el reloj en hora al encender.
- [ ] ThingSpeak recibe un punto cada 15 minutos.
- [ ] Al día siguiente, en la gráfica no falta ningún punto.

!!! tip "Para probar más rápido"

    Mientras pruebas, puedes cambiar la pausa a 1 minuto (`60000`). Pero **nunca** a menos de 15 segundos.
