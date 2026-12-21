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

---

## 2026-12-15 — Soporte Multi-Marca: FORTUN + PRIMO CASH (v2.0.0)

### Arquitectura Multi-Marca
- Añadido `BrandId = 'fortun' | 'primo-cash'` en `src/types.ts` y campo `brand` en `EmployeeProfile` (con fallback automático a `'fortun'` para registros previos en `localStorage`).
- Agregado **Selector de Marca / Empresa** en la parte superior del panel de control (`src/App.tsx`):
  - Al cambiar entre **FORTUN** y **PRIMO CASH**, se conservan intactos los datos ya escritos del empleado (Foto, Nombre, Cargo, Teléfonos y Correo) y se actualizan automáticamente los presets corporativos (Sitio web y Dirección).
  - Las 3 variantes actuales de FORTUN se mantienen intactas y separadas de la plantilla PRIMO CASH.
  - Cero datos personales hardcodeados de empleados en ninguna de las dos marcas.

### Plantillas PRIMO CASH
- **Componentes de marca:**
  - `src/components/brand/PrimoCashMedallion.tsx`: Medallón circular vectorial en verde esmeralda (`#032e2a`), borde dorado metálico, escudo verde con león blanco, ondas y tipografía `PRIMO / CASH`.
  - `src/components/brand/PrimoContactIcons.tsx`: Íconos sólidos en `#032e2a` sin círculos (Teléfono, Correo, Pin de Dirección y Globo Web).
  - `src/components/renderers/EmployeeAvatar.tsx`: Añadido modo `borderStyle="gold-metallic"` (borde dorado metálico sin glow blanco) manteniendo `white-glow` por defecto para FORTUN.
- **Tarjeta Digital Vertical (`src/components/renderers/PrimoVerticalCard.tsx`, `1080×1920 px`):**
  - Fondo claro plateado con ondas, esquina superior izquierda verde esmeralda con ribete dorado y franja dorada metálica inferior (`“WHEN BANKS SAY NO, WE SAY YES”`).
  - Foto circular más alta (`top: 104px`, `696px`) con borde dorado y medallón PRIMO CASH superpuesto en la parte inferior central (`z-index` superior al de la foto).
  - Nombre en serif negra bold, cargo en serif negra regular, divisor horizontal verde corto, línea vertical recta verde sin nodos e íconos/datos en orden exacto: **Teléfono → Correo → Dirección → Sitio Web** (`1450 NW 8TH AVENUE / SUITE 210, DORAL, FL 33172`, `www.primo.cash`).
  - Soporte para switch **"El fondo ya incluye el logo / Usar como máscara superior (PNG transparente)"**: coloca la foto detrás del PNG transparente (`zIndex: 1` vs `zIndex: 5`) y oculta el medallón vectorial para que la foto nunca cubra el medallón del PNG.
- **Firma de Correo Horizontal (`src/components/renderers/PrimoHorizontalSignature.tsx`, `1600×380 px`):**
  - Fondo claro con bloque verde/dorado izquierdo, acento verde inferior derecho, franja dorada inferior completa, foto circular con borde dorado respetando el margen inferior, bloque tipográfico central-izquierdo, 4 bloques de contacto **sin línea vertical separadora** en el mismo orden exacto y medallón derecho (oculto automáticamente al cargar fondo horizontal).

### Activos Independientes y Exportación
- Separados en `BrandAssets` (`src/types.ts`, `src/utils/storage.ts` y `src/components/editor/BrandAssetsModal.tsx`) los fondos de **FORTUN** y **PRIMO CASH** para que nunca se sobrescriban entre sí.
- Detección automática en `App.tsx` de fondos opcionales `/assets/primo-fondo-firma-horizontal.png` y `/assets/primo-fondo-tarjeta-vertical.png` (validando cabecera `Content-Type: image/*`), además de carga manual y restauración por marca.
- Exportación diferenciada: `Nombre_Apellido_PrimoCash_Tarjeta.png` y `Nombre_Apellido_PrimoCash_Firma.png` (con fondo de exportación claro `#f3f5f8` en modo PRIMO CASH).

---

## 2026-12-15 — Integración Permanente de Fondos Oficiales PRIMO CASH y Capa Superior del Medallón (v2.1.0)

