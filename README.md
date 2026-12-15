# Pokémon TCG Deck List Filler

Rellenador de listas Pokémon TCG basado en el formulario de torneo de 2026.

## Estado

Prototipo local en desarrollo. Esta primera versión de GitHub conserva el HTML autónomo probado localmente. El fondo del formulario está incrustado en Base64 dentro de `index.html`, por lo que no requiere archivos adicionales.

## Comportamiento de lectura

- **Pokémon:** cada impresión se mantiene en una fila independiente y conserva expansión y número de colección.
- **Trainer:** se agrupan por nombre; el formulario muestra cantidad y nombre, sin set ni número.
- **Energy:** se agrupan por nombre; el formulario muestra cantidad y nombre, sin set ni número.
- Los encabezados Pokémon, Trainer y Energy pueden incluir cantidad o no.
- Las líneas no reconocidas y los Pokémon sin expansión/número generan avisos.
- No comprueba la legalidad del mazo. Interpreta la lista y prepara el formulario.

## Uso local

Descarga el repositorio y abre `index.html` en un navegador moderno.

## Privacidad

La aplicación procesa los datos en el navegador. No envía datos del jugador ni listas a un servidor.

## Aviso

Proyecto independiente y no afiliado a The Pokémon Company International. Los nombres y materiales de Pokémon pertenecen a sus respectivos titulares. El formulario base conserva su aviso original de reproducción.
