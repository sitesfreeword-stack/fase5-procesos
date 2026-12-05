# Foco, Pulso y Mente

Wiki de la Fase 5 del curso Procesos Psicológicos (402537623), UNAD. Sitio estático en español, adaptable a celular y escritorio, preparado para abrirse localmente o publicarse en GitHub Pages.

## Contenido

- `index.html`: página con las ocho secciones académicas.
- `css/estilos.css`: estilos, diseño adaptable y preferencias de movimiento reducido.
- `js/main.js`: navegación, progreso, hilo SVG, curva interactiva, video y ampliación de la reflexión.
- `juego/reto.html`: actividad interactiva de tres niveles, integrada mediante iframe.
- `img/figura1_integracion.png` y `img/figura2_cuadro.png`: figuras requeridas.
- `img/og-portada.png` y `img/favicon.svg`: imagen para compartir y favicon. La versión vectorial fuente de la portada también está en `img/og-portada.svg`.

## Abrir la wiki

Abre `index.html` en un navegador. No requiere instalación, compilación ni servidor. La página usa Google Fonts cuando hay conexión; las fuentes de respaldo se activan si no están disponibles.

## Completar antes de entregar

1. Graba y sube el video propio a YouTube. En `js/main.js`, asigna el ID del video a `VIDEO_ID` (solo el identificador, no la URL completa).
2. La reflexión manuscrita está incluida en dos imágenes recortadas y organizadas en orden de lectura dentro de `img/`.
3. Actualiza `og:image` en `index.html` si reemplazas la portada.

El video propio aún debe añadirse cuando esté publicado en YouTube. La transcripción y las dos páginas manuscritas de la reflexión ya están integradas.

## Publicar en GitHub Pages

1. Crea un repositorio público llamado `fase5-procesos`.
2. Sube el contenido de esta carpeta a la raíz del repositorio y confirma los cambios en la rama `main`.
3. En **Settings → Pages**, selecciona la rama `main` y la carpeta `/(root)`.
4. Espera a que GitHub Pages publique el sitio y revisa el enlace en una ventana privada, tanto en computador como en celular.
5. Comparte el enlace publicado en el foro y agrégalo al documento Word de entrega.

Las rutas del sitio son relativas para que funcione bajo una ruta de repositorio en GitHub Pages.
