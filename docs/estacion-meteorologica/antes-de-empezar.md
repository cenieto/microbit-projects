# Cómo construir tu estación meteorológica

¡Hola! En esta guía vas a construir, paso a paso, una **estación meteorológica** de verdad. Es un aparato que mide el tiempo que hace y te lo enseña en el móvil, estés donde estés.

Tu estación medirá tres cosas:

| Qué mide | Qué significa | En qué unidad |
|---|---|---|
| 🌡️ **Temperatura** | Si hace frío o calor | grados (°C) |
| 🎈 **Presión** | Cuánto "pesa" el aire. Si baja, suele venir mal tiempo | hectopascales (hPa) |
| 💧 **Humedad** | Cuánta agua hay en el aire | tanto por ciento (%) |

Al final, la estación vivirá en el huerto, funcionará con el sol y mandará los datos por la red de móviles.

## Cómo viajan los datos

Los datos hacen un viaje largo, como una carrera de relevos:

```
Sensor ──► micro:bit ──► internet ──► ThingSpeak ──► Grafana ──► tu móvil
```

1. El **sensor BMP280** mide el aire: la temperatura y la presión. (La humedad solo la miden otros sensores, como el BME280. Con el BMP280, ese número será inventado.)
2. La **micro:bit** lee el sensor y prepara un mensaje con las medidas.
3. El mensaje viaja por **internet**: primero a través del ordenador, luego por el wifi de casa y al final por la red de móviles.
4. **ThingSpeak** es una web que guarda todas las medidas.
5. **Grafana** es otra web que convierte las medidas en gráficas bonitas.
6. Tú las miras en el **móvil**.

## Las reglas de oro

!!! warning "Antes de empezar, lee esto"

    - **Trabaja siempre con un adulto.** Cuando veas el aviso 🧑 **Con un adulto**, esa parte la hace o la vigila el adulto.
    - **Desenchufa antes de conectar cables.** Nunca muevas cables con la placa encendida.
    - **Una etapa cada vez.** No pases a la siguiente etapa hasta que la anterior funcione **un día entero** sin fallos.
    - **La clave de ThingSpeak es secreta**, como una contraseña. No la enseñes en fotos ni la escribas en papeles que vayan a ver otras personas.

## Las etapas

Vas a construir la estación en cinco etapas, después de una etapa 0 para preparar ThingSpeak. Cada una añade algo nuevo:

| Etapa | Qué vas a hacer | ¿Cuándo está terminada? |
|---|---|---|
| [0](etapa-0-thingspeak.md) | Crear el canal de ThingSpeak y enviarle unas medidas escritas a mano | Ves tus medidas de prueba en ThingSpeak |
| [1](etapa-1-simulador.md) | Probar el programa en el simulador, sin cables, y subir sus medidas a ThingSpeak | Ves las medidas del simulador en ThingSpeak |
| [2](etapa-2-sensor.md) | Conectar el sensor y mandar los datos por el cable del ordenador | Llegan medidas de verdad a ThingSpeak |
| [3](etapa-3-wifi.md) | Mandar los datos por el wifi, sin ordenador | Llegan datos con el ordenador apagado |
| [4](etapa-4-red-movil.md) | Mandar los datos por la red de móviles | Llegan datos con el wifi apagado |
| [5](etapa-5-energia-solar.md) | Hacer que funcione con el sol | Aguanta varios días sola en el huerto |

!!! tip "Tu cuaderno de científico"

    Ten a mano una libreta. Apunta la fecha, lo que hiciste en cada etapa, lo que falló y cómo lo arreglaste. Los científicos de verdad lo hacen siempre.

    Además hay una [ficha de diseño](ficha-de-diseno.md) donde apuntar los resultados: el mapeo de los campos y cuántos datos gasta tu estación.

¿Lo tienes todo claro? Pues [empieza por la etapa 0](etapa-0-thingspeak.md). ¡Adelante!
