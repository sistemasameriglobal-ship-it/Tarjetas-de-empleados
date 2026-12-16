import { toJpeg, toPng } from 'html-to-image';
import { ExportFormat, ExportScale } from '../types';

const inlineDataUrlCache = new Map<string, string>();

export function sanitizeFilename(name: string): string {
  const cleaned = name
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .replace(/[^a-zA-Z0-9\s_-]/g, '')
    .trim()
    .replace(/\s+/g, '_');
  return cleaned || 'Empleado_FORTUN';
}

async function fetchAsDataUrl(url: string): Promise<string> {
  const cached = inlineDataUrlCache.get(url);
  if (cached) return cached;

  const response = await fetch(url, { mode: 'same-origin', cache: 'force-cache' });
  if (!response.ok) {
    throw new Error(`No se pudo cargar el recurso ${url}`);
  }
  const blob = await response.blob();
  const dataUrl = await new Promise<string>((resolve, reject) => {
    const reader = new FileReader();
    reader.onload = () =>
      typeof reader.result === 'string'
        ? resolve(reader.result)
        : reject(new Error('Error al convertir imagen a Data URL'));
    reader.onerror = () => reject(reader.error ?? new Error('Error de lectura de imagen'));
    reader.readAsDataURL(blob);
  });

  inlineDataUrlCache.set(url, dataUrl);
  return dataUrl;
}

async function prepareImagesForExport(
  node: HTMLElement
): Promise<Array<{ img: HTMLImageElement; originalSrc: string }>> {
  const images = Array.from(node.querySelectorAll('img'));
  const restored: Array<{ img: HTMLImageElement; originalSrc: string }> = [];

  await Promise.all(
    images.map(async (img) => {
      const currentSrc = img.getAttribute('src');
      if (!currentSrc) return;

      // Inline same-origin /assets/... images as Base64 Data URLs so html-to-image never hits CORS or blank draws
      if (!currentSrc.startsWith('data:') && !currentSrc.startsWith('blob:')) {
        try {
          const dataUrl = await fetchAsDataUrl(currentSrc);
          restored.push({ img, originalSrc: currentSrc });
          img.src = dataUrl;
        } catch {
          // Fallback to existing src if fetch fails
        }
      }

      if (!img.complete || img.naturalWidth === 0) {
        await new Promise<void>((resolve) => {
          const done = () => resolve();
          img.addEventListener('load', done, { once: true });
          img.addEventListener('error', done, { once: true });
        });
      }

      if (typeof img.decode === 'function') {
        try {
          await img.decode();
        } catch {
          // ignore decode error
        }
      }
    })
  );

  return restored;
}

function dataUrlToBlob(dataUrl: string, fallbackMime: string): Blob {
  const [header, base64Data] = dataUrl.split(',');
  const mimeMatch = header?.match(/data:([^;]+);base64/);
  const mime = mimeMatch?.[1] || fallbackMime;
  const binary = atob(base64Data ?? '');
  const bytes = new Uint8Array(binary.length);
  for (let i = 0; i < binary.length; i += 1) {
    bytes[i] = binary.charCodeAt(i);
  }
  return new Blob([bytes], { type: mime });
}

async function renderNodeToDataUrl(
  node: HTMLElement,
  width: number,
  height: number,
  format: ExportFormat = 'png',
  pixelRatio: ExportScale = 2,
  backgroundColor = '#000208'
): Promise<string> {
  if (document.fonts && document.fonts.ready) {
    await document.fonts.ready;
  }

  const swappedImages = await prepareImagesForExport(node);

  try {
    const options = {
      width,
      height,
      pixelRatio,
      backgroundColor,
      cacheBust: false,
      skipAutoScale: true,
      style: {
        transform: 'none',
        margin: '0',
      },
    };

    return format === 'jpeg'
      ? await toJpeg(node, { ...options, quality: 0.96 })
      : await toPng(node, options);
  } finally {
    for (const { img, originalSrc } of swappedImages) {
      img.src = originalSrc;
    }
  }
}

export async function renderNodeToFile(
  node: HTMLElement,
  filenameBase: string,
  width: number,
  height: number,
  format: ExportFormat = 'png',
  pixelRatio: ExportScale = 2,
  backgroundColor = '#000208'
): Promise<File> {
  const dataUrl = await renderNodeToDataUrl(
    node,
    width,
    height,
    format,
    pixelRatio,
    backgroundColor
  );
  const ext = format === 'jpeg' ? 'jpg' : 'png';
  const mimeType = format === 'jpeg' ? 'image/jpeg' : 'image/png';
  const blob = dataUrlToBlob(dataUrl, mimeType);
  return new File([blob], `${filenameBase}.${ext}`, { type: mimeType });
}

export function getGreetingByHour(date: Date = new Date()): string {
  const hour = date.getHours();
  if (hour < 12) return 'buenos días';
  if (hour <= 18) return 'buenas tardes';
  return 'buenas noches';
}

export function buildShareText(employeeName: string, date: Date = new Date()): string {
  const greeting = getGreetingByHour(date);
  const cleanName = employeeName.trim() || 'este empleado';
  return `Hola, ${greeting}, espero estes muy bien, ya quedo lista la tarjeta digital y la firma de correo de ${cleanName}, cualquier cambio que necesiten me van contando, que les vaya muy bien 😁`;
}

export function canShareFiles(files: File[]): boolean {
  if (typeof navigator === 'undefined') return false;
  if (typeof navigator.share !== 'function') return false;
  if (typeof navigator.canShare !== 'function') return false;
  try {
    return navigator.canShare({ files });
  } catch {
    return false;
  }
}

export async function exportNodeAsImage(
  node: HTMLElement,
  filenameBase: string,
  width: number,
  height: number,
  format: ExportFormat = 'png',
  pixelRatio: ExportScale = 2,
  backgroundColor = '#000208'
): Promise<void> {
  const dataUrl = await renderNodeToDataUrl(
    node,
    width,
    height,
    format,
    pixelRatio,
    backgroundColor
  );
  const ext = format === 'jpeg' ? 'jpg' : 'png';
  const link = document.createElement('a');
  link.download = `${filenameBase}.${ext}`;
  link.href = dataUrl;
  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);
}

export function readFileAsDataUrl(file: File): Promise<string> {
  return new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.onload = () => {
      if (typeof reader.result === 'string') {
        resolve(reader.result);
      } else {
        reject(new Error('No se pudo leer el archivo como Data URL'));
      }
    };
    reader.onerror = () => reject(reader.error ?? new Error('Error al leer archivo'));
    reader.readAsDataURL(file);
  });
}