### Fondos oficiales integrados desde `public/assets/`
- Integrados como fondos por defecto de PRIMO CASH (`OFFICIAL_PRIMO_ASSETS` en `src/utils/storage.ts`):
  - `public/assets/primo-fondo-tarjeta-vertical.jpeg` (`900×1600`, proporción 9:16 exacta).
  - `public/assets/primo-fondo-firma-horizontal.jpeg` (`1514×350`).
- Eliminada toda duplicación de adornos codificados (medallón SVG, franja dorada inferior y curvas) en `PrimoVerticalCard.tsx` y `PrimoHorizontalSignature.tsx`; solo se renderizan las capas dinámicas del empleado sobre los fondos oficiales.

### Arquitectura de 3 capas para el medallón en Tarjeta Vertical PRIMO CASH
- En `PrimoVerticalCard.tsx`, se midió exactamente el bounding box del medallón en `primo-fondo-tarjeta-vertical.jpeg` (`left: 393px`, `top: 650px`, `292×292px` en coordenadas `1080×1920`) para aplicar el recorte circular sin editar PNG:
  1. **Capa base (`z-0`):** Imagen completa `/assets/primo-fondo-tarjeta-vertical.jpeg`.
  2. **Capa media (`z-10`):** Foto circular del empleado (`696px`, `top: 102px`) con borde dorado metálico (`14px`).
  3. **Capa superior (`z-20`):** Ventana circular (`border-radius: 50%`, `overflow: hidden`) posicionada en `(393, 650, 292×292)` con un duplicado de la misma imagen desplazado en `(-393, -650)`, manteniendo el medallón oficial nítido sobre la foto tanto en la vista previa como al exportar con `html-to-image` (todas las `<img>` se convierten a Base64 en `prepareImagesForExport()`).
- En `PrimoHorizontalSignature.tsx`, el fondo oficial se ajusta sin recorte (`objectFit: 'fill'`), la foto circular (`262px`, `left: 60`, `top: 34`) queda alineada sobre la curva verde/dorada izquierda respetando el margen sobre la franja dorada inferior, y los bloques de Nombre/Cargo (`left: 344`) y 4 datos de contacto (`left: 916..1308`) quedan centrados en el área blanca antes del medallón derecho (`x = 1328`).
- Mantenido el botón **"Restaurar fondos oficiales (PRIMO CASH)"** en `BrandAssetsSection`.

---

## 2026-12-16 — Compartir Tarjeta y Firma por Separado con Web Share API (v2.2.0)

### Generación en memoria de 2 archivos de imagen independientes
- En `src/utils/exportImage.ts` se refactorizó el motor de exportación extrayendo `renderNodeToDataUrl()` (que reutiliza `document.fonts.ready` y `prepareImagesForExport()` para evitar errores de CORS o imágenes en blanco) y se añadieron:
  - `renderNodeToFile()`: convierte el Data URL generado a `Blob` en memoria (`dataUrlToBlob` vía `atob` + `Uint8Array`, sin llamadas `fetch` sobre `data:`) y construye un objeto `File` con nombre y MIME (`image/png` o `image/jpeg`) respetando la marca activa (`FORTUN` o `PRIMO CASH`), formato y escala (`1x / 2x / 3x`).
  - `canShareFiles(files)`: valida `navigator.share` y `navigator.canShare({ files })` de forma segura.

### Integración UX en `src/App.tsx`
- Añadido el botón **"Compartir por correo"** junto a los controles de descarga en la barra superior, con estado de carga (`Compartiendo...`) y bloqueo de botones concurrentes durante la generación.
- `handleShareByEmail()` genera por separado `tarjetaFile` (`*_Tarjeta.png|jpg` o `*_PrimoCash_Tarjeta.png|jpg`) y `firmaFile` (`*_Firma.png|jpg` o `*_PrimoCash_Firma.png|jpg`) — **nunca** comprimidos en `.zip` — y los pasa en un único arreglo `files: [tarjetaFile, firmaFile]` a `navigator.share({ files, title, text })` con asunto y descripción personalizados según nombre, cargo y marca del empleado.
- Manejo limpio de `AbortError` cuando el usuario cancela el diálogo nativo del sistema (sin mostrar falsos errores) y mensaje informativo cuando el navegador o dispositivo no soporta compartir múltiples archivos, sugiriendo la descarga individual o combinada.
- Actualizada la documentación en `README.md`.

