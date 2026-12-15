# Pokémon TCG Deck List Filler

Rellenador de listas de mazo sobre el formulario proporcionado para la temporada 2026.

## Estado actual

Prototipo en desarrollo. La interfaz utiliza el formulario original como fondo y superpone los datos del jugador y las cartas.

## Comportamiento de lectura

- **Pokémon:** cada impresión permanece en una fila independiente y conserva expansión y número de colección.
- **Trainer:** se agrupan por nombre; el formulario muestra cantidad y nombre, sin set ni número.
- **Energy:** se agrupan por nombre; el formulario muestra cantidad y nombre, sin set ni número.
- Los encabezados Pokémon, Trainer y Energy pueden incluir cantidad o no.
- Las líneas que no se reconocen y los Pokémon sin expansión/número generan avisos.
- No realiza comprobación de legalidad del mazo; se limita a interpretar y preparar la lista.

## Uso local

Descarga o clona el repositorio y abre `index.html` en un navegador moderno.

## Archivos

- `index.html`: aplicación.
- `assets/formulario-oficial-2026.png`: fondo del formulario original.

## Privacidad

La aplicación procesa los datos en el navegador. No contiene llamadas de red para enviar datos del jugador o la lista.

## Aviso

Proyecto independiente y no afiliado a The Pokémon Company International. Los nombres y materiales de Pokémon pertenecen a sus respectivos titulares. El formulario base conserva su aviso original de reproducción.
