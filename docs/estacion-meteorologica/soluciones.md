# Soluciones de los retos

!!! warning "¡Alto ahí!"

    ¿Lo has intentado de verdad? Los programadores también se atascan, y lo que hacen es probar, equivocarse y volver a probar. Si todavía no lo has intentado un buen rato, vuelve al reto y prueba una vez más. Las pistas te pueden ayudar.

Cada reto tiene **muchas soluciones correctas**. Aquí tienes algunas. Si la tuya es distinta pero hace lo que pide el reto, ¡también vale!

Las soluciones del reto 1 están en **bloques**: constrúyelas tú en MakeCode, bloque a bloque. Las de los demás retos son programas en JavaScript: para usarlas, cambia en MakeCode de **Bloques** a **JavaScript**, pega el programa y vuelve a **Bloques** para ver cómo queda.

## Reto 1: inventa las medidas { #reto-1 }

Vuelve al [reto 1, en la etapa 1](etapa-1-simulador.md).

En los bloques, `horaReal` sale con un número fijo (un timestamp Unix) para poder dibujarlos. En tu programa, pon en su lugar el bloque **hora real** de la extensión, como se explica en [la hora en la etapa 1](etapa-1-simulador.md#la-hora).

??? success "Solución A: la presión la controlas tú con los botones"

    El botón **A** sube la presión y el botón **B** la baja. La humedad no cambia.

    ```blocks
    let presion = 1013
    let humedad = 50
    let bateria = 3.9
    let horaReal = 1798101720
    input.onButtonPressed(Button.A, function () {
        presion += 1
    })
    input.onButtonPressed(Button.B, function () {
        presion += -1
    })
    basic.forever(function () {
        serial.writeLine('{"field1":' + horaReal + ',"field2":' + input.temperature() + ',"field3":' + presion + ',"field4":' + humedad + ',"field5":' + bateria + '}')
        basic.pause(20000)
    })
    ```

??? success "Solución B: la suerte decide"

    Cada vez, la presión cambia un poquito al azar, y la humedad también. El bloque **limitar** evita que la humedad baje de 0 o pase de 100.

    ```blocks
    let presion = 1013
    let humedad = 50
    let bateria = 3.9
    let horaReal = 1798101720
    basic.forever(function () {
        presion += randint(-1, 1)
        humedad = Math.constrain(humedad + randint(-2, 2), 0, 100)
        serial.writeLine('{"field1":' + horaReal + ',"field2":' + input.temperature() + ',"field3":' + presion + ',"field4":' + humedad + ',"field5":' + bateria + '}')
        basic.pause(20000)
    })
    ```

!!! tip "Para los más valientes"

    - Junta las dos soluciones: que la presión cambie al azar, pero que con los botones puedas provocar una **tormenta** (la presión baja mucho de golpe).
    - En la naturaleza, cuando la temperatura sube, la humedad suele bajar. ¿Sabrías hacer que tu humedad inventada dependa de la temperatura?

## Etapa 2: el programa con el sensor { #etapa-2 }

Vuelve a la [etapa 2, paso 2](etapa-2-sensor.md#paso-2-cambia-el-programa).

??? success "El programa entero"

    Necesita las extensiones **BME280** y **hora-internet**.

    ```typescript
    // La batería se mide en la etapa 5: de momento, este número es inventado.
    let simulatedBatteryVoltageInVolts: number = 3.9

    // Dibuja un reloj y espera a que el ordenador diga la hora por el cable USB.
    internetTime.setClockFromComputer()

    basic.forever(function () {
        let timestampInSeconds: number = internetTime.getUnixTimestampInSeconds()
        let temperatureInCelsius: number = BME280.temperature(BME280_T.T_C)
        let pressureInHectopascals: number = BME280.pressure(BME280_P.hPa)
        let humidityInPercent: number = BME280.humidity()
        serial.writeLine("{\"field1\":" + timestampInSeconds + ",\"field2\":" + temperatureInCelsius + ",\"field3\":" + pressureInHectopascals + ",\"field4\":" + humidityInPercent + ",\"field5\":" + simulatedBatteryVoltageInVolts + "}")
        basic.pause(20000)
    })
    ```

## Etapa 3: el programa con wifi { #etapa-3 }

Vuelve a la [etapa 3, paso 2](etapa-3-wifi.md#paso-2-cambia-el-programa).

??? success "El programa entero"

    Necesita las extensiones **ESP8266_IoT**, **BME280** y **hora-internet**.

    ```typescript
    // La batería se mide en la etapa 5: de momento, este número es inventado.
    let simulatedBatteryVoltageInVolts: number = 3.9

    ESP8266_IoT.initWIFI(SerialPin.P8, SerialPin.P12, BaudRate.BaudRate115200)
    ESP8266_IoT.connectWifi("NOMBRE_WIFI", "CLAVE_WIFI")
    ESP8266_IoT.connectThingSpeak()

    basic.forever(function () {
        internetTime.setClockFromWifi()
        if (internetTime.isClockSet()) {
            ESP8266_IoT.setData(
                "TU_CLAVE_DE_ESCRITURA",
                internetTime.getUnixTimestampInSeconds(),
                BME280.temperature(BME280_T.T_C),
                BME280.pressure(BME280_P.hPa),
                BME280.humidity(),
                simulatedBatteryVoltageInVolts
            )
            ESP8266_IoT.uploadData()
            basic.pause(900000)
        }
    })
    ```

## Reto 2: el aviso del wifi { #reto-2 }

Vuelve al [reto 2, en la etapa 3](etapa-3-wifi.md).

??? success "Solución"

    Va en **al iniciar**, justo después de **connect Wifi**. En **Wifi connected** se deja **verdadero**.

    ```typescript
    if (ESP8266_IoT.wifiState(true)) {
        basic.showIcon(IconNames.Yes)
    } else {
        basic.showIcon(IconNames.No)
    }
    ```

## Etapa 4: el programa con el módem { #etapa-4 }

Vuelve a la [etapa 4, paso 4](etapa-4-red-movil.md#paso-4-el-programa).

??? success "El programa entero"

    Necesita las extensiones **modem-sim7000**, **BME280** y **hora-internet**.

    ```typescript
    // La batería se mide en la etapa 5: de momento, este número es inventado.
    let simulatedBatteryVoltageInVolts: number = 3.9

    modem.connect("APN_DE_LA_SIM", SerialPin.P15, SerialPin.P14)

    basic.forever(function () {
        internetTime.setClockFromModem("APN_DE_LA_SIM")
        if (internetTime.isClockSet()) {
            modem.sendToThingSpeak(
                "TU_CLAVE_DE_ESCRITURA",
                internetTime.getUnixTimestampInSeconds(),
                BME280.temperature(BME280_T.T_C),
                BME280.pressure(BME280_P.hPa),
                BME280.humidity(),
                simulatedBatteryVoltageInVolts
            )
            if (modem.hasLastUploadArrived()) {
                basic.showIcon(IconNames.Yes)
            } else {
                basic.showIcon(IconNames.No)
            }
            basic.pause(900000)
        }
    })
    ```

## Explorador de señal: el programa { #explorador }

Vuelve al [explorador de señal](explorador-de-senal.md).

??? success "El programa entero"

    Necesita las extensiones **modem-sim7000**, **BME280** y **hora-internet**.

    ```typescript
    modem.connect("APN_DE_LA_SIM", SerialPin.P15, SerialPin.P14)

    // A: la señal y si está conectado
    input.onButtonPressed(Button.A, function () {
        basic.showNumber(modem.getSignal())
        if (modem.isConnected()) {
            basic.showIcon(IconNames.Yes)
        } else {
            basic.showIcon(IconNames.No)
        }
    })

    // B: un envío de prueba
    input.onButtonPressed(Button.B, function () {
        internetTime.setClockFromModem("APN_DE_LA_SIM")
        modem.sendToThingSpeak(
            "TU_CLAVE_DE_ESCRITURA",
            internetTime.getUnixTimestampInSeconds(),
            BME280.temperature(BME280_T.T_C),
            BME280.pressure(BME280_P.hPa),
            BME280.humidity(),
            3.9
        )
        if (modem.hasLastUploadArrived()) {
            basic.showIcon(IconNames.Yes)
        } else {
            basic.showIcon(IconNames.No)
        }
    })
    ```

## Reto 3: el aviso de batería baja { #reto-3 }

Vuelve al [reto 3, en la etapa 5](etapa-5-energia-solar.md).

??? success "Solución"

    Se guarda en una variable cuánto hay que esperar. Si la batería está baja, se espera una hora (3 600 000 ms). Si no, 15 minutos (900 000 ms).

    ```typescript
    function readBatteryVoltageInVolts(): number {
        let rawBatteryReading: number = pins.analogReadPin(AnalogPin.P1)
        return rawBatteryReading / 1023 * 3.3 * 2
    }

    basic.forever(function () {
        let batteryVoltageInVolts: number = readBatteryVoltageInVolts()

        // Aquí va el envío de las medidas, con batteryVoltageInVolts en el campo 5

        let pauseBetweenUploadsInMilliseconds: number = 900000
        let isBatteryLow: boolean = batteryVoltageInVolts < 3.5
        if (isBatteryLow) {
            basic.showIcon(IconNames.Sad)
            pauseBetweenUploadsInMilliseconds = 3600000
        } else {
            basic.clearScreen()
        }
        basic.pause(pauseBetweenUploadsInMilliseconds)
    })
    ```