---

## 2026-12-16 — Saludo Dinámico por Hora al Compartir por Correo (v2.2.1)

### Saludo automático según la hora local y plantilla personalizada
- En `src/utils/exportImage.ts` se agregaron los helpers puros:
  - `getGreetingByHour(date = new Date())`: devuelve `"buenos días"` (`00:00–11:59`), `"buenas tardes"` (`12:00–18:59`) o `"buenas noches"` (`19:00–23:59`) usando `date.getHours()`.
  - `buildShareText(employeeName, date = new Date())`: genera el texto exacto de envío (`Hola, {saludo}, espero estes muy bien, ya quedo lista la tarjeta digital y la firma de correo de {nombreEmpleado}, cualquier cambio que necesiten me van contando, que les vaya muy bien 😁`) con fallback limpio (`"este empleado"`) si el nombre está vacío.
- En `src/App.tsx`, `handleShareByEmail()` usa `buildShareText(profile.fullName)` como `text` de `navigator.share({ files: [tarjetaFile, firmaFile], title, text })`, manteniendo el envío en memoria de las 2 imágenes separadas sin `.zip`.
- Actualizado `README.md` documentando el saludo dinámico por hora junto al flujo de Web Share API.

---

## 2026-12-21 — 2 Nuevas Variantes Minimalistas para FORTUN en Firmas y Tarjetas (v2.3.0)

### Nuevos tipos y presets no destructivos
- Extendido `VariantId` en `src/types.ts` con `'phone-email'` y `'phone-whatsapp-email'`.
- Registradas ambas variantes en `src/presets.ts` (`VARIANT_CONFIGS` y `FORTUN_VARIANT_ORDER`) con la bandera `includeWebAndAddress: false` para omitir sitio web y dirección en ambos formatos sin sobrescribir ni perder foto, nombre, cargo, teléfono, correo ni presets corporativos al cambiar de variante.

### Redistribución dinámica de filas y nodos (2 y 3 nodos)
- **Firma Horizontal (`src/components/renderers/HorizontalSignature.tsx`, `1600×380`):**
  - `phone-email` (**2 nodos**): teléfono principal y correo centrados verticalmente en `y = 148` y `y = 232` (línea vertical `y = 102..278`, badges `42px`).
  - `phone-whatsapp-email` (**3 nodos**): teléfono principal (`y = 122`), fila dedicada de WhatsApp con `WhatsAppBadgeIcon` (`y = 190`) y correo (`y = 258`, línea vertical `y = 78..302`, badges `40px`).
  - Se omiten las filas de sitio web y dirección manteniendo exactamente el mismo fondo oficial/personalizado y capas limpias.
- **Tarjeta Vertical (`src/components/renderers/VerticalCard.tsx`, `1080×1920`):**
  - `phone-email` (**2 nodos**): teléfono (`y = 1475`) y correo (`y = 1635`) centrados con línea vertical `y = 1405..1705`.
  - `phone-whatsapp-email` (**3 nodos**): teléfono (`y = 1418`), fila dedicada de WhatsApp (`y = 1560`, badge `70px`) y correo (`y = 1702`) con línea vertical `y = 1360..1760`.
  - Paridad completa en vista previa, modal de zoom, stage offscreen 1:1 (`html-to-image` + `prepareImagesForExport()`) y envío por Web Share API.

### UI y documentación
- Expuestas las 5 variantes de FORTUN en el selector de `src/App.tsx`, con badges dinámicos de nodos (`2 nodos` / `3 nodos` / `4 nodos`) e indicador discreto `"Oculto en esta variante"` en Sitio Web y Dirección cuando se seleccionan variantes sin web/ubicación.
- Actualizado `README.md`.

---

## 2026-12-21 — Renombrado Visual de las 5 Variantes FORTUN (v2.3.1)

- Actualizados únicamente los títulos visibles (`title`) de las 5 variantes de FORTUN en `src/presets.ts` (manteniendo intactos los IDs internos, lógica y estilos) para describirlas por contenido y no por cargo:
  1. `Completa con Extensión y WhatsApp` (`closing`)
  2. `Completa Multi-línea (hasta 4 tel.)` (`advisor-multi`)
  3. `Compacta (+1) sin Correo en Tarjeta` (`advisor-compact`)
  4. `Mínima (Teléfono + Correo)` (`phone-email`)
  5. `Mínima (Teléfono + WhatsApp + Correo)` (`phone-whatsapp-email`)
