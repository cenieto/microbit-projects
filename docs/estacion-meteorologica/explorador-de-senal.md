# Explorador de señal: mide la cobertura en el huerto

Antes de llevar la estación al huerto, hay que saber si allí llega la red de móviles. Vas a ser el **explorador de señal**: tú mides y apuntas, y el adulto maneja el módem.

## Qué lleváis al huerto

- [ ] El módem con la antena puesta y la SIM
- [ ] Una batería externa USB para el módem
- [ ] El portátil con batería
- [ ] Tu cuaderno y un lápiz
- [ ] Un metro
- [ ] El móvil, para hacer fotos de dónde estaba la antena

## Cómo se mide

1. Elegid el **sitio exacto** donde irá la estación y tres puntos más alrededor, a unos 5 o 10 pasos.
2. Poned la antena **de pie y a unos 2 metros de altura**, donde irá de verdad. Medir en el suelo sale peor.
3. Encended el módem y **esperad 2 minutos** para que encuentre la red.
4. Escribid los comandos y apunta las respuestas en la tabla.
5. Repetid las medidas **por la mañana, a mediodía y por la tarde**. La señal cambia a lo largo del día.

## Cómo leer la señal (`AT+CSQ`)

El primer número de la respuesta dice cuánta señal hay:

| Número | Señal |
|---|---|
| 15 o más | 🟢 Buena |
| De 10 a 14 | 🟡 Aceptable |
| Menos de 10 | 🔴 Floja |
| 99 | ❓ El módem no lo sabe |

Y en `AT+CEREG?`, el segundo número dice si está conectado:

| Número | Qué significa |
|---|---|
| 1 o 5 | ✅ Conectado a la red |
| 2 | ⏳ Buscando red |
| 0 | ❌ Sin conectar |
| 3 | 🚫 La red no le deja entrar |

## Tabla para tu cuaderno

| Punto | Altura de la antena | Hora | Señal (CSQ) | ¿Conectado? (CEREG) | Envíos que llegan (de 10) |
|---|---|---|---|---|---|
| Sitio de la estación | 2 m | | | | |
| Punto 2 | 2 m | | | | |
| Punto 3 | 2 m | | | | |
| Punto 4 | 2 m | | | | |

!!! note "🧑 Con un adulto: la prueba de envío"

    Tener señal no garantiza que los datos lleguen. En el sitio de la estación, el adulto manda **10 mensajes de prueba** a ThingSpeak, con al menos 20 segundos entre uno y otro. Tú cuentas cuántos llegan al canal. El adulto también prueba los dos tipos de red (LTE-M y NB-IoT) y apunta cuál va mejor.

## ¿Qué hacemos con los resultados?

| Si sale... | Entonces... |
|---|---|
| 🟢 Señal de 15 o más y llegan 9 o 10 envíos | ¡Perfecto! Se puede instalar ahí |
| 🟡 Señal de 10 a 14 y los envíos llegan | Vale, pero pon la antena lo más alta posible |
| 🔴 Señal de menos de 10, o se conecta y se desconecta | Probad con la antena más alta, en otro sitio o con el otro tipo de red |
| ❌ No se conecta nunca | El adulto habla con la empresa de la SIM o prueba otra SIM |

!!! tip "Prueba final de 24 horas"

    Con la estación montada y mandando cada 15 minutos, déjala un día entero. Al día siguiente, cuenta los puntos de ThingSpeak: deberían ser **96** (4 por hora × 24 horas). Si llegan menos de 91, hay algo que arreglar antes de dejarla en el huerto.
