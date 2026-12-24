# Ficha de diseño

Esta es la **hoja donde apuntas los resultados** de tu estación. Los ingenieros hacen una igual con cada aparato que diseñan. Imprímela o cópiala en tu cuaderno de científico, y ve rellenándola etapa a etapa.

📄 **[Descarga la ficha en PDF](ficha-de-diseno.pdf)** para imprimirla y rellenarla a mano.

!!! danger "La clave no se apunta aquí"

    La **Write API Key** es secreta. En la ficha va el número del canal, que no es secreto, pero **nunca la clave**.

## 1. Mi canal y qué guarda cada campo

| Dato | Lo que apunto |
|---|---|
| Número del canal (*Channel ID*) | |
| Nombre de mi estación | |

Cada **campo** del canal guarda una medida, y la micro:bit la escribe con el nombre de su campo. Este **mapeo** es el mismo en todas las etapas: ¡no lo cambies!

| Campo de ThingSpeak | Nombre en la línea de la micro:bit | Qué guarda |
|---|---|---|
| Field 1 | `field1` | La hora real de la medición, como un **timestamp Unix** en segundos (UTC): la escribe MakeCode |
| Field 2 | `field2` | Temperatura, en grados (°C) |
| Field 3 | `field3` | Presión, en hectopascales (hPa) |
| Field 4 | `field4` | Humedad, en tanto por ciento (%) |
| Field 5 | `field5` | Batería, en voltios (V) |

## 2. Cuántos datos gasta mi estación

El programa `estacion-thingspeak.exe` te dice cuántos datos gasta cada mensaje. Cuenta **todo lo que viaja por la conexión**, incluido el saludo con el que empieza cada envío. Es importante porque la red de móviles **se paga por los datos que se gastan**. Con estos números, el adulto elegirá la tarifa.

Apunta lo que dice el programa cuando termina:

| | Etapa 0 | Etapa 1 | Etapa 2 |
|---|---|---|---|
| Mensajes enviados | | | |
| Consumo total (MB) | | | |
| **Consumo medio por mensaje (KB)** | | | |
| Consumo al día, al ritmo de la prueba (MB) | | | |

!!! info "¿KB y MB?"

    Un **KB** (kilobyte) son 1000 bytes. Un **MB** (megabyte) son 1000 KB. Un mensaje gasta unos pocos KB, ¡pero hay muchos mensajes!

## 3. Haz las cuentas

Con el **consumo medio por mensaje** de la etapa 0, calcula cuántos datos gastaría tu estación en un día y en 30 días. Para pasar de KB a MB, divide entre 1000.

1. **Un mensaje cada minuto.** Un día tiene 24 horas y cada hora tiene 60 minutos, así que hay **1440** mensajes al día.
2. **Un mensaje cada hora.** Hay **24** mensajes al día.

| | Mensajes al día | Consumo al día (MB) | Consumo en 30 días (MB) |
|---|---|---|---|
| Un mensaje al minuto | 1440 | | |
| Un mensaje a la hora | 24 | | |
| Un mensaje cada 15 minutos (el de tu estación) | 96 | | |

??? tip "Un ejemplo con números inventados"

    Si cada mensaje gastara **5 KB**:

    - Al minuto: 5 KB × 1440 = 7200 KB, que son **7,2 MB al día** y 7,2 × 30 = **216 MB en 30 días**.
    - A la hora: 5 KB × 24 = 120 KB, que son **0,12 MB al día** y 0,12 × 30 = **3,6 MB en 30 días**.

    Los números de tu estación serán distintos: usa los tuyos.

Cuando tengas la etapa 2, vuelve a calcular los 30 días con los **mismos ritmos** (uno al minuto y uno a la hora) y compara con los de la etapa 0. ¿Gasta lo mismo un mensaje con medidas inventadas que con medidas de verdad?

!!! question "Piensa"

    - ¿Cuánto cambia el gasto de 30 días entre mandar un mensaje cada minuto y mandarlo cada hora?
    - ¿Qué ritmo de envío necesita tu estación para saber el tiempo del huerto? ¿Hace falta un mensaje cada minuto?

## 4. Comprobación de los datos

En cada etapa, mira en ThingSpeak que cada medida ha caído en **su** campo.

| Medida | Valor que envié | Campo donde lo veo en ThingSpeak | ¿Coincide? |
|---|---|---|---|
| `field1` (hora) | | Field 1 | |
| `field2` (temperatura) | | Field 2 | |
| `field3` (presión) | | Field 3 | |
| `field4` (humedad) | | Field 4 | |
| `field5` (batería) | | Field 5 | |

## 5. Mis resultados, etapa a etapa

| Etapa | Fecha | ¿Ha funcionado un día entero? | Lo que ha fallado y cómo lo arreglé |
|---|---|---|---|
| 0: ThingSpeak | | | |
| 1: simulador | | | |
| 2: sensor | | | |
| 3: wifi | | | |

## ¿Lo has conseguido?

- [ ] Tengo apuntado el número de mi canal y el mapeo de los campos.
- [ ] Tengo el consumo medio por mensaje de la etapa 0.
- [ ] He calculado el consumo de un día y de 30 días para un mensaje al minuto y uno a la hora.
- [ ] He comprobado que cada variable cae en su campo.
