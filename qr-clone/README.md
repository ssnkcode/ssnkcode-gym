# 🔲 Generador QR Pro

Aplicación web para crear códigos QR personalizados directamente en el navegador. Permite generar QR de texto, URL, WhatsApp y WiFi, ajustar el tamaño, insertar un logo en el centro y descargar el resultado como imagen PNG.

No requiere instalación, build ni servidor: es un proyecto estático que funciona abriendo el `index.html`.

---

## ✨ Características

- **Cuatro tipos de QR**
  - 📝 **Texto plano**: cualquier texto libre.
  - 🌐 **URL**: valida que la dirección incluya `http://` o `https://`.
  - 💬 **WhatsApp**: genera un enlace `wa.me` con número y mensaje opcional.
  - 📶 **WiFi**: conecta automáticamente a la red al escanear (SSID, contraseña, tipo de seguridad y red oculta).
- **Tamaño configurable** entre 200 px y 500 px mediante un control deslizante.
- **Logo personalizado** opcional en el centro del QR: se recorta en círculo y se redimensiona automáticamente.
- **Tema claro / oscuro** con botón de alternancia y preferencia guardada en `localStorage`.
- **Descarga en PNG** del código generado.
- **Corrección de errores de alto nivel** (nivel `H`) para tolerar el logo superpuesto.
- **Diseño responsive** adaptado a móvil, tablet y escritorio.

---

## 🧰 Tecnologías

| Tecnología | Uso |
|---|---|
| **React 18** | Interfaz basada en componentes y estado |
| **ReactDOM** | Renderizado en el DOM |
| **Babel Standalone** | Compilación de JSX en el navegador (`text/babel`) |
| **qrcode.js** (Kazuhiko Arase) | Generación de la matriz del código QR |
| **Canvas API** | Dibujo del QR, recorte circular del logo y exportación a PNG |
| **CSS3** | Estilos, variables de tema y layout con Grid |

Todas las librerías están incluidas localmente en `libs/`, por lo que **no se necesitan dependencias externas ni conexión a internet** para ejecutarlo.

---

## 📁 Estructura del proyecto

```
qr-clone/
├── index.html                  # Página principal y lógica de la app (JSX con Babel)
├── css/
│   └── style.css               # Estilos, variables de tema y diseño responsive
├── libs/
│   ├── react.production.min.js # React (build de producción)
│   ├── react-dom.production.min.js # ReactDOM (build de producción)
│   ├── qrcode.js               # Generador de códigos QR
│   └── babel.min.js            # Compilador de JSX en el navegador
└── README.md
```

---

## 🚀 Cómo ejecutar

Al ser un proyecto estático, tenés dos opciones:

### Opción 1: abrir directamente

Abrí `index.html` en el navegador con doble clic.

### Opción 2: servidor local (recomendado)

Usá cualquier servidor estático para evitar restricciones del navegador:

```bash
# Con Python
python -m http.server 8000

# Con Node.js (npx)
npx serve .
```

Luego visitá `http://localhost:8000`.

---

## 🧭 Uso

1. Elegí el **tipo de QR** en la barra lateral (Texto, URL, WhatsApp o WiFi).
2. Completá los **datos** correspondientes en el panel principal.
3. Ajustá el **tamaño** con el control deslizante.
4. (Opcional) Subí una **imagen o logo** para el centro del QR.
5. Pulsá **🎯 Generar Código QR**.
6. Revisá el resultado y usá **📥 Descargar QR** para guardar el PNG.

El botón de tema (☀️ / 🌙) en la cabecera alterna entre modo claro y oscuro, y la preferencia queda guardada.

---

## 📶 Formato de los QR generados

| Tipo | Formato |
|---|---|
| Texto | Texto plano |
| URL | `https://...` |
| WhatsApp | `https://wa.me/<numero>?text=<mensaje>` |
| WiFi | `WIFI:T:<seguridad>;S:<ssid>;P:<contraseña>;` |

> El nivel de corrección de errores usado es **H** (~30%), lo que permite colocar un logo en el centro sin perder legibilidad.

---

## 🌐 Compatibilidad

Funciona en navegadores modernos con soporte de Canvas, `URL.createObjectURL` y `localStorage` (Chrome, Edge, Firefox, Safari). No requiere transpilación previa ni `npm install`.

---

## 📄 Licencia

El código de la aplicación pertenece a **SSNKcode**. Las librerías de terceros en `libs/` conservan sus propias licencias (React: MIT, Babel: MIT, qrcode.js de Kazuhiko Arase: MIT).

© 2026 Todos los derechos reservados SSNKcode.
