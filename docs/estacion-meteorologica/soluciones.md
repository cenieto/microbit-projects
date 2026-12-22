# Soluciones de los retos

!!! warning "¡Alto ahí!"

    ¿Lo has intentado de verdad? Los programadores también se atascan, y lo que hacen es probar, equivocarse y volver a probar. Si todavía no lo has intentado un buen rato, vuelve al reto y prueba una vez más. Las pistas te pueden ayudar.

Cada reto tiene **muchas soluciones correctas**. Aquí tienes algunas. Si la tuya es distinta pero hace lo que pide el reto, ¡también vale!

Para usar una solución, cambia en MakeCode de **Bloques** a **JavaScript**, pega el programa y vuelve a **Bloques** para ver cómo queda.

## Reto 1: inventa las medidas { #reto-1 }

Vuelve al [reto 1, en la etapa 1](etapa-1-simulador.md).

??? success "Solución A: la presión la controlas tú con los botones"

    El botón **A** sube la presión y el botón **B** la baja. La humedad no cambia.

    ```typescript
    let simulatedPressureInHectopascals: number = 1013
    let simulatedHumidityInPercent: number = 50
    let simulatedBatteryVoltageInVolts: number = 3.9

    input.onButtonPressed(Button.A, function () {
        simulatedPressureInHectopascals += 1
    })
    input.onButtonPressed(Button.B, function () {
        simulatedPressureInHectopascals -= 1
    })

    basic.forever(function () {
        serial.writeLine(
            "T=" + input.temperature() +
            ",P=" + simulatedPressureInHectopascals +
            ",H=" + simulatedHumidityInPercent +
            ",B=" + simulatedBatteryVoltageInVolts
        )
        basic.pause(20000)
    })
    ```

??? success "Solución B: la suerte decide"

    Cada vez, la presión cambia un poquito al azar, y la humedad también. El bloque **limitar** evita que la humedad baje de 0 o pase de 100.

    ```typescript
    let simulatedPressureInHectopascals: number = 1013
    let simulatedHumidityInPercent: number = 50
    let simulatedBatteryVoltageInVolts: number = 3.9

    basic.forever(function () {
        simulatedPressureInHectopascals += randint(-1, 1)
        simulatedHumidityInPercent = Math.constrain(
            simulatedHumidityInPercent + randint(-2, 2),
            0,
            100
        )
        serial.writeLine(
            "T=" + input.temperature() +
            ",P=" + simulatedPressureInHectopascals +
            ",H=" + simulatedHumidityInPercent +
            ",B=" + simulatedBatteryVoltageInVolts
        )
        basic.pause(20000)
    })
    ```

!!! tip "Para los más valientes"

    - Junta las dos soluciones: que la presión cambie al azar, pero que con los botones puedas provocar una **tormenta** (la presión baja mucho de golpe).
    - En la naturaleza, cuando la temperatura sube, la humedad suele bajar. ¿Sabrías hacer que tu humedad inventada dependa de la temperatura?

## Reto 2: sin pantalla OLED { #reto-2 }

Vuelve al [reto 2, en la etapa 3](etapa-3-wifi.md).

??? success "Solución"

    Quita la línea `OLED.init(128, 64)` del principio y cambia el bloque que comprueba el wifi por este:

    ```typescript
    let isWifiConnected: boolean = ESP8266_IoT.wifiState(true)
    if (isWifiConnected) {
        basic.showIcon(IconNames.Yes)
    } else {
        basic.showIcon(IconNames.No)
    }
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
