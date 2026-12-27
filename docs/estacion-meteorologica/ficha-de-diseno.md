# Ficha de diseño

Esta es la **hoja donde apuntas los resultados** de tu equipo de medida. Los ingenieros hacen una igual con cada aparato que diseñan. Imprímela y ve rellenándola etapa a etapa.

📄 **[Descarga la ficha en PDF](ficha-de-diseno.pdf)** para imprimirla y rellenarla a mano.

!!! danger "La clave no se apunta aquí"

    La **Write API Key** es secreta. En la ficha va el número del canal, que no es secreto, pero **nunca la clave**.

## 1. Mi canal y qué guarda cada campo

| Dato | Lo que apunto |
|---|---|
| Número del canal (*Channel ID*) | |
| Nombre de mi equipo | |

Cada **campo** del canal guarda una medida, y la micro:bit la escribe con el nombre de su campo. Este **mapeo** es el mismo en todas las etapas: ¡no lo cambies!

| Campo de ThingSpeak | Nombre en la línea | Qué guarda |
|---|---|---|
| Field 1 | `field1` | La hora real de la medición, como un **timestamp Unix**: los segundos desde el 1 de enero de 1970, en UTC. La escribe la micro:bit |
| Field 2 | `field2` | Temperatura, en grados (°C) |
| Field 3 | `field3` | Presión, en hectopascales (hPa) |
| Field 4 | `field4` | Humedad, en tanto por ciento (%) |
| Field 5 | `field5` | Batería, en voltios (V). Hasta la etapa 5 siempre vale 3.9 |

## 2. Cuántos datos gasta mi equipo

El programa que sube las medidas te dice cuántos datos gasta cada mensaje. Cuenta también el saludo con el que empieza cada envío. Es importante porque la red de móviles **se paga por los datos que se gastan**. Con estos números, el adulto elegirá la tarifa.

En las etapas 0 y 1, copia el resumen que sale al terminar. En la etapa 2, copia lo último que haya escrito el programa antes de pulsar **Parar**.

| | Etapa 0 | Etapa 1 | Etapa 2 |
|---|---|---|---|
| Mensajes enviados | | | |
| Consumo total (MB) | | | |
| **Consumo medio por mensaje (KB)** | | | |
| Consumo al día, al ritmo de la prueba (MB) | | | |

!!! info "¿KB y MB?"

    Un **KB** (kilobyte) son 1000 bytes. Un **MB** (megabyte) son 1000 KB. Un mensaje gasta unos pocos KB, ¡pero hay muchos mensajes!

## 3. Haz las cuentas

¿Cuántos datos gastaría tu equipo en un día y en 30 días? Usa el **consumo medio por mensaje**:

1. Multiplica los KB de un mensaje por los mensajes que hay en un día.
2. Divide entre 1000 para pasar de KB a MB. Ese es el consumo de **un día**.
3. Multiplica por 30. Ese es el consumo de **30 días**.

**Con el consumo de la etapa 0:**

| Ritmo | Mensajes al día | En un día (MB) | En 30 días (MB) |
|---|---|---|---|
| Un mensaje al minuto | 1440 | | |
| Un mensaje a la hora | 24 | | |
| Un mensaje cada 15 minutos (el de tu equipo) | 96 | | |

**Con el consumo de la etapa 2:**

| Ritmo | Mensajes al día | En un día (MB) | En 30 días (MB) |
|---|---|---|---|
| Un mensaje al minuto | 1440 | | |
| Un mensaje a la hora | 24 | | |
| Un mensaje cada 15 minutos (el de tu equipo) | 96 | | |

!!! tip "Un ejemplo con números inventados"

    Si cada mensaje gastara **5 KB**, a un mensaje por hora serían 5 × 24 = 120 KB, que son **0,12 MB al día**. En 30 días, 0,12 × 30 = **3,6 MB**. Tus números serán distintos: usa los tuyos.

**Piensa y contesta:**

| Pregunta | Mi respuesta |
|---|---|
| ¿Gasta lo mismo un mensaje con medidas inventadas que con medidas de verdad? | |
| ¿Cuánto cambia el gasto de 30 días entre un mensaje al minuto y uno a la hora? | |
| ¿Qué ritmo necesitas para ver cómo cambian las medidas? ¿Hace falta un mensaje al minuto? | |

