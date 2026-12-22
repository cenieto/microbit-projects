# Etapa 3: sin ordenador, con el wifi de casa

¡Adiós, ordenador! Ahora la micro:bit se conectará sola al wifi y mandará los datos directamente a ThingSpeak.

## Qué necesitas

- [ ] La micro:bit V2 y el sensor BME280
- [ ] La placa wifi **IoT:bit**
- [ ] La pantalla OLED (si la tienes)
- [ ] El cable USB de la micro:bit, para programarla
- [ ] Otro cable USB para la IoT:bit
- [ ] Un cargador USB de pared de 5 V

## Paso 1: monta las placas

1. Saca la micro:bit de la placa Keyestudio y pínchala en la **IoT:bit**. Las dos placas usan el mismo conector, así que **no se pueden usar a la vez**.
2. Conecta el sensor BME280 (y la pantalla OLED, si la tienes) al conector que pone **IIC** en la IoT:bit.

!!! tip "La pila pequeña de la IoT:bit"

    La IoT:bit trae una pila de botón. Solo sirve para un reloj que no vamos a usar. No hace falta ponerla.

## Paso 2: el programa con wifi

1. En MakeCode, añade las **extensiones** de la IoT:bit (la del wifi) y de la pantalla OLED. Pide al adulto que mire en la página del fabricante cuáles son.
2. Cambia a **JavaScript** y copia este programa:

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

ESP8266_IoT.connectThingSpeak()

basic.forever(function () {
    ESP8266_IoT.setData(
        "TU_CLAVE_DE_ESCRITURA",
        control.millis() / 1000,
        input.temperature(),
        simulatedPressureInHectopascals,
        simulatedHumidityInPercent,
        simulatedBatteryVoltageInVolts
    )
    ESP8266_IoT.uploadData()
    basic.pause(900000)
})
```

3. Vuelve a **Bloques** y cambia, igual que en la etapa 2, la temperatura y las variables inventadas por los bloques del BME280.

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

## ¿Lo has conseguido?

- [ ] La pantalla dice `WiFi OK` (o la micro:bit muestra el ✔).
- [ ] ThingSpeak recibe un punto cada 15 minutos.
- [ ] Al día siguiente, en la gráfica no falta ningún punto.

!!! tip "Para probar más rápido"

    Mientras pruebas, puedes cambiar la pausa a 1 minuto (`60000`). Pero **nunca** a menos de 15 segundos.
