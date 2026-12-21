# Fortun ID Studio

Aplicación web 100% local (client-side) con soporte **multi-marca** (**FORTUN** y **PRIMO CASH**) para generar **Tarjetas Digitales Verticales (1080×1920 px)** y **Firmas de Correo Electrónico Horizontales (1600×380 px)** listas para descargar en alta resolución (PNG/JPG a 1x, 2x o 3x) y usar directamente en WhatsApp, Outlook y Gmail.

## Funcionalidades

- **Selector Multi-Marca (FORTUN / PRIMO CASH):** Alterna entre las plantillas independientes de **FORTUN** y **PRIMO CASH** conservando los datos ya escritos del empleado (Foto, Nombre, Cargo, Teléfonos y Correo) mientras actualiza automáticamente los presets corporativos (sitio web y dirección).
- **Plantillas FORTUN (5 variantes sincronizadas en 1 clic):**
  1. **Completa con Extensión y WhatsApp:** Teléfono principal con extensión + línea directa con ícono de WhatsApp (4 nodos en ambos formatos).
  2. **Completa Multi-línea (hasta 4 tel.):** Hasta 4 teléfonos apilados con auto-ajuste tipográfico (4 nodos en ambos formatos).
  3. **Compacta (+1) sin Correo en Tarjeta:** 2 teléfonos con prefijo `+1`. Firma con 4 nodos y tarjeta vertical con 3 nodos (sin correo por defecto, con interruptor opcional).
  4. **Mínima (Teléfono + Correo):** Únicamente teléfono principal y correo electrónico, con **2 nodos centrados** en firma horizontal y tarjeta vertical (sin sitio web ni dirección).
  5. **Mínima (Teléfono + WhatsApp + Correo):** Teléfono principal, WhatsApp (con su ícono dedicado) y correo electrónico en filas separadas, con **3 nodos centrados** en firma horizontal y tarjeta vertical (sin sitio web ni dirección).
- **Plantilla PRIMO CASH (estética clara, verde esmeralda y oro metálico):**
  - **Tarjeta Vertical (`1080×1920`):** Foto circular superior con borde dorado metálico, medallón PRIMO CASH superpuesto (compatible con máscara PNG transparente superior), línea vertical recta verde oscuro sin nodos, íconos sólidos en orden `Teléfono → Correo → Dirección → Sitio Web` y franja dorada inferior (`“WHEN BANKS SAY NO, WE SAY YES”`).
  - **Firma Horizontal (`1600×380`):** Foto circular con borde dorado sobre acento verde izquierdo, bloque central tipográfico con divisor verde corto, 4 campos sin línea separadora vertical, medallón derecho (oculto automáticamente al cargar fondo horizontal) y franja dorada inferior.
- **Encuadre interactivo de fotografía:** Carga por drag & drop o selector de archivo, zoom y desplazamiento X/Y (mediante controles o arrastre directo).
- **Privacidad y flujo rápido:** Estado inicial limpio sin datos personales precargados y botón **Limpiar formulario** para pasar rápidamente al siguiente empleado.
- **Activos de Marca independientes:**
  - **FORTUN:** Fondos oficiales integrados desde `public/assets/fondo-firma-horizontal.jpeg` y `public/assets/fondo-tarjeta-vertical.jpeg`, con reemplazo temporal y restauración en 1 clic.
  - **PRIMO CASH:** Fondos oficiales integrados desde `public/assets/primo-fondo-firma-horizontal.jpeg` y `public/assets/primo-fondo-tarjeta-vertical.jpeg` (con capa circular superior para que el medallón quede sobre la foto), más reemplazo temporal y restauración en 1 clic.
- **Exportación en alta resolución y compartir nativo:**
  - **FORTUN:** `Nombre_Apellido_Tarjeta.png` / `Nombre_Apellido_Firma.png` (o `.jpg` según formato elegido).
  - **PRIMO CASH:** `Nombre_Apellido_PrimoCash_Tarjeta.png` / `Nombre_Apellido_PrimoCash_Firma.png`.
  - Descarga individual o combinada + modal de vista ampliada.
  - **Compartir por correo (Web Share API):** Genera ambos archivos de imagen en memoria y los envía como **2 archivos separados** (sin comprimir en `.zip`) mediante `navigator.share`, acompañado de un mensaje listo con **saludo dinámico según la hora local** (`buenos días` / `buenas tardes` / `buenas noches`) y el nombre del empleado (con aviso claro y alternativa de descarga en navegadores sin soporte).

## Estructura del Proyecto

```text
public/
├── logo.png                            # Favicon y logo de cabecera de la app (en blanco en UI)
└── assets/
    ├── fondo-firma-horizontal.jpeg     # Fondo oficial horizontal FORTUN
    ├── fondo-tarjeta-vertical.jpeg     # Fondo oficial vertical FORTUN
    ├── primo-fondo-firma-horizontal.jpeg   # Fondo oficial horizontal PRIMO CASH
    └── primo-fondo-tarjeta-vertical.jpeg   # Fondo oficial vertical PRIMO CASH
src/
├── components/
│   ├── brand/
│   │   ├── ContactIcons.tsx            # Íconos circulares metálicos (FORTUN)
│   │   ├── FortunLionLogo.tsx          # Isotipo vectorial del león FORTUN
│   │   ├── PrimoCashMedallion.tsx      # Medallón vectorial PRIMO CASH (escudo, león y aro dorado)
│   │   └── PrimoContactIcons.tsx       # Íconos sólidos en verde esmeralda (PRIMO CASH)
│   ├── editor/
│   │   ├── BrandAssetsModal.tsx        # Gestor de activos de marca separado por empresa
│   │   └── PhotoCropControl.tsx        # Carga y encuadre interactivo (zoom + arrastre X/Y)
│   ├── preview/
│   │   ├── ScaledPreviewFrame.tsx      # Contenedor responsivo con escalado proporcional exacto
│   │   └── ZoomPreviewModal.tsx        # Modal de inspección ampliada previo a la exportación
│   └── renderers/
│       ├── EmployeeAvatar.tsx          # Retrato circular (borde blanco con glow o dorado metálico)
│       ├── HorizontalSignature.tsx     # Firma Horizontal FORTUN (1600×380 px)
│       ├── VerticalCard.tsx            # Tarjeta Vertical FORTUN (1080×1920 px)
│       ├── PrimoHorizontalSignature.tsx# Firma Horizontal PRIMO CASH (1600×380 px)
│       └── PrimoVerticalCard.tsx       # Tarjeta Vertical PRIMO CASH (1080×1920 px)
├── utils/
│   ├── exportImage.ts                  # Motor de exportación PNG/JPG HD (inline Base64 sin CORS)
│   └── storage.ts                      # Persistencia en localStorage (presets, historial y activos)
├── App.tsx                             # Interfaz principal multi-marca + stage 1:1 de exportación
├── presets.ts                          # Presets corporativos y variantes de FORTUN y PRIMO CASH
└── types.ts                            # Tipos TypeScript
```

## Requisitos y Comandos

Requiere **Node.js 18+**.

```bash
# Instalar dependencias
npm install

# Ejecutar servidor local de desarrollo
npm run dev

# Compilar para producción (validación TypeScript + Vite)
npm run build

# Previsualizar build de producción
npm run preview
```
