# SSNKcode-plus · Catálogo de Rutinas

Aplicación web estática para consultar rutinas de gimnasio. El usuario escanea un código QR, elige su plan y navega por 7 días de entrenamiento (2 rutinas por día) más una pestaña PLUS, con demostraciones en video/GIF de cada ejercicio.

- **Demo:** https://ssnk-gym-rutinas.pages.dev/
- **Repositorio:** https://github.com/ssnkcode/ssnkcode-gym
- **Versión:** 2.5.1

No requiere instalación, build ni backend: es HTML, CSS y JavaScript puro que funciona abriendo `index.html`.

---

## Características

- **Planes de entrenamiento** (`3x`, `4x`, `libre`) con pases mensuales y frecuencia semanal.
- **7 días + pestaña PLUS**, cada día con 2 rutinas (`Rutina 1` y `Rutina 2`).
- **Catálogo de ejercicios** agrupados por músculo (Pecho, Hombros, Espalda, Bíceps, Tríceps, Pierna Frontal, Pierna Trasera, Glúteos, Gemelos, Abs).
- **Búsqueda global** por nombre de ejercicio, músculo, día o rutina, con filtros por grupo muscular.
- **Página de video** (`video.html`) con reproductor integrado (MP4/WebM o YouTube), información del ejercicio y lista de "más de esta rutina".
- **Miniaturas locales** (`.gif` / `.webp`) para los ejercicios que las tienen.
- **URL compartible**: el estado (plan, día, rutina) se refleja en la query string y se puede enviar por QR.
- **Atajos de teclado**: `/` enfoca la búsqueda, `Esc` limpia el filtro.
- **Diseño responsive** con estilo neón y soporte de Font Awesome.

---

## Estructura del proyecto

```
rutinas/
├── index.html            # Catálogo principal (selector de plan, días, rutinas y ejercicios)
├── video.html            # Reproductor de la demostración de un ejercicio
├── styles.css            # Estilos globales (catálogo + video)
├── data.js               # Datos: PLANS, DAYS, VIDEO, EXERCISES y ROUTINES
├── app.js                # Lógica del catálogo (estado, render, búsqueda, filtros, URL)
├── video.js              # Lógica de la página de video
├── play.bat              # Servidor local con live-server (Windows)
├── deploy.bat            # Despliegue a Cloudflare Pages (Windows)
├── assets/
│   └── rutina-1/
│       ├── rutina-1/     # GIF/WebP de ejercicios de la Rutina 1
│       └── rutina-2/     # GIF/WebP de ejercicios de la Rutina 2
├── texto-rutinas/
│   └── texto-rutinas.docx # Documento fuente con el detalle de las rutinas
└── qr-clone/             # Subproyecto: generador de códigos QR (React + Babel)
```

---

## Cómo ejecutar

### Opción 1: abrir directamente

Abrí `index.html` en el navegador con doble clic. La app funciona sin servidor, pero algunos navegadores restringen recursos locales; se recomienda un servidor estático.

### Opción 2: servidor local (recomendado)

```powershell
# Windows: usa live-server vía npx
.\play.bat
```

o manualmente:

```bash
npx live-server
# o
python -m http.server 8000
# o
npx serve .
```

Luego visitá `http://localhost:8080` (live-server) o el puerto indicado.

---

## Parámetros de URL

El catálogo y el reproductor comparten el estado mediante query string:

| Parámetro  | Valores                                   | Por defecto |
|------------|-------------------------------------------|-------------|
| `plan`     | `3x`, `4x`, `libre`                       | `3x`        |
| `dia`      | `dia1` … `dia7`, `plus`                   | `dia1`      |
| `rutina`   | `r1`, `r2`                                | `r1`        |
| `ejercicio`| id de ejercicio (solo en `video.html`)    | primero de la rutina |

Ejemplo:

