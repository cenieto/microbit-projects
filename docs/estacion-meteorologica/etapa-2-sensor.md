# Etapa 2: tu primer sensor de verdad

Ahora la micro:bit va a medir el aire de verdad con el sensor **BME280**. La micro:bit estará conectada al ordenador por el cable USB, y el programa `estacion-thingspeak.exe` de la etapa 1 leerá las medidas por el cable y las subirá a ThingSpeak al momento.

## Qué necesitas

- [ ] La micro:bit V2
- [ ] La placa de expansión Keyestudio
- [ ] El sensor BME280
- [ ] 4 cables Dupont hembra-hembra
- [ ] El cable USB de la micro:bit (uno **de datos**, no solo de carga)

Además, de la etapa 1 necesitas:

- [ ] La **clave de escritura** de tu canal de ThingSpeak
- [ ] El programa `estacion-thingspeak.exe` en tu carpeta `estacion`

## Paso 1: conecta el sensor

!!! danger "Con la micro:bit desenchufada"

    Quita el cable USB antes de conectar nada.

1. Pincha la micro:bit en la placa Keyestudio.
2. Conecta el sensor con los cuatro cables. Fíjate bien en las letras que hay escritas en el sensor y en la placa:

    | Patilla del sensor | Patilla de la placa | Para qué sirve |
    |---|---|---|
    | **VCC** o **3V** | **3V** | Le da energía |
    | **GND** | **GND** | El "menos" de la energía |
    | **SDA** | **P20** | Por aquí viajan los datos |
    | **SCL** | **P19** | Marca el ritmo, como un metrónomo |

!!! tip "Mira las letras de la placa"

    Las letras impresas en la placa se llaman **serigrafía**. Si tu placa Keyestudio pone **SDA** y **SCL** en otro sitio, haz caso a la placa.

3. Pide al adulto que revise los cables antes de enchufar.

## Paso 2: cambia el programa

1. Abre tu proyecto `estacion` en MakeCode.
2. Pulsa **Extensiones** (está en la lista de bloques, abajo), busca `BME280` y añádela.
3. Aparecerá una categoría nueva de bloques. En ella hay bloques para leer la **presión** y la **humedad**.
4. Ahora cambia los números inventados por los de verdad:
    - Donde ponía la variable de **presión**, pon el bloque de presión del BME280.
    - Donde ponía la variable de **humedad**, pon el bloque de humedad del BME280.
    - Si la extensión tiene bloque de temperatura, úsalo también: es más preciso que el termómetro de la micro:bit.
    - La **batería** se queda en `3.9` de momento. La medirás de verdad en la etapa 5.
5. Deja la pausa en **20 segundos** para las pruebas. Cuando todo funcione, cámbiala a **15 minutos**, que son `900000` milisegundos.

!!! tip "Si no encuentras un bloque"

    Cada extensión llama a sus bloques de una forma un poco distinta. Busca en su categoría los que digan *pressure* (presión) y *humidity* (humedad).

## Paso 3: pasa el programa a la micro:bit

1. Conecta la micro:bit al ordenador con el cable USB.
2. En MakeCode pulsa **Descargar**. La micro:bit parpadeará un poco mientras recibe el programa.

## Paso 4: busca el puerto de la micro:bit

El ordenador le da un nombre al cable de la micro:bit, que se llama **puerto**. En Windows es la palabra `COM` y un número, por ejemplo `COM3`. Tienes que averiguar cuál es el tuyo.

1. Haz clic derecho en el botón de **Inicio** de Windows y elige **Administrador de dispositivos**.
2. Abre la sección **Puertos (COM y LPT)**.
3. Desenchufa la micro:bit y mira qué puerto desaparece. Vuelve a enchufarla y mira cuál aparece. ¡Ese es el tuyo! Apúntalo en tu cuaderno.

## Paso 5: haz el puente con el ordenador

Ahora el programa no lee un archivo, sino **el cable**: cada vez que la micro:bit escribe una línea, el programa la sube a ThingSpeak. Por eso se dice que hace de **puente**.

1. Cierra MakeCode en el navegador. Si lo dejas abierto, puede quedarse con el cable y el programa no podrá leerlo.
2. Abre la terminal en tu carpeta `estacion`, como en la etapa 1: escribe `cmd` en la barra de direcciones y pulsa ++enter++.
3. Escribe esta orden, cambiando `TU_CLAVE` por la clave de escritura y `COM3` por tu puerto:

    ```
    estacion-thingspeak.exe usb --clave TU_CLAVE --puerto COM3
    ```

4. Pulsa ++enter++ y espera. Cada vez que llegue una medida, saldrá un mensaje `Entrada ... subida`.
5. Para pararlo, pulsa ++ctrl+c++ en la terminal.

!!! note "🧑 Con un adulto: la prueba de un día"

    Para la prueba de un día entero, el ordenador tiene que estar encendido todo el tiempo. Quitad la suspensión en **Configuración → Sistema → Inicio/apagado y suspensión**, o el ordenador se dormirá y dejará de enviar.

!!! tip "Si sale un error con el puerto"

    - Comprueba que has escrito bien el número del puerto.
    - Comprueba que MakeCode está cerrado.
    - Desenchufa la micro:bit, vuelve a enchufarla y prueba otra vez.

## ¿Lo has conseguido?

- [ ] En la terminal sale `Entrada 1 subida`, luego `Entrada 2 subida`...
- [ ] En ThingSpeak, cada gráfica del canal recibe un punto nuevo.
- [ ] En Grafana, al pulsar **Refresh**, aparecen tus medidas.
- [ ] Sopla con cuidado cerca del sensor: la humedad debería subir un poco.

!!! info "¿Por qué no se sube cada segundo?"

    ThingSpeak gratis solo deja subir un dato **cada 15 segundos**. Si mandas más rápido, **tira los datos sin avisar**. Por eso el programa espera 20 segundos en las pruebas y 15 minutos cuando ya funciona.
