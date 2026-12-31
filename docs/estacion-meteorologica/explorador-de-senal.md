# Explorador de señal: mide la cobertura en el huerto

Antes de llevar la estación al huerto, hay que saber si allí llega la red de móviles. Vas a ser el **explorador de señal**: tú mides y apuntas, y el adulto se ocupa de la energía y de la antena.

## Antes de salir: el programa del explorador

🧒 **Tú**: crea en MakeCode un proyecto **nuevo**, `explorador`, para no tocar el de la estación. Añade las extensiones **Módem**, **Hora de internet** y **BME280**, como en la [etapa 4](etapa-4-red-movil.md#paso-4-el-programa). Los cables son los mismos.

| Dónde | Qué hace |
|---|---|
| **Al iniciar** | **conectar el módem**, con el APN de la SIM |
| **Al presionar el botón A** | Enseña el número de **señal del módem**. Después, un ✔ si **el módem está conectado** y una ✖ si no |
| **Al presionar el botón B** | Pone en hora, manda **un mensaje de prueba** a ThingSpeak y enseña un ✔ si **el último envío ha llegado** o una ✖ si no |

¿Atascado? Está entero en las [soluciones](soluciones.md#explorador). Pruébalo en casa antes de salir.

## Qué lleváis al huerto

- [ ] El módem con la antena puesta y la SIM
- [ ] La micro:bit en la placa Keyestudio, con el sensor y el programa del explorador
- [ ] Una powerbank con dos salidas USB, para el módem y la placa. Sirve la de la [etapa 5](etapa-5-energia-solar.md)
- [ ] La [ficha de diseño](ficha-de-diseno.md) impresa y un lápiz
- [ ] Un metro
- [ ] El móvil, para hacer fotos de dónde estaba la antena

## Cómo se mide

1. Elegid el **sitio exacto** donde irá la estación y tres puntos más alrededor, a unos 5 o 10 pasos.
2. Poned la antena **de pie y a unos 2 metros de altura**, donde irá de verdad. Medir en el suelo sale peor.
3. Encended el módem y la placa y **esperad** a que se vaya la antena. Puede tardar un par de minutos.
4. Pulsa **A** y apunta en la ficha el número de la señal y si está conectado.
5. Repetid las medidas **por la mañana, a mediodía y por la tarde**. La señal cambia a lo largo del día.

## Cómo leer la señal

El número que sale al pulsar **A** va de 0 a 31. Es el mismo que da el comando `AT+CSQ`:

| Número | Señal |
|---|---|
| 15 o más | 🟢 Buena |
| De 10 a 14 | 🟡 Aceptable |
| Menos de 10 | 🔴 Floja |
| 99 | ❓ El módem no lo sabe |

!!! note "🧑 Con un adulto: si no se conecta"

    Con el módem unido al ordenador, como en el [paso 2 de la etapa 4](etapa-4-red-movil.md#paso-2-habla-con-el-modem), el segundo número de `AT+CEREG?` dice qué pasa:

    | Número | Qué significa |
    |---|---|
    | 1 o 5 | ✅ Conectado a la red |
    | 2 | ⏳ Buscando red |
    | 0 | ❌ Sin conectar |
    | 3 | 🚫 La red no le deja entrar |

    `AT+CEREG?` pregunta por la red 4G. Si no está conectado, probad con `AT+CGREG?`, que pregunta por la 2G: los números significan lo mismo.

## La prueba de envío

Tener señal no garantiza que los datos lleguen. En el sitio de la estación:

1. 🧒 **Tú**: pulsa **B** y espera al ✔ o a la ✖. Espera **20 segundos** antes de volver a pulsar. Hazlo **10 veces**.
2. Cuenta cuántas veces ha salido el ✔.
3. En casa, comprueba en ThingSpeak que han llegado los mismos.

!!! note "🧑 Con un adulto: ¿4G o 2G?"

    El módem elige solo: usa **4G** y, donde no llega, **2G**. Para saber cuál usa en el huerto, conectadlo al ordenador y escribid `AT+CPSI?`: en la respuesta pone `LTE` si es 4G y `GSM` si es 2G. Apuntadlo en la ficha. Si es 2G, buscad un sitio mejor para la antena: esa red es antigua y las compañías la van a apagar.

## Apunta los resultados

Todo va en el **apartado 6** de la [ficha de diseño](ficha-de-diseno.md): la señal de cada punto a cada hora, los envíos que llegan y el sitio elegido.

## ¿Qué hacemos con los resultados?

| Si sale... | Entonces... |
|---|---|
| 🟢 Señal de 15 o más y llegan 9 o 10 envíos | ¡Perfecto! Se puede instalar ahí |
| 🟡 Señal de 10 a 14 y los envíos llegan | Vale, pero pon la antena lo más alta posible |
| 🔴 Señal de menos de 10, o se conecta y se desconecta | Probad con la antena más alta o en otro sitio |
| ❌ No se conecta nunca | El adulto habla con la empresa de la SIM o prueba otra SIM |

!!! tip "Prueba final de 24 horas"

    Con la estación montada y mandando cada 15 minutos, déjala un día entero. Al día siguiente, cuenta los puntos de ThingSpeak: deberían ser **96** (4 por hora × 24 horas). Si llegan menos de 91, hay algo que arreglar antes de dejarla en el huerto. Apúntalo en el apartado 7 de la ficha.
