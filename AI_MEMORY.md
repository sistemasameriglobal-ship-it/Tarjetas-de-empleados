# AI_MEMORY — Fortun ID Studio

Registro cronológico de decisiones de arquitectura, diseño visual y cambios implementados.

---

## 2026-12-15 — Fase Inicial (v1.0.0)

### Stack y Arquitectura
- **Frontend:** React 19 + TypeScript 5.8 + Vite 6 + Tailwind CSS v4 (`@tailwindcss/vite`).
- **100% Client-Side:** Sin backend ni base de datos externa. Toda la persistencia (último perfil editado, historial reciente de hasta 10 empleados, presets personalizados de oficina y activos de marca opcionales) reside en `localStorage` bajo `src/utils/storage.ts`.
- **Motor de exportación:** `html-to-image` (`toPng` / `toJpeg`) apuntando a un stage offscreen a escala nativa 1:1 (`1600×380` y `1080×1920`) desacoplado de las transformaciones CSS de vista previa (`ScaledPreviewFrame`), evitando cortes o distorsiones al exportar a `1x`, `2x` o `3x`.
- **Tipografía:** Google Fonts cargadas con `crossorigin="anonymous"` en `index.html`:
  - `Merriweather` (700/900) para Nombre y Cargo.
  - `Cinzel` (600/700/800) para el wordmark clásico `FORTUN`.
  - `Libre Baskerville` (400/700) para datos de contacto.
  - `Inter` para la UI del editor.

### Fidelidad Visual a las 6 Referencias
- **Firma de Correo Horizontal (`1600×380`):**
  - Fondo oscuro con franja central luminosa azul eléctrico/cyan, planos geométricos en azul marino, haces verticales cyan en los bordes y trazas de circuitos PCB en izquierda y derecha.
  - Foto circular (`272px`) con borde blanco (`5px`) y resplandor exterior.
  - Bloque central-izquierdo: Nombre en blanco serif bold (con auto-escala para nombres largos), cargo en gris plateado, línea horizontal roja afilada en ambos extremos y wordmark `FORTUN` en blanco.
  - Separador vertical blanco con 4 nodos metálicos alineados exactamente con las 4 filas de contacto (`y = 88, 154, 224, 294`).
  - Isotipo vectorial del león FORTUN en blanco a la derecha.
- **Tarjeta Digital Vertical (`1080×1920`):**
  - Encabezado negro superior con corte inferior en ángulo/V suave, isotipo del león y wordmark `FORTUN` en tono plata metálico + línea roja afilada.
  - Cuerpo en degradado azul marino a azul rey, circuitos verticales PCB y red poligonal sutil en la zona inferior.
  - Marco luminoso blanco en "U" con rieles laterales afilados y resplandor suave (`feGaussianBlur`).
  - Foto circular grande (`610px`, borde `11px` + glow), nombre y cargo centrados.
  - Bloque de contacto inferior con línea vertical dinámica: **4 nodos** cuando muestra correo electrónico y **3 nodos** (redistribuidos verticalmente) cuando se oculta el correo (por defecto en Variante 3).

### Variantes y UX
- Implementadas las 3 variantes en `src/presets.ts`: `closing`, `advisor-multi` (hasta 4 teléfonos con ajuste automático de tamaño e interlineado) y `advisor-compact` (2 teléfonos con `+1` y 3 nodos en tarjeta vertical).
- Control de encuadre fotográfico con drag & drop, arrastre directo sobre el círculo y sliders de Zoom / Posición X / Posición Y.
- Panel discreto de **Activos de Marca (Opcional)** para reemplazar el logo del león o los fondos base sin modificar código.

---

## 2026-12-15 — Ajuste de Activos de Marca y Capas Limpias (v1.1.0)

### Eliminación del cargador de logo independiente
- Eliminado `customLionLogo` de `BrandAssets` (`src/types.ts`), del componente `BrandAssetsSection` (`src/components/editor/BrandAssetsModal.tsx`) y de `FortunLionLogo` (`src/components/brand/FortunLionLogo.tsx`).
- Limpieza automática en `loadBrandAssets()` (`src/utils/storage.ts`): si existía una clave `customLionLogo` heredada en `localStorage`, se elimina al cargar.
- En **Activos de Marca** quedan únicamente dos cargadores:
  - **Fondo Firma Horizontal (1600×380)** + checkbox discreto `"El fondo horizontal ya incluye 'FORTUN' y línea roja"` (`horizontalBgIncludesWordmark`, `false` por defecto).
  - **Fondo Tarjeta Vertical (1080×1920)**.

