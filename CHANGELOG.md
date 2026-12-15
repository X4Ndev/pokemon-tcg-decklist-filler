## v0.4.1 — Corrección de casillas de formato

- El formulario ya no marca Standard automáticamente al abrirse.
- El usuario debe elegir explícitamente Standard o Expanded.
- Ajustadas las coordenadas de las marcas vectoriales para que queden centradas dentro de los cuadrados impresos.
- La exportación se bloquea mientras no se seleccione un formato.

# Changelog

## v0.4.0 — Fase 4: calidad de exportación

- Sustituido el fondo del formulario por el render original a 300 DPI.
- Aumentado el lienzo a 2481 × 3508 px, tamaño A4 de alta resolución.
- Cambiada la descarga PNG de `toDataURL` a `toBlob`.
- Añadidos metadatos `pHYs` para declarar 300 DPI en el PNG exportado.
- Reemplazados los caracteres tipográficos de casilla marcada por trazos vectoriales.
- Corregida la hoja de estilos de impresión para mostrar el lienzo completo en una página A4.
- Verificado el orden de fecha MM/DD/YYYY sobre el formulario.

## v0.3.0 — Fase 3: validaciones

- Añadida validación de 60 cartas exactas y de cantidades declaradas en los encabezados.
- Añadido límite general de cuatro copias por nombre, con excepción de Energías Básicas.
- Añadidos límites de una ACE SPEC y un Pokémon Radiante por mazo.
- Añadidos controles de nombre, Player ID y fecha de nacimiento.
- La división sugerida se calcula según el formulario 2026; las modificaciones manuales generan una advertencia revisable.
- Mejorada la comparación de nombres para ignorar diferencias de mayúsculas, espacios y tildes.
- Ampliado el reconocimiento de Energías Básicas, incluido el tipo Hada y algunas denominaciones en español.
