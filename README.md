# Fortun ID Studio

Aplicación web 100% local (client-side) para generar **Tarjetas Digitales Verticales (1080×1920 px)** y **Firmas de Correo Electrónico Horizontales (1600×380 px)** para el equipo de **FORTUN**, listas para descargar en alta resolución (PNG/JPG a 1x, 2x o 3x) y usar directamente en WhatsApp, Outlook y Gmail.

## Funcionalidades

- **Editor único en tiempo real:** Edita los datos del empleado una sola vez y visualiza simultáneamente la firma horizontal y la tarjeta vertical.
- **3 Variantes preconfiguradas (1 clic):**
  1. **Closing (Tel + Ext + WhatsApp):** Teléfono principal con extensión + línea directa con ícono de WhatsApp (4 nodos en ambos formatos).
  2. **Business Advisor Multi-línea:** Hasta 4 teléfonos apilados con auto-ajuste tipográfico (4 nodos en ambos formatos).
  3. **Business Advisor Compacta (+1):** 2 teléfonos con prefijo `+1`. Firma con 4 nodos y tarjeta vertical con 3 nodos (sin correo por defecto, con interruptor opcional).
- **Encuadre interactivo de fotografía:** Carga por drag & drop o selector de archivo, zoom y desplazamiento X/Y (mediante controles o arrastre directo).
- **Presets rápidos y personalización local:** Selectores rápidos de cargo, dominio web y direcciones de oficina, con soporte para guardar oficinas personalizadas e historial reciente en `localStorage`.
- **Fondos oficiales integrados (`public/assets/`):** Carga automática de los fondos corporativos oficiales de FORTUN (firma horizontal y tarjeta vertical) con capas limpias sin superposición, más opción en **Activos de Marca** para reemplazarlos temporalmente o restaurar los oficiales en 1 clic.
- **Exportación en alta resolución:** Descarga individual (`Nombre_Apellido_Tarjeta.png` / `Nombre_Apellido_Firma.png`) o descarga combinada, más modal de vista ampliada.

## Estructura del Proyecto

```text
src/
├── components/
│   ├── brand/
│   │   ├── ContactIcons.tsx        # Íconos circulares metálicos (teléfono, WhatsApp, correo, web, pin)
│   │   └── FortunLionLogo.tsx      # Isotipo vectorial del león FORTUN (blanco y plata metálico)
│   ├── editor/
│   │   ├── BrandAssetsModal.tsx    # Sección opcional para cargar activos de marca personalizados
│   │   └── PhotoCropControl.tsx    # Carga y encuadre interactivo (zoom + arrastre X/Y)
│   ├── preview/
│   │   ├── ScaledPreviewFrame.tsx  # Contenedor responsivo con escalado proporcional exacto
│   │   └── ZoomPreviewModal.tsx    # Modal de inspección ampliada previo a la exportación
│   └── renderers/
│       ├── EmployeeAvatar.tsx      # Retrato circular con borde blanco y resplandor
│       ├── HorizontalSignature.tsx # Renderizador 1600×380 px de la Firma de Correo
│       └── VerticalCard.tsx        # Renderizador 1080×1920 px de la Tarjeta Digital
├── utils/
│   ├── exportImage.ts              # Motor de exportación PNG/JPG de alta resolución (html-to-image)
│   └── storage.ts                  # Persistencia en localStorage (presets, historial y activos)
├── App.tsx                         # Interfaz principal (editor + vista previa dual + stage de exportación)
├── presets.ts                      # Definición de las 3 variantes y presets corporativos
└── types.ts                        # Tipos TypeScript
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
