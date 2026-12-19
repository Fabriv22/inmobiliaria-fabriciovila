# Sitio Fabricio Vila Negocios Inmobiliarios

Sitio inmobiliario en React (Vite + react-router-dom con `HashRouter`). Páginas: Inicio, Propiedades (listado y detalle), Nosotros y Tasar mi propiedad (contacto).

## Comandos

- `npm run dev`: servidor de desarrollo en http://127.0.0.1:5173
- `npm run build`: compila a `dist/`. Correrlo antes de dar un cambio por terminado.

## Publicación

- Repo: https://github.com/Fabriv22/inmobiliaria-fabriciovila (rama `main`), solo para versionar el código.
- El sitio se publica en **Firebase Hosting** con dominio propio: `firebase.json` (carpeta `dist`) y `npm run deploy`. No se usa GitHub Pages ni GitHub Actions para publicar.
- Las propiedades se guardan en **Firebase (Firestore)** y se administran desde `/#/admin` (ver "Administración").
- El router es `HashRouter` por ahora. Con Firebase Hosting ya hay reescritura a `index.html`, así que se puede pasar a `BrowserRouter` para tener URLs limpias.

## Dónde vive cada cosa

- Textos, datos de contacto y menú: `src/data/content.js`
- Propiedades: viven en Firestore (colección `properties`). El sitio público las lee con `src/data/propertiesService.js` (API REST, sin el SDK) y los hooks de `useProperties.js`; el panel usa `src/admin/adminPropertiesService.js` (SDK de Firebase) y `useAdminProperties.js`. Los componentes públicos nunca importan Firebase ni `firebase/config.js`. `src/data/properties.js` solo guarda tipos y formato de precio; los ejemplos de carga inicial están en `src/admin/seedProperties.js`.
- Estilo (tokens), íconos y componente `Icon`: `src/design-system/`
- Estilos de componentes y páginas: `src/styles.css`
- Imágenes del cliente: `public/img` (mientras una imagen sea `null` se muestra un espacio reservado)

No escribir textos ni datos de contacto dentro de los componentes: van en `content.js` o `properties.js`.

## Design system (regla del proyecto)

El estilo del sitio sale de `src/design-system/tokens.css`. Toda decisión visual nueva debe usar esos tokens.

### Color

- Paleta: `--ink` (verde oscuro: texto, botones, logo), `--ink-soft`, `--gold` y `--gold-dark` (acentos), `--bg`, `--bg-tint`, `--bg-green`, `--card`, `--line`, `--muted`.
- No escribir colores a mano (`#fff`, `rgb(...)`) en componentes ni en CSS nuevo: usar las variables. Para cambiar la marca se edita solo `tokens.css`.

### Tipografía

- `--serif` (Lora) para títulos y precios; `--sans` (Montserrat) para texto e interfaz.
- Tamaños con la escala `--text-xs` a `--text-3xl`. Las etiquetas (eyebrow, tipo de propiedad) van en mayúsculas con espaciado amplio (`--tracking-label`).

### Espaciado y forma

- Espaciado con la escala `--space-1` a `--space-8` (múltiplos de 4 px).
- Radios: `--radius-sm` (campos), `--radius` (tarjetas), `--radius-lg` (bloques grandes), `--radius-pill` (botones y etiquetas). Sombras: `--shadow`, `--shadow-btn`. Foco: `--focus-ring`.

### Botones

- Clases: `btn btn--dark` (principal), `btn--soft` (secundario), `btn--gold` (acento), `btn--sm` (chico). Una sola acción principal por bloque.

### Íconos

- Todos los íconos son SVG propios, definidos en `src/design-system/icons.jsx` y usados con `<Icon name="..." size="sm|md|lg|xl" />` (`src/design-system/Icon.jsx`).
- Estilo obligatorio: grilla de 24 × 24, trazo de 1.75, puntas y uniones redondeadas, solo línea (sin relleno salvo puntos chicos), color heredado con `currentColor`.
- Tamaños: sm 16 px (texto y botones), md 20 px, lg 24 px, xl 32 px (`--icon-*`).
- **No usar emojis ni caracteres como íconos** (📞, →, ✓, ☰). Tampoco íconos de librerías externas ni imágenes sueltas: si falta uno, se dibuja en `icons.jsx` con las mismas reglas.
- Los íconos son decorativos por defecto (`aria-hidden`). Si un enlace o botón tiene solo ícono, ponerle `aria-label` al enlace o botón.
- Contenedores de ícono: `icon-badge` con `--gold`, `--ink` o `--soft` (y `--lg` para el tamaño grande).
- Íconos por tipo de propiedad: función `typeIcon` en `properties.js`.

## Administración de propiedades

- Panel en `/#/admin` (`src/admin/`, `src/pages/admin/`): ingreso con Google, listado, alta, edición, ocultar/mostrar y eliminar. No está en el menú; hay un enlace discreto "Administración" en el pie.
- Quién administra: la lista `ADMIN_EMAILS` en `src/firebase/config.js` (solo UI) y la función `isAdmin()` de `firestore.rules` (el control real). **Las dos listas deben coincidir.** Hoy: fabricio005mc@gmail.com.
- Reglas: el público solo lee propiedades con `visible == true`; solo el administrador escribe. Por eso la consulta pública filtra por `visible` (`listPublic`). "Ocultar" es `visible: false`, no borra.
- Las fotos se reducen en el navegador y se guardan como imagen dentro del documento (límite de 1 MiB). No se usa Firebase Storage porque exige plan Blaze; si se activa, mover las fotos ahí.
- Al cambiar `firestore.rules`, publicar con `npm run deploy` (incluye hosting y reglas).
- Si se conecta un dominio propio, agregarlo en Firebase → Authentication → Settings → Authorized domains, o el ingreso con Google falla.

## Rendimiento

- El SDK de Firebase pesa ~576 kB y solo debe cargarse en `/admin`: esas pantallas se importan con `lazy()` en `App.jsx` y la sesión (`AuthProvider`) vive dentro de `AdminGate`. No importar `firebase/*` ni `src/firebase/config.js` desde código público; para datos públicos usar `src/firebase/project.js` (solo constantes) y la API REST.
- Carga inicial del sitio público: ~34 kB propios + ~262 kB de React (≈94 kB comprimidos). Si crece mucho, revisar con `npm run build`.
- `vite.config.js` separa `react` y `firebase` en archivos propios para aprovechar la caché del navegador.

## Convenciones

- Una sola página de contacto: "Tasar mi propiedad" (`TASAR_PATH` en `content.js`). `#/contacto` redirige ahí. No crear una segunda página de contacto.
- Los componentes de página van en `src/pages/`, los reutilizables en `src/components/`.
- Los enlaces internos usan `Link`/`NavLink` de react-router, nunca `<a href="#...">`.
- Los textos del sitio están en español rioplatense (voseo: "contanos", "filtrá").
