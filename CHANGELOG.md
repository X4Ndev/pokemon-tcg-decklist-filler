# Changelog

## v0.3.0 — Fase 3: validaciones

- Añadida validación de 60 cartas exactas y de cantidades declaradas en los encabezados.
- Añadido límite general de cuatro copias por nombre, con excepción de Energías Básicas.
- Añadidos límites de una ACE SPEC y un Pokémon Radiante por mazo.
- Añadidos controles de nombre, Player ID y fecha de nacimiento.
- La división sugerida se calcula según el formulario 2026; las modificaciones manuales generan una advertencia revisable.
- Mejorada la comparación de nombres para ignorar diferencias de mayúsculas, espacios y tildes.
- Ampliado el reconocimiento de Energías Básicas, incluido el tipo Hada y algunas denominaciones en español.
- Se mantiene el bloqueo de exportación cuando existen errores estructurales o faltan datos obligatorios.
