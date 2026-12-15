import React, { useState } from 'react';
import { ChevronDown, ChevronUp, Image as ImageIcon, RotateCcw, Upload } from 'lucide-react';
import { BrandAssets } from '../../types';
import { readFileAsDataUrl } from '../../utils/exportImage';

interface BrandAssetsSectionProps {
  assets: BrandAssets;
  onChange: (next: BrandAssets) => void;
  onRestoreOfficial: () => void;
}

export const BrandAssetsSection: React.FC<BrandAssetsSectionProps> = ({
  assets,
  onChange,
  onRestoreOfficial,
}) => {
  const [open, setOpen] = useState(false);

  const hasCustomAssets = Boolean(
    assets.customHorizontalBg || assets.customVerticalBg || assets.horizontalBgIncludesWordmark
  );

  const handleUpload = async (
    key: 'customHorizontalBg' | 'customVerticalBg',
    file: File | undefined
  ) => {
    if (!file) return;
    try {
      const dataUrl = await readFileAsDataUrl(file);
      onChange({ ...assets, [key]: dataUrl });
    } catch {
      // ignore
    }
  };

  return (
    <div className="rounded-xl border border-slate-800/90 bg-[#0d121c]">
      <button
        type="button"
        onClick={() => setOpen((v) => !v)}
        className="flex w-full items-center justify-between px-4 py-3 text-left text-xs font-semibold uppercase tracking-wider text-slate-400 hover:text-slate-200 transition"
      >
        <span className="inline-flex items-center gap-2">
          <ImageIcon className="h-4 w-4 text-sky-400" />
          Activos de Marca (Opcional)
          <span
            className={`rounded-full px-2 py-0.5 text-[10px] font-medium normal-case ${
              hasCustomAssets
                ? 'bg-amber-500/20 text-amber-300'
                : 'bg-emerald-500/15 text-emerald-300'
            }`}
          >
            {hasCustomAssets ? 'Personalizado' : 'Oficiales'}
          </span>
        </span>
        {open ? <ChevronUp className="h-4 w-4" /> : <ChevronDown className="h-4 w-4" />}
      </button>

      {open && (
        <div className="space-y-3 border-t border-slate-800/80 px-4 py-3.5 text-xs">
          <p className="text-slate-400 leading-relaxed">
            Los fondos oficiales de FORTUN se cargan automáticamente desde <code className="text-slate-300">public/assets/</code>. Aquí puedes sustituirlos temporalmente si necesitas probar otra versión.
          </p>

          {/* Horizontal Background Loader */}
          <div className="space-y-2.5 rounded-lg border border-slate-800 bg-[#090c12] p-2.5">
            <div className="flex items-center justify-between gap-2">
              <div className="min-w-0">
                <div className="font-medium text-slate-200 truncate">
                  Fondo Firma Horizontal (1600×380)
                </div>
                <div className="text-[11px] text-slate-500 truncate">
                  {assets.customHorizontalBg
                    ? 'Usando fondo temporal personalizado'
                    : 'Activo: /assets/fondo-firma-horizontal.jpeg'}
                </div>
              </div>
              <div className="flex shrink-0 items-center gap-1.5">
                {assets.customHorizontalBg && (
                  <button
                    type="button"
                    onClick={() => onChange({ ...assets, customHorizontalBg: null })}
                    className="rounded-md border border-slate-700 px-2 py-1 text-[11px] text-slate-300 hover:bg-slate-800 transition"
                    title="Volver al fondo oficial horizontal"
                  >
                    <RotateCcw className="h-3.5 w-3.5" />
                  </button>
                )}
                <label className="inline-flex cursor-pointer items-center gap-1 rounded-md bg-slate-800 px-2.5 py-1.5 text-[11px] font-medium text-slate-200 hover:bg-slate-700 transition">
                  <Upload className="h-3.5 w-3.5" />
                  {assets.customHorizontalBg ? 'Cambiar' : 'Reemplazar'}
                  <input
                    type="file"
                    accept="image/*"
                    className="hidden"
                    onChange={(e) => {
                      void handleUpload('customHorizontalBg', e.target.files?.[0]);
                      e.target.value = '';
                    }}
                  />
                </label>
              </div>
            </div>

            <label className="flex cursor-pointer items-center gap-2 border-t border-slate-800/80 pt-2 text-[11px] text-slate-400 hover:text-slate-300 transition">
              <input
                type="checkbox"
                checked={assets.horizontalBgIncludesWordmark}
                onChange={(e) =>
                  onChange({ ...assets, horizontalBgIncludesWordmark: e.target.checked })
                }
                className="h-3.5 w-3.5 rounded border-slate-700 bg-slate-900 accent-sky-500"
              />
              <span>El fondo horizontal ya incluye &apos;FORTUN&apos; y línea roja</span>
            </label>
          </div>

          {/* Vertical Background Loader */}
          <div className="flex items-center justify-between gap-2 rounded-lg border border-slate-800 bg-[#090c12] p-2.5">
            <div className="min-w-0">
              <div className="font-medium text-slate-200 truncate">
                Fondo Tarjeta Vertical (1080×1920)
              </div>
              <div className="text-[11px] text-slate-500 truncate">
                {assets.customVerticalBg
                  ? 'Usando fondo temporal personalizado'
                  : 'Activo: /assets/fondo-tarjeta-vertical.jpeg'}
              </div>
            </div>
            <div className="flex shrink-0 items-center gap-1.5">
              {assets.customVerticalBg && (
                <button
                  type="button"
                  onClick={() => onChange({ ...assets, customVerticalBg: null })}
                  className="rounded-md border border-slate-700 px-2 py-1 text-[11px] text-slate-300 hover:bg-slate-800 transition"
                  title="Volver al fondo oficial vertical"
                >
                  <RotateCcw className="h-3.5 w-3.5" />
                </button>
              )}
              <label className="inline-flex cursor-pointer items-center gap-1 rounded-md bg-slate-800 px-2.5 py-1.5 text-[11px] font-medium text-slate-200 hover:bg-slate-700 transition">
                <Upload className="h-3.5 w-3.5" />
                {assets.customVerticalBg ? 'Cambiar' : 'Reemplazar'}
                <input
                  type="file"
                  accept="image/*"
                  className="hidden"
                  onChange={(e) => {
                    void handleUpload('customVerticalBg', e.target.files?.[0]);
                    e.target.value = '';
                  }}
                />
              </label>
            </div>
          </div>

          {/* Restore official backgrounds button */}
          <button
            type="button"
            onClick={onRestoreOfficial}
            className="flex w-full items-center justify-center gap-1.5 rounded-lg border border-slate-700/80 bg-slate-900/80 py-2 text-[11px] font-medium text-slate-300 hover:border-sky-500/50 hover:text-white transition"
          >
            <RotateCcw className="h-3.5 w-3.5 text-sky-400" />
            Restaurar fondos oficiales
          </button>
        </div>
      )}
    </div>
  );
};
