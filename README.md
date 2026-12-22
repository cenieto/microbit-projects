# Proyectos con micro:bit

Instrucciones paso a paso para construir proyectos con la [micro:bit](https://microbit.org/es-es/), pensadas para niños de unos 11 años que ya programan en [MakeCode](https://makecode.microbit.org) y trabajan con un adulto.

📖 **Documentación publicada:** <https://cenieto.github.io/microbit-projects/>

## Proyectos

| Proyecto | Descripción |
|---|---|
| [Estación meteorológica](https://cenieto.github.io/microbit-projects/estacion-meteorologica/) | Mide temperatura, presión y humedad, sube los datos a ThingSpeak y los muestra en Grafana. Se construye en 5 etapas: simulador, sensor por USB, wifi, red móvil LTE-M/NB-IoT y energía solar |

## Estructura del repositorio

```
.
├── docs/                    # Documentación en Markdown (MkDocs)
│   ├── index.md             # Portada
│   ├── navigation.md        # Menú raíz (mkdocs-literate-nav)
│   └── estacion-meteorologica/
│       ├── navigation.md    # Menú de la sección
│       └── *.md             # Una página por etapa, más las soluciones
├── mkdocs.yml               # Configuración de MkDocs Material
├── requirements/            # Dependencias de Python
├── Dockerfile               # Imagen con MkDocs
├── stack                    # Script para construir y usar el contenedor
└── .github/workflows/       # Publicación en GitHub Pages
```

## Ver la documentación en local

Hace falta [Docker](https://docs.docker.com/get-docker/). Desde la raíz del repositorio:

```bash
./stack build   # Construye la imagen (solo la primera vez o al cambiar dependencias)
./stack start   # Arranca el contenedor con el repositorio montado en /app
./stack serve   # Sirve la documentación con recarga automática
```

Después abre <http://localhost:8000>. Para parar el servidor, pulsa `Ctrl+C`. Para eliminar el contenedor, ejecuta `./stack stop`.

Otros comandos:

```bash
./stack shell                                   # Abre una terminal dentro del contenedor
docker exec microbit-projects mkdocs build      # Genera el sitio estático en site/
```

## Añadir contenido

- **Una página nueva:** crea el archivo `.md` en la carpeta del proyecto y añádelo a su `navigation.md`. Si no está en ese archivo, no sale en el menú lateral.
- **Un proyecto nuevo:** crea una carpeta en `docs/` con su `index.md` y su `navigation.md`, y enlázala desde [docs/navigation.md](docs/navigation.md).
- **Un reto nuevo:** añade una sección en la página de soluciones del proyecto con un ancla en el título, por ejemplo `## Reto 4: ... { #reto-4 }`, y enlázala desde la etapa con `soluciones.md#reto-4`.

## Publicación

Cada push a `main` publica la documentación en GitHub Pages mediante GitHub Actions.

## Licencia

[Apache 2.0](LICENSE)
