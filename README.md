# 🎬 Multimedia IBC · AHS 1984

Página web interactiva dedicada a *American Horror Story: 1984*, hecha con HTML, CSS y JavaScript sin frameworks como práctica de contenido multimedia.

**Demo:** https://multimediaibc.netlify.app/

## Qué incluye

- **Vídeo** con el tráiler de la temporada, póster y subtítulos en inglés y español (WebVTT con estilos por color).
- **Reproductor de audio** con lista de pistas de la banda sonora y botones de pista anterior / siguiente.
- **Galería de imágenes** con zoom al hacer clic y controles de ampliación.
- Diseño adaptable y favicon / manifest para móvil.

## Tecnologías

HTML5 (`<video>`, `<audio>`, `<track>`), CSS3 y JavaScript vanilla.

## Ejecutar en local

Es una web estática: abre `index.html` en el navegador o sirve la carpeta con cualquier servidor estático, por ejemplo:

```bash
npx serve .
```

## Estructura

```
├── index.html
├── styles.css
├── script.js            # Lista de reproducción y zoom de la galería
└── multimedia/
    ├── video/  audio/  img/  subt/  favicon/
```

## Nota

Proyecto educativo sin ánimo de lucro. El tráiler, la música y las imágenes pertenecen a sus respectivos propietarios (FX / 20th Television y los artistas correspondientes).

## Autor

Sergio Reyes · [Portfolio](https://sergio15396.github.io/portfolio/) · [GitHub](https://github.com/sergio15396)