### Modo de capas limpias sobre fondos personalizados (sin superposición)
- **Tarjeta Vertical (`src/components/renderers/VerticalCard.tsx`):** Al cargar un fondo vertical personalizado, se omiten el SVG de fondo (incluyendo encabezado negro y marco blanco en "U") y el bloque de encabezado codificado (león plata, wordmark `FORTUN` y línea roja). Solo se renderizan las capas dinámicas del empleado: foto circular con borde/glow, nombre, cargo, línea vertical con nodos dinámicos (3 o 4), íconos y datos de contacto.
- **Firma Horizontal (`src/components/renderers/HorizontalSignature.tsx`):** Al cargar un fondo horizontal personalizado, se oculta automáticamente el isotipo SVG del león derecho. Si `horizontalBgIncludesWordmark` está activado, también se ocultan la línea roja afilada y el wordmark `FORTUN` del bloque central-izquierdo manteniendo Nombre y Cargo anclados en su posición superior exacta.
- **Paridad Vista Previa ↔ Exportación:** El stage offscreen 1:1 recibe exactamente el mismo estado `brandAssets`, garantizando que las imágenes PNG/JPG exportadas reflejen fielmente las capas ocultas.

### Ajuste fino de encuadre (4 teléfonos en Firma Horizontal)
- En `HorizontalSignature.tsx`, cuando hay 4 líneas de teléfono, se ajustó la distribución vertical (`rowY = [94, 162, 229, 296]`, fuente `16.8px`, interlineado `1.2`) para otorgar un margen superior limpio respecto al borde negro superior y mantener separación holgada sobre la fila de correo electrónico.

---

## 2026-12-15 — Integración Permanente de Fondos Oficiales (v1.2.0)

### Fondos oficiales integrados desde `public/assets/`
- Normalizados los archivos oficiales en `public/assets/`:
  - `public/assets/fondo-firma-horizontal.jpeg` (incluye fondo azul eléctrico/circuitos y el isotipo blanco del león a la derecha).
  - `public/assets/fondo-tarjeta-vertical.jpeg` (incluye encabezado negro en V, león + `FORTUN` plata, línea roja y marco blanco en "U").
- Definidos como fondos por defecto en `OFFICIAL_BRAND_ASSETS` (`src/utils/storage.ts`) usando `import.meta.env.BASE_URL`.
- **Capas limpias por defecto:** `HorizontalSignature.tsx` y `VerticalCard.tsx` renderizan siempre el fondo oficial (o el reemplazo temporal cargado por el usuario) sin superponer el león derecho ni el encabezado/marco vectorial codificado. En la firma horizontal, el wordmark `FORTUN` y la línea roja permanecen activos por defecto (ya que el fondo oficial horizontal no los incluye) y siguen siendo ocultables mediante el checkbox en **Activos de Marca**.
- Añadido botón **"Restaurar fondos oficiales"** en `BrandAssetsSection` (`src/components/editor/BrandAssetsModal.tsx`) conectado a `clearBrandAssets()` para limpiar `localStorage` y regresar de inmediato a los archivos oficiales de `public/assets/`.

### Exportación a prueba de CORS e imágenes en blanco
- En `src/utils/exportImage.ts`, `prepareImagesForExport()` pre-decodifica todas las etiquetas `<img>` del stage de exportación y convierte automáticamente las rutas same-origin `/assets/...` a Data URLs Base64 en memoria (con caché) antes de invocar `html-to-image`, garantizando exportaciones PNG/JPG nítidas sin errores de CORS ni fondos en blanco.

---

## 2026-12-15 — Limpieza de Datos Personales y Estado Inicial Genérico (v1.3.0)

### Eliminación total de datos reales de empleados
- Eliminados todos los nombres, correos y teléfonos reales predeterminados en `src/presets.ts` y `src/App.tsx`.
- El estado inicial (`createInitialProfile`) inicia con `fullName: ""`, `email: ""` y campos de teléfono vacíos (`""`) con `placeholder` claros adaptados a cada variante (`Nombre Apellido`, `(786) 000-0000`, `+1 (786)-000-0000`, `Ext 000`, `nombre@fortunadvance.com`), manteniendo únicamente los datos corporativos (sitio web y dirección de oficina).
- Migrada la clave de `localStorage` del último perfil de `fortun_id_studio_last_profile_v1` a `v2` (eliminando automáticamente la clave `v1` si existía) para evitar que persistan datos de ejemplo heredados.

### Cambio de variantes no destructivo y placeholders en vista previa
- `handleSelectVariant` y `adaptPhonesToVariant()` ajustan únicamente la estructura de la variante (cantidad de líneas de teléfono, WhatsApp, formato `+1` y visibilidad del correo en la tarjeta) sin sobrescribir datos personales ya ingresados.
- `HorizontalSignature.tsx` y `VerticalCard.tsx` muestran textos de ejemplo genéricos sutiles (`Nombre Apellido`, `Cargo`, `correo@fortunadvance.com` y líneas de teléfono acordes a la variante) cuando los campos están vacíos, reemplazándose en vivo al escribir.
- Añadido botón discreto **"Limpiar formulario"** en el panel de **Información del Empleado** para vaciar Foto, Nombre, Teléfonos y Correo al pasar al siguiente empleado sin alterar fondos, sitio web ni dirección.
