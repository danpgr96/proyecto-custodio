# Mundo Resonante

Sitio web interactivo de **Mundo Resonante** (vinculado a *Proyecto Custodio*), con navegación por pestañas a pantalla completa, un globo 3D interactivo de academias, un quiz de iniciación (*Primera Reverberación*) con detección/selección de país y un apartado de comunidad y redes sociales.

## Estructura del proyecto

- `index.html` (`index_2.html` en el historial de trabajo): estructura principal de la aplicación dividida en seis pantallas (`Inicio`, `Sobre mí`, `Academias`, `Quiz`, `Lore` y `Redes Sociales`), cabecera fija con enlaces rápidos y bandera de país, y pie de página global.
- `css/estilos.css` (`estilos_3.css` en el historial de trabajo): sistema de diseño arcano mediante variables CSS (`--oro`, `--amatista`, `--astral`, `--bg-principal`, tipografías `Cinzel` / `Cormorant Garamond`), maquetación responsiva, estilos del globo, tarjetas de novedades, cuestionario y tarjeta de resultado por orden.
- `js/app.js`: lógica principal de navegación y reinicio de vistas, inicialización del globo con `globe.gl` y textura generada en canvas, selector de países con banderas (`flagcdn.com`) y geolocalización aproximada, motor del quiz (barajado, cálculo de vínculo/orden y banners por orden) y gestión de tooltips de enlaces.
- Scripts de datos referenciados por `index.html` (no incluidos en los adjuntos de esta sesión):
  - `js/academias.js`: catálogo de academias (`academias`) y resolución por país (`obtenerAcademiaPorPais`).
  - `js/preguntas.js`: banco de preguntas (`preguntasQuiz`) e información de divinidades/órdenes (`DIVINIDADES_INFO`).
  - `js/banners.js`: configuración de banners por orden (`BANNERS_POR_ORDEN`).
- Recursos estáticos referenciados:
  - `img/BANNER_INICIO.png` (logotipo/banner superior).
  - Imágenes de banners por orden y favicon SVG embebido.

## Funcionalidades principales

1. **Navegación por pestañas sin recarga**: cambio entre *Inicio*, *Sobre mí*, *Academias*, *Quiz*, *Lore* y *Redes Sociales*, reiniciando el estado de la vista activa.
2. **Globo mágico de academias (`#academias`)**: renderizado con `globe.gl`, anillos astrológicos, marcadores interactivos con icono de corbata, enfoque automático al seleccionar una academia y panel lateral/inferior con coordenadas.
3. **Quiz de iniciación (`#quiz`)**:
   - Paso previo de registro con nombre y país (con detección por navegador/IP y selector desplegable con banderas).
   - Cuestionario con barra de progreso, contador de respondidas y soporte para preguntas dinámicas según el orden predominante.
   - Pantalla de veredicto con banner de orden, academia asignada, vínculo divino, resonancia y opción para repetir la prueba.
4. **Comunidad y enlaces (`#redes`)**: accesos a Discord, TikTok, Instagram y enlace de libro en Amazon (con tooltip de *No disponible* mientras esté bloqueado en `enlacesConfig`).

## Ejecución local

Al tratarse de una aplicación web estática (HTML, CSS y JS en el cliente), sírvela con un servidor HTTP local para evitar restricciones de CORS/canvas o carga de recursos:

```bash
# Con Python 3
python -m http.server 8080

# O con Node (npx)
npx serve .
```

Después abre `http://localhost:8080` en el navegador.

## Notas de mantenimiento

- Verifica que existan `js/academias.js`, `js/preguntas.js`, `js/banners.js` y las imágenes en `img/` en las rutas esperadas por `index.html`.
- Para habilitar el enlace de Amazon, actualiza la URL real en `index.html` y cambia `enlacesConfig.amazonLibro.bloqueado` a `false` en `js/app.js`.