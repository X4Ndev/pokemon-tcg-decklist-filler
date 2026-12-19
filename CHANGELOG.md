# Historial de cambios

## v1.0.3 — Ampliación de filas Pokémon (2026-12-19)

- Aumentado de 10 a 11 el máximo de filas Pokémon del formulario.
- Ajustado el renderizado para mostrar la fila adicional.
- Se mantiene el límite original de 18 filas Trainer y 4 filas Energy.

## v1.0.2 — Compatibilidad con encabezados en español (2026-12-19)

- Reconoce las secciones `Entrenador` y `Energía`, además de `Trainer` y `Energy`.
- Reconoce la línea informativa `Cartas totales: 60`.
- Los números declarados en los encabezados pueden representar la cantidad de cartas o la cantidad de filas de la sección.
- Corregida la clasificación de Energías Básicas abreviadas al procesar listas con encabezados en español.

## v1.0.1 — Corrección de Energías Básicas (2026-12-16)

- Reconoce las Energías Básicas escritas con la notación abreviada entre llaves, como `Basic {D} Energy`.
- Mantiene las Energías Especiales, como `Shadow {D} Energy`, sujetas al límite general de cuatro copias.
- No modifica el diseño ni el flujo de uso de la aplicación.

## v1.0.0 — Primera versión estable (2026-12-15)

- Se declara DeckListo como primera versión estable para uso público.
- Se consolida el flujo principal: pegar una lista, completar los datos del jugador, revisar avisos y exportar el formulario.
- Se documentan las comprobaciones disponibles, los límites de validación y el tratamiento local de los datos.
- No se añaden funciones nuevas ni se modifica la lógica de la aplicación en este lanzamiento.

## v0.5.1 — Identidad visual DeckListo

- Sustituido el nombre genérico por **DeckListo** en el título de la pestaña y el encabezado.
- Añadido el lema «Tu mazo, listo para el torneo».
- Añadida firma discreta «By Alejandro» al pie de la aplicación; se oculta en impresión.
- No se modificó la lógica de lectura, validación ni exportación.

## v0.5.0 — Preparación de publicación

- Separados HTML, CSS y JavaScript en archivos independientes.
- Añadidos `netlify.toml` para publicar desde la raíz y `_headers` con cabeceras básicas de seguridad.
- Extraído el fondo del formulario a `assets/formulario-oficial-2026.png`, conservando 2481 × 3508 px y 300 DPI.
- Añadida documentación de estructura, despliegue estático y privacidad.

## v0.4.1 — Corrección de casillas de formato

- El formulario ya no marca Standard automáticamente al abrirse.
- El usuario debe elegir Standard o Expanded.
- Ajustadas las coordenadas de las marcas vectoriales.
- La exportación se bloquea mientras no se seleccione un formato.

## v0.4.0 — Calidad de exportación

- Exportación PNG en tamaño A4 a 300 DPI.
- Mejoras en la impresión y guardado como PDF.
- Ajustes en fechas y marcas del formulario.

## v0.3.0 — Validaciones

- Añadidas comprobaciones del total de 60 cartas y de las cantidades declaradas.
- Añadidos límites de copias, ACE SPEC y Pokémon Radiante.
- Validación de datos obligatorios y fecha de nacimiento.
- Sugerencia de división por edad, editable por el usuario.

## v0.2.0 — Organización de tablas

- Agrupación de cartas Trainer y Energy repetidas.
- Límites de filas según la capacidad del formulario.
- Mejoras en la lectura de nombres y detalles de impresión.

## v0.1.0 — Primera versión funcional

- Lectura de listas pegadas con secciones Pokémon, Trainer y Energy.
- Organización inicial de las cartas en el formulario de registro.
