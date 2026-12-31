# Estación meteorológica (IoT)

¿Quieres saber qué tiempo hace en el huerto sin tener que ir? En este proyecto vas a construir una **estación meteorológica**: un aparato que mide el aire, funciona con la energía del sol y te manda las medidas al móvil.

## Qué hace la estación

| Mide | Para saber... |
|---|---|
| 🌡️ **Temperatura** | si hace frío o calor |
| 🎈 **Presión** | si viene mal tiempo: cuando baja, suele llover |
| 💧 **Humedad** | cuánta agua hay en el aire |

Cada 15 minutos, la estación sube las medidas a internet. Desde el móvil puedes ver las gráficas del día, de la semana o del mes.

## Qué vas a aprender

- A **programar** la micro:bit con MakeCode.
- A **conectar un sensor** y leer sus medidas.
- Cómo viajan los datos por **internet**, por el **wifi** y por la **red de móviles**.
- Cómo se aprovecha la **energía del sol** con un panel y una powerbank.
- A trabajar como un **científico**: probar, medir, apuntar y mejorar.

## Cómo está organizado

Primero, en la **etapa 0**, preparas el sitio de internet donde se guardarán las medidas y lo pruebas con unas medidas que escribes tú. Luego construirás la estación en cinco etapas. Empiezas sin cables, en la pantalla del ordenador, y terminas con la estación funcionando sola en el huerto:

1. **Simulador:** pruebas el programa sin cables y subes tus primeras medidas a internet.
2. **Primer sensor:** mides el aire de verdad, con la micro:bit conectada al ordenador.
3. **Wifi:** la estación manda los datos sola, sin ordenador.
4. **Red de móviles:** la estación funciona donde no hay wifi.
5. **Energía del sol:** la estación ya no necesita enchufes.

No hay prisa. Cada etapa tiene que funcionar **un día entero** antes de pasar a la siguiente. Los resultados, como los datos que gasta la estación, se apuntan en la [ficha de diseño](ficha-de-diseno.md).

Algunas partes las hace un adulto, como el módem y la powerbank. Las instrucciones te avisan en cada paso de quién lo hace.

[Empezar a construir →](antes-de-empezar.md){ .md-button .md-button--primary }

## Pedir ayuda a una inteligencia artificial

Si te atascas, puedes pedir ayuda a una **inteligencia artificial** (IA), como Claude o ChatGPT. Hazlo siempre **con un adulto**.

Lo más importante es **darle el enlace de la página de las instrucciones en la que estás**. La IA no sabe nada de tu estación: no sabe qué placas tienes, cómo las has conectado ni qué programa usas. Si lee las instrucciones, entenderá tu proyecto y te ayudará mucho mejor.

### Paso 1: copia el enlace de la página

Cada etapa tiene su propia página. Abre la de la etapa en la que estás y copia su dirección, que está arriba del todo en el navegador. Por ejemplo, esta es la de la etapa 3:

```
https://cenieto.github.io/microbit-projects/estacion-meteorologica/etapa-3-wifi/
```

Si la IA tiene que entender el proyecto entero, dale también el enlace de esta página de presentación:

```
https://cenieto.github.io/microbit-projects/estacion-meteorologica/
```

### Paso 2: explica tu problema

Pega el enlace al principio de tu pregunta y cuenta tres cosas:

1. **En qué etapa y en qué paso estás.**
2. **Qué esperabas que pasara.**
3. **Qué ha pasado de verdad.** Si sale un mensaje de error, cópialo entero.

Por ejemplo:

```
Estoy construyendo esta estación meteorológica con una micro:bit:
https://cenieto.github.io/microbit-projects/estacion-meteorologica/etapa-3-wifi/

Estoy en la etapa 3, paso 3. Esperaba que saliera un ✔ en las luces de la
micro:bit, pero sale una ✖. ¿Qué puedo revisar?
```

!!! tip "Si la IA no puede abrir el enlace"

    Algunas IA no pueden entrar en páginas web. Si te contesta que no puede abrir el enlace, copia el texto de la página de tu etapa y pégalo en tu pregunta.

!!! danger "Nunca le des a la IA tus claves"

    Antes de pegar un programa, **borra la clave de ThingSpeak, el nombre del wifi y su contraseña**. Pon en su lugar algo como `MI_CLAVE`. La IA no necesita tus claves para ayudarte.

!!! warning "La IA también se equivoca"

    La IA puede darte una respuesta equivocada aunque parezca muy segura. Antes de cambiar cables o de tocar el módem o la powerbank, **enséñale la respuesta a un adulto**. Y si algo que te dice no coincide con las instrucciones, haz caso a las instrucciones.
