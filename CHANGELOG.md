## v0.5.1 — Identidad visual DeckListo

- Sustituido el nombre genérico por **DeckListo** en el título de la pestaña y el encabezado.
- Añadido el lema «Tu mazo, listo para el torneo».
- Añadida firma discreta «By Alejandro» al pie de la aplicación; se oculta en impresión.
- No se modificó la lógica de lectura, validación ni exportación.

# Changelog

## v0.5.0 — Fase 5: preparación de publicación

- Separados HTML, CSS y JavaScript en archivos independientes.
- Añadidos `netlify.toml` para publicar desde la raíz y `_headers` con cabeceras básicas de seguridad.
- Extraído el fondo del formulario a `assets/formulario-oficial-2026.png`, conservando 2481 × 3508 px y 300 DPI.
- Añadida documentación de estructura, despliegue estático y privacidad.
- Los datos del jugador y la lista no se transmiten a servicios remotos mediante el código de la aplicación.

## v0.4.1 — Corrección de casillas de formato

- El formulario ya no marca Standard automáticamente al abrirse.
- El usuario debe elegir Standard o Expanded.
- Ajustadas las coordenadas de las marcas vectoriales para que queden centradas dentro de los cuadrados impresos.
- La exportación se bloquea mientras no se seleccione un formato.

