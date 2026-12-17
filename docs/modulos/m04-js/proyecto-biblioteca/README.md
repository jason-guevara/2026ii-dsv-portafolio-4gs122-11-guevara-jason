# Biblioteca Universitaria — Servicio de préstamo a domicilio

Proyecto semestral de **Desarrollo de Software V (8400)** · II Semestre 2026  
Prof. José Peralta B. · Universidad Tecnológica de Panamá, Centro Regional de Veraguas

Aplicación web estática desarrollada con HTML5, CSS3, JavaScript nativo y archivos JSON locales para consultar el catálogo de la Colección General, revisar préstamos activos, simular renovaciones en el cliente y solicitar préstamos a domicilio.

## Enlaces del proyecto

- Repositorio: `https://github.com/gilbert-concepcion/2026ii-dsv-proyecto-4gs122-eq01`
- Sitio publicado: `https://gilbert-concepcion.github.io/2026ii-dsv-proyecto-4gs122-eq01/`

## Equipo de desarrollo (4GS122-G01)

- `4GS122-09` — Concepción Gilbert (`https://github.com/gilbert-concepcion`): estructura base, menú compartido, página de créditos (`RC1`), estilos y documentación.
- `4GS122-11` — Guevara Jason (`https://github.com/jason-guevara`): tabla de préstamos, lógica de renovación y fecha legible al renovar (`RC3`).
- `4GS122-16` — Rodríguez David (`https://github.com/davidrodriguez20`): consumo del catálogo en JSON y fecha legible de actualización (`RC2`).

## Reglas del servicio

- El ejemplar `e.1` de cada título se reserva para consulta interna en sala; los ejemplares desde `e.2` en adelante están disponibles para préstamo a domicilio.
- Cada préstamo activo permite un máximo de **3 renovaciones**, siempre que la cuenta no tenga adeudos vencidos ni multas pendientes.
- Al recargar la página se restauran los datos iniciales porque no existe servidor de aplicación ni base de datos (los archivos JSON son estáticos y de solo lectura).

## Estructura principal (`docs/`)

- `index.html`: portada informativa del servicio y respaldo reglamentario.
- `catalogo.html`: Colección General y tabla de préstamos activos con renovación en el cliente.
- `prestamo.html`: formulario de solicitud con validación nativa.
- `creditos.html`: equipo de desarrollo, datos del proyecto y fuentes/licencias.
- `menu.html`: navegación compartida cargada mediante `fetch` y `DOMParser`.
- `data/catalogo.json` y `data/cuenta.json`: datos ficticios del catálogo y la cuenta.
- `assets/`: hojas de estilo (`css/`), scripts (`js/`), fuente local con licencia (`fonts/`) e imágenes (`img/`).

## Cómo abrirlo en local

El sitio usa `fetch` para cargar `menu.html` y los archivos de `data/`, por lo que debe abrirse mediante un servidor HTTP local (no con doble clic en `file://`):

- **Con Live Server (VS Code)**: abre `docs/index.html` y pulsa **Go Live**.
- **Con Python**: desde la carpeta `docs/`, ejecuta:

```bash
python -m http.server 8000
```

Luego abre `http://localhost:8000` en el navegador.
