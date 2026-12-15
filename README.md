# Pokémon TCG Deck List Filler

**Versión:** v0.4.0 — Fase 4: calidad de exportación

Aplicación web independiente para rellenar el formulario de registro de mazo Pokémon TCG 2026 a partir de una lista pegada. No requiere instalación ni dependencias externas.

## Uso

1. Descarga el repositorio y abre `index.html` en un navegador moderno.
2. Completa los datos del jugador y pega la lista del mazo.
3. Revisa los mensajes de validación.
4. Exporta el formulario como PNG o usa Imprimir / Guardar PDF cuando no haya errores.

La aplicación puede ejecutarse localmente. Los datos del jugador y la lista se procesan en el navegador; no se envían a un servidor.

## Funciones

### Fase 1 — Lectura de listas
- Reconoce encabezados con o sin cantidades.
- Conserva Pokémon en filas independientes, con expansión y número de colección.
- Detecta números habituales y especiales como `TG05`, `GG12`, `SV049` y códigos promocionales.
- Agrupa Trainer y Energy por nombre para mostrar las tablas.
- Informa líneas no reconocidas y Pokémon sin expansión/número identificable.

### Fase 2 — Tablas
- Elimina set y número de las filas Trainer/Energy cuando vienen en la exportación.
- Consolida impresiones repetidas de Trainer/Energy por nombre.
- Controla los máximos de filas del formulario: 10 Pokémon, 18 Trainer y 4 Energy.

### Fase 3 — Validaciones
- Comprueba que el mazo tenga exactamente 60 cartas y que los encabezados coincidan con las cantidades leídas.
- Aplica el máximo general de 4 copias por nombre, contando impresiones distintas; las Energías Básicas están exentas.
- Comprueba un máximo total de 1 carta ACE SPEC y 1 Pokémon Radiante.
- Exige nombre, Player ID y fecha de nacimiento; detecta fechas imposibles o futuras.
- Sugiere la división de edad según el formulario 2026. Un cambio manual genera una advertencia, no un bloqueo.

### Fase 4 — Exportación
- Renderiza el formulario base y los datos superpuestos en un lienzo de 2481 × 3508 px, equivalente a A4 a 300 DPI.
- Genera PNG mediante `Blob` e incluye metadatos físicos `pHYs` de 300 DPI.
- Dibuja las marcas de selección como trazos vectoriales sobre las casillas originales.
- Mantiene la fecha en el orden MM/DD/YYYY indicado por el formulario.
- Corrige la vista de impresión para que el formulario se imprima completo en una página A4.

## Límites conocidos

- La detección de ACE SPEC se basa en una lista local de nombres de cartas en inglés. Una carta nueva o un nombre localizado puede no reconocerse.
- No consulta una base de datos de cartas y no valida rotación, marcas de regulación, cartas prohibidas, reimpresiones legales ni la legalidad completa de Standard/Expanded.
- Los mensajes de validación son una ayuda estructural; no sustituyen la comprobación del mazo en Pokémon TCG Live ni el criterio de un juez.
- La división automática corresponde al formulario de temporada 2026 y debe revisarse si se reutiliza en otra temporada.
- La exportación PDF usa el diálogo de impresión del navegador. Selecciona papel A4 y escala 100% si el navegador no respeta automáticamente los parámetros de impresión.

## Tecnología y privacidad

HTML, CSS y JavaScript sin frameworks. El formulario oficial en alta resolución está incrustado en `index.html`; puede abrirse como un único archivo. Los datos se procesan localmente en el navegador.

## Aviso

Proyecto independiente, no afiliado a The Pokémon Company International. Los nombres y materiales de Pokémon pertenecen a sus respectivos titulares. El formulario base conserva el aviso de reproducción que aparece en el documento proporcionado.


## v0.4.1 — Ajuste de casillas de formato
- El formato ya no aparece preseleccionado: el usuario debe elegir Standard o Expanded.
- Corregida la posición de las marcas para centrarlas dentro de las casillas originales del formulario.
- Se exige seleccionar un formato antes de exportar.
