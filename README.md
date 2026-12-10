# Encuesta de satisfacción · All In Media Strategist

Encuesta anónima, una pregunta a la vez, con resultados privados.

| Archivo | Para qué sirve |
|---|---|
| `index.html` | La encuesta (enlace público para los participantes) |
| `resultados.html` | Página privada de resultados (pide clave) |
| `questions.js` | Textos y opciones de todas las preguntas |
| `config.js` | URL de Apps Script (único dato a editar) |
| `apps-script/Code.gs` | Código que guarda las respuestas en Google Sheets |
| `assets/` | Elementos visuales tomados de la plantilla |

---

## Paso 1 · Google Sheet + Apps Script (≈5 min)

1. Crea una Google Sheet nueva. Nómbrala, por ejemplo, **"Respuestas · All In Media Strategist"**.
2. En la hoja: **Extensiones › Apps Script**.
3. Borra el contenido de `Código.gs` y pega todo el contenido de `apps-script/Code.gs`. Guarda (💾).
4. **Crea la clave de resultados:** ⚙️ **Configuración del proyecto** › **Propiedades del script** › **Agregar propiedad**
   - Propiedad: `RESULTS_KEY`
   - Valor: una clave larga, mínimo 12 caracteres (ej. `aims-2026-k7Qp9xLm`). **No la publiques en GitHub.**
5. Vuelve al editor, selecciona la función **`configurarHoja`** y pulsa **Ejecutar**. Acepta los permisos de Google (verás "Google no verificó esta app": **Configuración avanzada › Ir a … (no seguro)**; es tu propio script).
   Se crea la pestaña **Respuestas** con los encabezados.
6. **Implementar › Nueva implementación** › tipo **Aplicación web**:
   - Ejecutar como: **Yo**
   - Quién tiene acceso: **Cualquier usuario** (*Anyone*)
   - Pulsa **Implementar** y copia la **URL de la aplicación web** (termina en `/exec`).

> Si tu cuenta de Google Workspace no muestra la opción **"Cualquier usuario"**, la empresa lo tiene bloqueado. Usa una cuenta Gmail personal o pide a TI que lo habilite.

## Paso 2 · Conectar la encuesta

Abre `config.js` y reemplaza `PEGA_AQUI_LA_URL_DE_APPS_SCRIPT` por la URL del paso 6.

## Paso 3 · Publicar en GitHub Pages

1. Sube esta carpeta completa a un repositorio de GitHub.
2. En el repositorio: **Settings › Pages › Build and deployment** › Source: **Deploy from a branch** › Branch: `main` / carpeta `/ (root)` › **Save**.
3. En 1–2 minutos tendrás:
   - Encuesta: `https://<usuario>.github.io/<repo>/`
   - Resultados: `https://<usuario>.github.io/<repo>/resultados.html`

> Con el plan gratuito de GitHub, Pages requiere un repositorio **público**. Es seguro: el código no contiene la clave ni las respuestas, que viven en tu Google Sheet.

## Paso 4 · Probar

1. Responde la encuesta una vez y verifica que aparece una fila en la hoja.
2. Abre `resultados.html`, ingresa tu clave y confirma que ves la respuesta.
3. Borra la fila de prueba en la Google Sheet antes de compartir el enlace.

---

## Cómo ver los resultados

- **Página de resultados:** `resultados.html` → ingresa la clave. Atajo para guardar en favoritos: `resultados.html#key=TU_CLAVE` (el `#` no viaja al servidor, pero queda en tu historial: úsalo solo en tu equipo).
- **Google Sheet:** todas las respuestas crudas, solo visibles para ti.
- **Exportar CSV:** botón en la página de resultados.

## Anonimato y seguridad

- No se guarda nombre, correo, IP ni hora: **solo la fecha** de envío.
- No hay control de duplicados (decisión del equipo): alguien podría responder dos veces.
- La URL de Apps Script es visible en el código de la encuesta; solo permite **enviar** respuestas válidas. Ver resultados exige la clave, y tras 20 intentos fallidos se bloquea 10 minutos.
- Un campo oculto filtra bots simples.
- Si compartes la clave, quien la tenga verá los resultados. Para cambiarla, edita `RESULTS_KEY` en Apps Script (no hace falta volver a implementar).

## Cambiar preguntas

Edita `questions.js` (textos) **y** el arreglo `FIELDS` de `apps-script/Code.gs` (validación y columnas). Después en Apps Script: **Implementar › Administrar implementaciones › ✏️ › Versión: Nueva versión › Implementar** (la URL no cambia).
