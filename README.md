# DeckListo — Pokémon TCG

**Versión 0.5.1 — Identidad visual DeckListo.**

**DeckListo** es una aplicación web estática para preparar el formulario de registro de mazo Pokémon TCG 2026 a partir de una lista pegada.\n\n*Tu mazo, listo para el torneo.*\n\nCreado por Alejandro.

## Estructura

- `index.html`: interfaz y formulario.
- `styles.css`: estilos de pantalla e impresión A4.
- `app.js`: lectura de listas, validaciones, composición del formulario y exportación.
- `assets/formulario-oficial-2026.png`: fondo del formulario en 2481 × 3508 px a 300 DPI.
- `netlify.toml`: configuración de publicación estática desde la raíz.
- `_headers`: cabeceras básicas de seguridad para Netlify.

## Ejecutar localmente

Descarga la carpeta completa y abre `index.html` en un navegador moderno. Los archivos deben conservar esta estructura relativa.

## Despliegue en Netlify

El proyecto es estático: publica la carpeta raíz del proyecto, donde está `index.html`. No necesita comando de build, funciones serverless, base de datos ni variables de entorno. La configuración está en `netlify.toml` (`publish = "."`).

## Privacidad

La lista del mazo y los datos del jugador se procesan en el navegador. El código no implementa cuentas, almacenamiento remoto, analítica, cookies propias ni llamadas de red para transmitir esos datos. El navegador sí solicita al sitio los archivos estáticos necesarios (HTML, CSS, JavaScript y PNG del formulario), como en cualquier web. Descargar el PNG o imprimir/guardar PDF son acciones locales del navegador.

## Alcance y límites

La aplicación comprueba estructura del mazo, 60 cartas, encabezados, copias, ACE SPEC y Pokémon Radiante con reglas/listas locales. No consulta una base de datos ni garantiza la legalidad completa de Standard o Expanded.

## Aviso

Proyecto independiente y no afiliado a The Pokémon Company International. Los nombres y materiales de Pokémon pertenecen a sus respectivos titulares. El formulario base conserva el aviso de reproducción del documento de origen.