```
https://ssnk-gym-rutinas.pages.dev/?plan=3x&dia=dia1&rutina=r1
https://ssnk-gym-rutinas.pages.dev/video.html?plan=3x&dia=dia1&rutina=r1&ejercicio=sentadilla
```

Este formato es el que se codifica en el QR de acceso.

---

## Modelo de datos (`data.js`)

- **`PLANS`**: planes disponibles (`id`, `name`, `short`, `passes`, `weekly`, `description`).
- **`DAYS`**: días (`dia1`…`dia7` y `plus`).
- **`VIDEO`**: URLs de videos de Wikimedia Commons reutilizadas por varios ejercicios.
- **`EXERCISES`**: diccionario de ejercicios. Cada uno tiene:
  - `id`, `name`
  - `video` (URL `.webm`/`.mp4` o `https://www.youtube.com/embed/...`)
  - `image` (opcional, miniatura local)
  - `icon` (opcional, clase de Font Awesome si no hay imagen)
- **`ROUTINES`**: estructura `día → rutina (r1/r2) → grupos musculares → ids de ejercicios`.

### Agregar un ejercicio

1. Añadí la entrada en `EXERCISES` con un `id` único.
2. Referenciá ese `id` dentro del grupo correspondiente en `ROUTINES`.

```js
// data.js
const EXERCISES = {
  // ...
  miEjercicio: {
    id: "miEjercicio",
    name: "Mi Ejercicio",
    video: "https://www.youtube.com/embed/XXXXXXXXXXX",
    icon: "fa-dumbbell"
  }
};

const ROUTINES = {
  // ...
  dia1: {
    routines: {
      r1: {
        groups: [
          { name: "Pecho", exercises: ["miEjercicio"] }
        ]
      }
    }
  }
};
```

El catálogo de búsqueda se construye automáticamente a partir de `ROUTINES`, no hace falta tocar `app.js`.

---

## Despliegue

El proyecto se publica en **Cloudflare Pages** con Wrangler. En Windows:

```powershell
.\deploy.bat
```

El script ejecuta:

```bash
npx --yes wrangler@latest pages deploy "%CD%" --project-name ssnk-gym-rutinas --branch master
```

Si falla la autenticación, ejecutá primero `npx wrangler login`.

---

## Subproyecto `qr-clone`

Dentro de `qr-clone/` hay un generador de códigos QR independiente (React 18 + Babel Standalone + qrcode.js) para crear QR de texto, URL, WhatsApp y WiFi, con logo central y descarga en PNG. Está pensado para producir el QR de acceso al catálogo. Ver `qr-clone/README.md` para el detalle.

---

## Tecnologías

| Tecnología | Uso |
|---|---|
| HTML5 / CSS3 | Estructura, estilos neón y diseño responsive |
| JavaScript (ES6) | Estado, render dinámico, búsqueda, filtros y URL |
| Font Awesome 6 | Iconografía (vía CDN) |
| Wikimedia Commons / YouTube | Videos demostrativos de los ejercicios |
| Cloudflare Pages + Wrangler | Hosting y despliegue |
| React 18 + Babel + qrcode.js | Generador QR en `qr-clone/` |

> Las fuentes de video de Wikimedia se enlazan directamente y los embeds de YouTube requieren conexión a internet. Los GIF/WebP del catálogo son locales.

---

## Compatibilidad

Funciona en navegadores modernos (Chrome, Edge, Firefox, Safari) con soporte de `URLSearchParams`, `history.replaceState` y reproducción de video HTML5. No requiere transpilación ni `npm install` para la app principal.

---

## Licencia

© 2026 SSNKcode-plus. Todos los derechos reservados.

Las librerías de terceros en `qr-clone/libs/` conservan sus propias licencias (React: MIT, Babel: MIT, qrcode.js de Kazuhiko Arase: MIT). Los videos demostrativos pertenecen a sus respectivos autores en Wikimedia Commons / YouTube.
