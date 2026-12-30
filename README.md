<div align="center">

# ¿Quién es ese Pokémon?

**Mirá la silueta, elegí entre cuatro nombres y descubrí si acertaste.**
Un juego de adivinanzas hecho con Vue 3 y la [PokéAPI](https://pokeapi.co).

![Vue](https://img.shields.io/badge/Vue-3-42b883?style=for-the-badge&logo=vuedotjs&logoColor=white)
![JavaScript](https://img.shields.io/badge/JavaScript-ES2022-f7df1e?style=for-the-badge&logo=javascript&logoColor=1a1b2e)
![Axios](https://img.shields.io/badge/Axios-1.x-5a29e4?style=for-the-badge&logo=axios&logoColor=white)
![PokéAPI](https://img.shields.io/badge/Pok%C3%A9API-v2-d7263d?style=for-the-badge)
![Docker](https://img.shields.io/badge/Docker-ready-2496ed?style=for-the-badge&logo=docker&logoColor=white)

</div>

---

## 🎮 Cómo se juega

1. En la pantalla aparece la **silueta negra** de un Pokémon al azar.
2. Elegí uno de los **cuatro nombres**, con el mouse o con las teclas **1 a 4**.
3. Un escáner barre la pantalla y **revela al Pokémon a todo color**, con su número de Pokédex y sus tipos.
4. Si acertaste, sube tu **racha**. Si no, vuelve a cero.
5. Apretá **Siguiente Pokémon** (o `Enter`) y seguí jugando.

### 🧩 Pokédle

Elegí el cartucho **Pokédle** arriba de la consola y descubrí el Pokémon secreto en **6 intentos**.

1. Escribí un nombre y elegilo de la lista (flechas y `Enter`, o clic).
2. Cada intento compara tipos, generación, altura y peso con el secreto.
3. Usá las pistas: `✓` correcto, `⇄` el tipo está en la otra posición, `✕` incorrecto, `▲` el secreto tiene más, `▼` tiene menos.

El filtro por generación también limita al Pokémon secreto. Cada juego guarda su propio récord.

## ✨ Qué trae

| | |
|---|---|
| 🕹️ **Consola portátil** | Interfaz con forma de consola roja, pantalla LCD con líneas de barrido y luces que cambian según el resultado. |
| 🔦 **Revelado con escáner** | La imagen a color aparece de abajo hacia arriba detrás de una línea de luz. |
| 🌍 **Filtro por generación** | Jugá con las 9 generaciones juntas o solo con una: Kanto, Johto, Hoenn, Sinnoh, Teselia, Kalos, Alola, Galar o Paldea. |
| 🔥 **Marcador** | Aciertos, racha actual y récord. El récord y la generación elegida se guardan en el navegador. |
| 🏷️ **Tipos en español** | Cada Pokémon revelado muestra sus tipos con el color oficial de cada uno. |
| ⌨️ **Teclado** | Teclas `1`–`4` para responder, `Enter` para el siguiente. Foco visible en todos los controles. |
| 📱 **Responsive** | En pantallas chicas la consola se apila en una columna. |
| ♿ **Movimiento reducido** | Respeta `prefers-reduced-motion` y desactiva las animaciones. |
| 🛟 **Estados claros** | Pokébola girando mientras carga y botón para reintentar si falla la conexión. |

## 🚀 Empezar

Necesitás **Node.js 16 o superior**.

```bash
# Instalar dependencias
npm install

# Servidor de desarrollo con recarga en caliente (http://localhost:8080)
npm run serve

# Build optimizado para producción en /dist
npm run build

# Revisar el código con ESLint
npm run lint
```

### 🐳 Con Docker

```bash
make up      # levanta el contenedor en segundo plano (puerto 8080)
make logs    # sigue los logs
make down    # detiene y elimina el contenedor
```

## 🧠 Cómo funciona

```mermaid
flowchart LR
    A[Elegir generación] --> B[4 IDs al azar<br/>sin repetir]
    B --> C[PokéAPI<br/>/pokemon/:id]
    C --> D[Uno es la respuesta]
    D --> E[Silueta en pantalla]
    E --> F{Elección}
    F -- correcta --> G[Racha +1]
    F -- incorrecta --> H[Racha a 0]
    G --> I[Revelado y tipos]
    H --> I
    I --> B
```

Las cuatro opciones se piden **en paralelo** con `Promise.all`. Si cambiás de generación mientras una ronda está cargando, la respuesta vieja se descarta para que no pise a la nueva.

## 🗂️ Estructura

```text
src/
├── api/
│   └── pokemonApi.js          # Cliente axios apuntando a la PokéAPI
├── components/
│   ├── GameConsole.vue        # Carcasa, marcador y créditos compartidos
│   ├── GameResult.vue         # Resultado y botón para seguir
│   ├── GenerationPicker.vue   # Selector de generación (I a IX)
│   ├── PokedleBoard.vue       # Tablero de intentos y pistas
│   ├── PokemonImage.vue       # Pantalla LCD: silueta, revelado, tipos, carga y error
│   ├── PokemonOptions.vue     # Las cuatro opciones con estado correcto/incorrecto
│   └── PokemonSearch.vue      # Buscador con autocompletado
├── css/
│   ├── animations.css         # Animaciones compartidas y reduced-motion
│   └── styles.css             # Variables de color, tipografía y colores por tipo
├── helpers/
│   ├── getPokemonOptions.js   # Generaciones, IDs al azar y normalización de datos
│   └── pokedle.js             # Búsqueda y comparación de intentos
├── pages/
│   ├── PokedlePage.vue        # Lógica de Pokédle
│   └── PokemonPage.vue        # Lógica de la silueta y teclado
├── App.vue                    # Selector de juego
└── main.js
```

## 🎨 Paleta

| Color | Hex | Uso |
|---|---|---|
| ![](https://img.shields.io/badge/-%20%20%20%20-d7263d?style=flat-square) | `#d7263d` | Carcasa de la consola |
| ![](https://img.shields.io/badge/-%20%20%20%20-cde7e1?style=flat-square) | `#cde7e1` | Pantalla LCD |
| ![](https://img.shields.io/badge/-%20%20%20%20-1a1b2e?style=flat-square) | `#1a1b2e` | Fondo y texto |
| ![](https://img.shields.io/badge/-%20%20%20%20-ffcb3b?style=flat-square) | `#ffcb3b` | Título, racha y foco |
| ![](https://img.shields.io/badge/-%20%20%20%20-2bb673?style=flat-square) | `#2bb673` | Respuesta correcta |

Tipografías: [Bungee](https://fonts.google.com/specimen/Bungee) para títulos y números, [Rubik](https://fonts.google.com/specimen/Rubik) para el resto.

## 🚢 Deploy

El build es estático. `public/_redirects` ya está listo para **Netlify**: subí la carpeta `dist/` o conectá el repo con `npm run build` como comando de build.

## 📜 Créditos

- Datos e imágenes: [PokéAPI](https://pokeapi.co) y [PokeAPI/sprites](https://github.com/PokeAPI/sprites).
- Pokémon y sus nombres son marcas de Nintendo, Game Freak y The Pokémon Company. Este es un proyecto de práctica sin fines comerciales.

<div align="center">

<img src="public/img/favicon/logo_akiradev64_sin_fondo.png" alt="Logo de Adrián Adducchio" width="90" />

Creado con ❤️ por **Adrián Adducchio**

</div>