- Sincronizadas las menciones en `README.md`.

---

## 2026-12-21 — Favicon y Logo de Cabecera en Blanco con `public/logo.png` (v2.3.2)

- Enlazado `public/logo.png` como favicon (`icon` y `apple-touch-icon`) en `index.html` usando `%BASE_URL%logo.png` para asegurar carga sin 404 en desarrollo y en despliegues de producción (Vercel).
- Reemplazado únicamente el ícono de marca en la cabecera de la UI (`src/App.tsx`) por `${import.meta.env.BASE_URL}logo.png` con filtro CSS `brightness-0 invert` (`object-contain`) para renderizarlo en blanco puro manteniendo sus proporciones exactas.
- **Sin cambios en renderizadores ni exportación:** No se modificaron `VerticalCard.tsx`, `HorizontalSignature.tsx`, `PrimoVerticalCard.tsx`, `PrimoHorizontalSignature.tsx`, `FortunLionLogo.tsx`, `PrimoCashMedallion.tsx`, `src/utils/exportImage.ts` ni los fondos oficiales/personalizados.
- Actualizada la estructura documentada en `README.md`.

---

## 2026-12-21 — Actualización del Emblema del León en Favicon y Cabecera (v2.3.3)

- Actualizado `public/logo.png` con el nuevo emblema completo del león con arco en blanco puro (`1024×1024`, fondo transparente `A=0`), mantenido como logo de cabecera en `src/App.tsx` (`${import.meta.env.BASE_URL}logo.png` con `object-contain brightness-0 invert`).
- Actualizado `index.html` con parámetro de versión (`%BASE_URL%logo.png?v=2`) en `icon` y `apple-touch-icon` para forzar la actualización del favicon en caché del navegador.
- **Sin cambios en tarjetas ni firmas:** Intactos todos los renderizadores, SVGs de marca, fondos y motor de exportación.

---

## 2026-12-21 — Ajuste Fino de Espaciado en Variantes Mínimas (2 y 3 Nodos) y Corrección de Correo en Firma (v2.3.4)

### Compactación vertical y centrado en Tarjeta Vertical (`src/components/renderers/VerticalCard.tsx`)
- **Variante 4 (`phone-email`, 2 nodos):** Acercado el bloque de contacto al bloque de Nombre/Cargo y reducida la distancia entre filas (`y = 1390` y `y = 1506`, paso `116px`), recortando la línea vertical con márgenes simétricos cortos (`y = 1344..1552`, cap `46px`) y centrando mejor el conjunto respecto al marco blanco en "U" (`lineLeft: 192`, `rowLeft: 268`, `rowWidth: 710`).
- **Variante 5 (`phone-whatsapp-email`, 3 nodos):** Unificado el mismo ritmo vertical compacto (`y = 1384, 1500, 1616`, paso `116px`, línea `y = 1336..1664`, `lineLeft: 186`, `rowLeft: 262`).

### Compactación y prevención de truncamiento en Firma Horizontal (`src/components/renderers/HorizontalSignature.tsx`)
- **Variante 4 (`phone-email`, 2 nodos):** Reducida la separación vertical (`y = 158, 222`, paso `64px`) y acortada la línea vertical (`y = 126..254`), acercando el bloque hacia `Nombre / FORTUN` (`lineLeft: 814`, `rowLeft: 852`, `rowWidth: 422`, `rowGap: 14`, `badgeSize: 38`).
- **Variante 5 (`phone-whatsapp-email`, 3 nodos):** Ritmo vertical compacto coherente (`y = 130, 190, 250`, paso `60px`, línea `y = 96..284`, `lineLeft: 818`, `rowLeft: 856`, `rowWidth: 416`).
- **Corrección de truncamiento del correo:** Ajustada la escala tipográfica del correo (`19.5px` para 23–27 caracteres, `18px` para 28–32 y `16.5px` para >32) + mayor ancho útil (`422px`) para que `correo@fortunadvance.com` se muestre completo sin `...` tanto en vista previa como en exportación 1:1.
