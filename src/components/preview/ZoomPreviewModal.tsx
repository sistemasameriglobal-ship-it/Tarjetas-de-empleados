import React, { useEffect } from 'react';
import { Download, X } from 'lucide-react';
import { ScaledPreviewFrame } from './ScaledPreviewFrame';

interface ZoomPreviewModalProps {
  title: string;
  subtitle: string;
  nativeWidth: number;
  nativeHeight: number;
  onClose: () => void;
  onDownload: () => void;
  isExporting: boolean;
  children: React.ReactNode;
}

export const ZoomPreviewModal: React.FC<ZoomPreviewModalProps> = ({
  title,
  subtitle,
  nativeWidth,
  nativeHeight,
  onClose,
  onDownload,
  isExporting,
  children,
}) => {
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [onClose]);

  const isVertical = nativeHeight > nativeWidth;

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/85 p-4 backdrop-blur-sm"
      onClick={onClose}
    >
      <div
        className="flex max-h-[94vh] w-full max-w-6xl flex-col overflow-hidden rounded-2xl border border-slate-800 bg-[#0b0f17] shadow-2xl"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-center justify-between border-b border-slate-800 px-5 py-3.5">
          <div>
            <h3 className="text-sm font-semibold text-white">{title}</h3>
            <p className="text-xs text-slate-400">{subtitle}</p>
          </div>
          <div className="flex items-center gap-2">
            <button
              type="button"
              disabled={isExporting}
              onClick={onDownload}
              className="inline-flex items-center gap-1.5 rounded-lg bg-sky-600 px-3.5 py-2 text-xs font-semibold text-white hover:bg-sky-500 disabled:opacity-50 transition"
            >
              <Download className="h-3.5 w-3.5" />
              {isExporting ? 'Exportando...' : 'Descargar'}
            </button>
            <button
              type="button"
              onClick={onClose}
              className="rounded-lg p-2 text-slate-400 hover:bg-slate-800 hover:text-white transition"
              aria-label="Cerrar vista ampliada"
            >
              <X className="h-4 w-4" />
            </button>
          </div>
        </div>

        <div className="flex-1 overflow-auto p-6 flex items-center justify-center bg-[#06080d]">
          <div className="w-full flex justify-center">
            <ScaledPreviewFrame
              nativeWidth={nativeWidth}
              nativeHeight={nativeHeight}
              maxWidth={isVertical ? 430 : 1080}
            >
              {children}
            </ScaledPreviewFrame>
          </div>
        </div>
      </div>
    </div>
  );
};