## 4. Comprobación de los datos

En cada etapa, mira en ThingSpeak el último punto de cada gráfica. Apunta su valor y pon un ✔ si la medida ha caído en **su** campo.

| Medida | Campo | Etapa 0 | Etapa 1 | Etapa 2 | Etapa 3 |
|---|---|---|---|---|---|
| Hora | Field 1 | | | | |
| Temperatura | Field 2 | | | | |
| Presión | Field 3 | | | | |
| Humedad | Field 4 | | | | |
| Batería | Field 5 | | | | |

!!! tip "¿Es la hora correcta?"

    Desde la etapa 1, compara el Field 1 con el número de [unixtimestamp.com](https://www.unixtimestamp.com/). Es una comprobación aproximada: unos minutos de diferencia son normales. Si es de horas, la hora de la micro:bit está mal puesta.

## 5. Mis resultados, etapa a etapa

| Etapa | Fecha | ¿Ha funcionado un día entero? | Lo que ha fallado y cómo lo arreglé |
|---|---|---|---|
| 0: ThingSpeak | | | |
| 1: simulador | | | |
| 2: sensor | | | |
| 3: wifi | | | |
| 4: red de móviles | | | |
| 5: energía solar | | | |

## 6. Etapa 4: el explorador de señal

Antes de instalar tu equipo, mide si llega la red de móviles. Cómo se hace está en la página **Explorador de señal**.

| Dato | Lo que apunto |
|---|---|
| Fecha y tiempo que hace | |
| Altura de la antena (m) | |
| Empresa de la tarjeta SIM | |
| Tipo de red (LTE-M o NB-IoT) | |

**La señal en cada punto.** Pulsa **A** y apunta el número. Pon al lado un ✔ si está conectado y una ✖ si no.

| Punto | Dónde está | Mañana | Mediodía | Tarde |
|---|---|---|---|---|
| 1: el sitio elegido | | | | |
| 2 | | | | |
| 3 | | | | |
| 4 | | | | |

De 15 a 31 es buena; de 10 a 14, aceptable; menos de 10, floja. Un 99 quiere decir que el módem no la sabe.

**La prueba de envío.** Pulsa **B** 10 veces, con 20 segundos entre una y otra. Si probáis los dos tipos de red, rellena las dos filas.

| Tipo de red | Punto | Envíos con ✔ (de 10) | Han llegado a ThingSpeak (de 10) |
|---|---|---|---|
| LTE-M | | | |
| NB-IoT | | | |

**Mi conclusión:**

| Pregunta | Mi respuesta |
|---|---|
| ¿En qué punto hay mejor señal? | |
| ¿A qué hora ha sido peor? | |
| ¿Dónde pongo el equipo y con qué tipo de red? | |

## 7. Etapa 4: ¿llegan todos los mensajes?

Con un mensaje cada 15 minutos, en un día tienen que llegar **96**. Deja el equipo funcionando 24 horas y cuenta los puntos de ThingSpeak.

| Dato | Lo que apunto |
|---|---|
| Mensajes que han llegado | |
| Mensajes que se han perdido (96 menos los que han llegado) | |

Si llegan menos de 91, hay algo que arreglar. Avisa al adulto.

## 8. Etapa 5: la batería cada mañana

Mira en el móvil la batería (Field 5) al despertarte y apúntala durante una semana.

| | Día 1 | Día 2 | Día 3 | Día 4 | Día 5 | Día 6 | Día 7 |
|---|---|---|---|---|---|---|---|
| Fecha | | | | | | | |
| Batería (V) | | | | | | | |

Si cada día amanece un poco más baja, el panel no da suficiente energía. Avisa al adulto.

## ¿Lo has conseguido?

- [ ] Tengo apuntado el número de mi canal, y no he apuntado la clave.
- [ ] Tengo el consumo medio por mensaje de las etapas 0, 1 y 2.
- [ ] He calculado el consumo de un día y de 30 días con los datos de la etapa 0 y de la etapa 2.
- [ ] He comprobado en cada etapa que cada medida cae en su campo.
- [ ] He medido la señal en cuatro puntos y he elegido el mejor.
- [ ] He contado los mensajes que llegan en un día por la red de móviles.
- [ ] He apuntado la batería durante una semana.
