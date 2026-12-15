# Pokémon TCG Deck List Filler

**Versión:** v0.3.0 — Fase 3: validaciones

Aplicación web independiente para rellenar el formulario de registro de mazo Pokémon TCG 2026 a partir de una lista pegada. No requiere instalación ni dependencias externas.

## Uso

1. Descarga el repositorio y abre `index.html` en un navegador moderno.
2. Completa los datos del jugador.
3. Pega la lista del mazo usando los encabezados `Pokémon`, `Trainer` y `Energy`.
4. Revisa los mensajes de validación y exporta como PNG o imprime/guarda como PDF cuando no haya errores.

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
- Comprueba que el mazo tenga exactamente 60 cartas.
- Comprueba los totales declarados en los encabezados.
- Aplica el máximo general de 4 copias por nombre, contando impresiones distintas; las Energías Básicas están exentas.
- Comprueba un máximo total de 1 carta ACE SPEC.
- Comprueba un máximo total de 1 Pokémon Radiante.
- Exige nombre, Player ID y fecha de nacimiento; detecta fechas imposibles o futuras.
- Sugiere la división según los rangos del formulario 2026. Un cambio manual genera una advertencia, no un bloqueo.

## Límites conocidos

- La detección de ACE SPEC se basa en una lista local de nombres en inglés. Una carta nueva o un nombre localizado puede no reconocerse.
- No consulta una base de datos de cartas ni valida rotación, marcas de regulación, cartas prohibidas, reimpresiones legales o la legalidad completa de Standard/Expanded.
- Las validaciones son una ayuda estructural; no sustituyen la comprobación del mazo en Pokémon TCG Live ni el criterio de un juez.
- La división automática corresponde al formulario de temporada 2026 y debe revisarse si se reutiliza en otra temporada.

## Tecnología y privacidad

HTML, CSS y JavaScript sin frameworks. El formulario base está incrustado en `index.html`; puede abrirse como un único archivo. Los datos se procesan localmente en el navegador.

## Aviso

Proyecto independiente, no afiliado a The Pokémon Company International. Los nombres y materiales de Pokémon pertenecen a sus respectivos titulares. El formulario base conserva el aviso de reproducción que aparece en el documento proporcionado.
