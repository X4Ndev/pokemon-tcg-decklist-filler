# DeckListo — Pokémon TCG

**Versión 1.0.3 — Ampliación de filas Pokémon.**

**DeckListo** es una aplicación web estática que ayuda a preparar el formulario de registro de mazo Pokémon TCG 2026 a partir de una lista copiada y pegada desde Limitless o Pokémon TCG Live.

*Tu mazo, listo para el torneo.*

Creado por Alejandro.

## Cómo usarlo

1. Completa el nombre del jugador, Player ID y fecha de nacimiento.
2. Selecciona el formato correspondiente: Standard o Expanded.
3. Pega la lista completa del mazo, con las secciones Pokémon, Trainer/Entrenador y Energy/Energía.
4. Revisa los avisos y la vista previa del formulario.
5. Descarga el formulario como PNG o utiliza la opción de imprimir/guardar como PDF.

## Qué comprueba

- Estructura y lectura de las secciones Pokémon, Trainer y Energy.
- Coincidencia entre las cantidades declaradas y las cartas leídas.
- Total de 60 cartas.
- Máximo de cuatro copias por nombre de carta, con excepción de las Energías Básicas.
- Límite de una carta ACE SPEC y un Pokémon Radiante.
- Datos obligatorios del jugador y fecha de nacimiento.
- Capacidad máxima de filas disponible en el formulario: 11 Pokémon, 18 Entrenadores y 4 Energías.

Estas comprobaciones ayudan a detectar errores de transcripción y formato; no sustituyen la revisión del mazo por parte del jugador.

## Alcance y límites

DeckListo **no es un verificador completo de legalidad**. No consulta una base de datos de cartas y no garantiza la legalidad de un mazo en Standard o Expanded. En particular, no verifica rotación, cartas prohibidas ni todas las reglas vigentes. La detección de ACE SPEC utiliza nombres en inglés incluidos localmente, por lo que nombres localizados o cartas futuras podrían no reconocerse.

El usuario es responsable de revisar que la lista sea correcta y legal para el evento.

## Privacidad

La lista del mazo y los datos del jugador se procesan en el navegador. La aplicación no implementa cuentas, almacenamiento remoto, analítica, cookies propias ni llamadas de red para transmitir esos datos. El navegador descarga los archivos estáticos necesarios para mostrar la página. La exportación PNG y la impresión/guardado en PDF se realizan desde el navegador.

## Ejecutar localmente

Descarga la carpeta completa y abre `index.html` en un navegador moderno. Conserva la estructura de archivos:

- `index.html`: interfaz.
- `styles.css`: estilos de pantalla e impresión A4.
- `app.js`: lectura de listas, validaciones, composición y exportación.
- `assets/formulario-oficial-2026.png`: imagen base del formulario, 2481 × 3508 px a 300 DPI.
- `netlify.toml`: configuración de publicación estática.
- `_headers`: cabeceras de seguridad para Netlify.

## Despliegue

El proyecto es estático y se publica desde la carpeta raíz (`publish = "."` en `netlify.toml`). No requiere comando de build, funciones serverless, base de datos ni variables de entorno.

Sitio publicado: https://decklisto.netlify.app/

## Versión

La versión estable actual es **1.0.3**. Los cambios se registran en [CHANGELOG.md](CHANGELOG.md).

## Aviso

Proyecto independiente y no afiliado a The Pokémon Company International. Los nombres y materiales de Pokémon pertenecen a sus respectivos titulares. El formulario base conserva el aviso de reproducción del documento de origen.
