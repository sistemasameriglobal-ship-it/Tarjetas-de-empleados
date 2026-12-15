import React, { useRef, useState } from 'react';
import { Move, RotateCcw, Trash2, Upload, ZoomIn } from 'lucide-react';
import { PhotoSettings } from '../../types';
import { readFileAsDataUrl } from '../../utils/exportImage';

interface PhotoCropControlProps {
  photo: PhotoSettings;
  onChange: (next: PhotoSettings) => void;
}

export const PhotoCropControl: React.FC<PhotoCropControlProps> = ({ photo, onChange }) => {
  const inputRef = useRef<HTMLInputElement>(null);
  const [isDraggingFile, setIsDraggingFile] = useState(false);
  const [isPanning, setIsPanning] = useState(false);
  const panStartRef = useRef<{ x: number; y: number; offsetX: number; offsetY: number } | null>(null);

  const handleFile = async (file: File | undefined) => {
    if (!file || !file.type.startsWith('image/')) return;
    try {
      const dataUrl = await readFileAsDataUrl(file);
      onChange({
        src: dataUrl,
        zoom: 1,
        offsetX: 0,
        offsetY: 0,
      });
    } catch {
      // ignore invalid file
    }
  };

  const handleDrop = (e: React.DragEvent) => {
    e.preventDefault();
    setIsDraggingFile(false);
    const file = e.dataTransfer.files?.[0];
    void handleFile(file);
  };

  const handlePointerDown = (e: React.PointerEvent<HTMLDivElement>) => {
    if (!photo.src) return;
    e.currentTarget.setPointerCapture(e.pointerId);
    setIsPanning(true);
    panStartRef.current = {
      x: e.clientX,
      y: e.clientY,
      offsetX: photo.offsetX,
      offsetY: photo.offsetY,
    };
  };

  const handlePointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
    if (!isPanning || !panStartRef.current) return;
    const dx = e.clientX - panStartRef.current.x;
    const dy = e.clientY - panStartRef.current.y;
    // Invert drag feel so dragging right moves the image right (object-position decreases)
    const nextX = Math.max(-50, Math.min(50, Math.round(panStartRef.current.offsetX - dx * 0.6)));
    const nextY = Math.max(-50, Math.min(50, Math.round(panStartRef.current.offsetY - dy * 0.6)));
    onChange({ ...photo, offsetX: nextX, offsetY: nextY });
  };

  const handlePointerUp = () => {
    setIsPanning(false);
    panStartRef.current = null;
  };

  return (
    <div className="space-y-3">
      <div className="flex items-center justify-between">
        <label className="text-xs font-semibold uppercase tracking-wider text-slate-400">
          Fotografía del Empleado
        </label>
        {photo.src && (
          <div className="flex items-center gap-1.5">
            <button
              type="button"
              onClick={() => onChange({ ...photo, zoom: 1, offsetX: 0, offsetY: 0 })}
              className="inline-flex items-center gap-1 rounded-md px-2 py-1 text-xs text-slate-400 hover:bg-slate-800 hover:text-slate-200 transition"
              title="Restablecer encuadre"
            >
              <RotateCcw className="h-3.5 w-3.5" />
              Centrar
            </button>
            <button
              type="button"
              onClick={() => onChange({ src: null, zoom: 1, offsetX: 0, offsetY: 0 })}
              className="inline-flex items-center gap-1 rounded-md px-2 py-1 text-xs text-rose-400 hover:bg-rose-500/10 transition"
              title="Quitar foto"
            >
              <Trash2 className="h-3.5 w-3.5" />
              Quitar
            </button>
          </div>
        )}
      </div>

      <input
        ref={inputRef}
        type="file"
        accept="image/*"
        className="hidden"
        onChange={(e) => {
          void handleFile(e.target.files?.[0]);
          e.target.value = '';
        }}
      />

      {!photo.src ? (
        <div
          onDragOver={(e) => {
            e.preventDefault();
            setIsDraggingFile(true);
          }}
          onDragLeave={() => setIsDraggingFile(false)}
          onDrop={handleDrop}
          onClick={() => inputRef.current?.click()}
          className={`flex cursor-pointer flex-col items-center justify-center rounded-xl border border-dashed px-4 py-6 text-center transition ${
            isDraggingFile
              ? 'border-sky-400 bg-sky-500/10'
              : 'border-slate-700/80 bg-[#0d121c] hover:border-slate-500 hover:bg-[#111826]'
          }`}
        >
          <Upload className="mb-2 h-6 w-6 text-sky-400" />
          <p className="text-sm font-medium text-slate-200">
            Arrastra una foto o haz clic para subir
          </p>
          <p className="mt-1 text-xs text-slate-500">PNG, JPG o WebP · Procesamiento 100% local</p>
        </div>
      ) : (
        <div className="rounded-xl border border-slate-800 bg-[#0d121c] p-3.5">
          <div className="flex flex-col sm:flex-row items-center gap-4">
            {/* Interactive circular drag-to-pan preview */}
            <div className="flex flex-col items-center gap-1.5">
              <div
                onPointerDown={handlePointerDown}
                onPointerMove={handlePointerMove}
                onPointerUp={handlePointerUp}
                onPointerCancel={handlePointerUp}
                className={`relative h-24 w-24 shrink-0 overflow-hidden rounded-full border-2 border-white shadow-[0_0_16px_rgba(56,189,248,0.35)] touch-none ${
                  isPanning ? 'cursor-grabbing' : 'cursor-grab'
                }`}
                title="Arrastra para encuadrar el rostro"
              >
                <img
                  src={photo.src}
                  alt="Vista previa encuadre"
                  draggable={false}
                  style={{
                    width: '100%',
                    height: '100%',
                    objectFit: 'cover',
                    objectPosition: `${50 + photo.offsetX}% ${50 + photo.offsetY}%`,
                    transform: `scale(${photo.zoom})`,
                    transformOrigin: 'center center',
                  }}
                />
              </div>
              <span className="inline-flex items-center gap-1 text-[11px] text-slate-500">
                <Move className="h-3 w-3" /> Arrastra para mover
              </span>
            </div>

            {/* Sliders */}
            <div className="w-full flex-1 space-y-2.5">
              <div>
                <div className="mb-1 flex items-center justify-between text-xs text-slate-400">
                  <span className="inline-flex items-center gap-1">
                    <ZoomIn className="h-3.5 w-3.5 text-sky-400" /> Zoom
                  </span>
                  <span className="font-mono text-slate-300">{Math.round(photo.zoom * 100)}%</span>
                </div>
                <input
                  type="range"
                  min={1}
                  max={2.6}
                  step={0.02}
                  value={photo.zoom}
                  onChange={(e) => onChange({ ...photo, zoom: parseFloat(e.target.value) })}
                  className="h-1.5 w-full cursor-pointer appearance-none rounded-lg bg-slate-800 accent-sky-500"
                />
              </div>

              <div className="grid grid-cols-2 gap-2.5">
                <div>
                  <div className="mb-1 flex justify-between text-[11px] text-slate-400">
                    <span>Posición X</span>
                    <span className="font-mono">{photo.offsetX}%</span>
                  </div>
                  <input
                    type="range"
                    min={-50}
                    max={50}
                    step={1}
                    value={photo.offsetX}
                    onChange={(e) => onChange({ ...photo, offsetX: parseInt(e.target.value, 10) })}
                    className="h-1.5 w-full cursor-pointer appearance-none rounded-lg bg-slate-800 accent-sky-500"
                  />
                </div>
                <div>
                  <div className="mb-1 flex justify-between text-[11px] text-slate-400">
                    <span>Posición Y</span>
                    <span className="font-mono">{photo.offsetY}%</span>
                  </div>
                  <input
                    type="range"
                    min={-50}
                    max={50}
                    step={1}
                    value={photo.offsetY}
                    onChange={(e) => onChange({ ...photo, offsetY: parseInt(e.target.value, 10) })}
                    className="h-1.5 w-full cursor-pointer appearance-none rounded-lg bg-slate-800 accent-sky-500"
                  />
                </div>
              </div>

              <button
                type="button"
                onClick={() => inputRef.current?.click()}
                className="w-full rounded-lg border border-slate-700/80 bg-slate-900/70 py-1.5 text-xs font-medium text-slate-300 hover:border-slate-600 hover:text-white transition"
              >
                Cambiar fotografía
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
