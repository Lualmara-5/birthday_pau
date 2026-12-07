# Birthday — regalo digital

Proyecto estático en HTML, CSS y JavaScript vanilla. No requiere instalación ni frameworks.

## 1. Estructura

```text
birthday/
├── index.html
├── css/
│   └── styles.css
├── js/
│   ├── main.js
│   └── content.js
├── assets/
│   ├── images/
│   ├── gifs/
│   └── music/
└── README.md
```

## 2. Fotografías: dónde ponerlas

Copia tus archivos dentro de `assets/images/` y conserva exactamente estos nombres:

| Archivo | Ubicación dentro de la experiencia |
|---|---|
| `birthday-cover.jpg` | Fotografía principal de la portada, dentro del marco tipo polaroid |
| `photo-1.jpg` | Mini fotografía junto al regalo |
| `photo-2.jpg` | Segunda mini fotografía junto al regalo |
| `photo-3.jpg` | Fotografía vertical grande del álbum scrapbook |
| `photo-4.jpg` | Fotografía pequeña del álbum |
| `photo-5.jpg` | Fotografía horizontal del álbum |

Al colocar una imagen con el nombre indicado, aparecerá automáticamente. Si falta, se muestra un placeholder diseñado; no queda una imagen rota. Puedes reemplazar una foto por otra manteniendo el mismo nombre y no necesitas editar código.

Recomendaciones:
- `birthday-cover.jpg`: vertical o cuadrada.
- `photo-1.jpg` y `photo-2.jpg`: cuadradas o verticales.
- `photo-3.jpg`: vertical.
- `photo-4.jpg`: cuadrada o vertical.
- `photo-5.jpg`: horizontal.

## 3. Música

Coloca tu archivo de audio en:

`assets/music/birthday-song.mp3`

El reproductor está en la barra superior. Tiene reproducir/pausar, indicador animado y volumen inicial moderado (42%). Los navegadores bloquean el autoplay sin interacción; por eso la reproducción se intenta después de la primera interacción y también se puede controlar con el botón. Si el MP3 no existe, el resto de la página funciona normalmente.

Para cambiar la canción, reemplaza `birthday-song.mp3` por tu propio MP3 manteniendo el mismo nombre.

## 4. GIFs de Snoopy y Woodstock

Los GIF decorativos se retiraron de las diapositivas 1, 2 y 4 para que la experiencia se vea más limpia. Se conservan únicamente:

- `snoopy-3.gif`: sección de la carta (diapositiva 5).
- `snoopy-2.gif`: despedida (diapositiva 6).

Colócalos en `assets/gifs/` con esos nombres. Si no agregas los archivos locales, se intentará cargar la alternativa externa configurada en el HTML.

## 5. Editar nombre y mensajes

Abre únicamente `js/content.js`. Allí puedes cambiar:
- `name`: nombre o forma de dirigirse a ella. Por defecto: `Mi chica`.
- `signature`: firma.
- `cover`: textos de portada.
- `calendar`: textos del calendario.
- `gift`: textos de la sección de regalo.
- `gallery`: introducción, pies de foto y nota del álbum.
- `letter`: título, párrafos y cierre de la dedicatoria.
- `finale`: título y mensaje final.

Los textos están agrupados por sección. No necesitas buscar ni modificar frases dentro de `index.html`. Para mantener saltos de línea en el título final se admite HTML sencillo en `finale.title` (por defecto ya está configurado).

## 6. Cómo ejecutar

Opción rápida: abre `index.html` con un navegador moderno.

Opción recomendada: abre la carpeta en VS Code y utiliza la extensión **Live Server** (clic derecho en `index.html` → Open with Live Server). También puedes publicar la carpeta completa en GitHub Pages, Netlify o cualquier hosting estático.

No muevas `index.html` fuera de la carpeta del proyecto: las rutas relativas a CSS, JavaScript y assets dependen de esta estructura.

## 7. Navegación e interacción

- Experiencia a pantalla completa, sin marco de modal ni ventana flotante.
- Diseño adaptable a escritorio, tabletas y celulares.
- Botones Back y Next y puntos inferiores.
- Teclas flecha izquierda/derecha, PageUp/PageDown, Home y End.
- Deslizamiento horizontal en pantallas táctiles.
- En pantallas pequeñas, el contenido puede desplazarse verticalmente cuando sea necesario, sin barras de desplazamiento visibles.
- Regalo interactivo: toca, haz clic o pulsa Enter/Espacio para abrirlo.
- Reproductor de música accesible desde la barra superior.

## 8. Notas

- El calendario está configurado para diciembre de 2026 y resalta el día 7.
- El diseño respeta `prefers-reduced-motion`.
- Los GIF de Tenor requieren conexión a internet si no se agregan sus equivalentes locales.
- No se incluyen fotografías personales ni canciones. Los espacios están preparados para tus propios archivos.
