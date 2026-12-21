import { useEffect, useMemo, useRef, useState } from 'react';
import {
  BookmarkPlus,
  Building2,
  Check,
  Download,
  Eraser,
  History,
  Mail,
  Maximize2,
  MessageCircle,
  Package,
  Plus,
  Sparkles,
  Trash2,
} from 'lucide-react';
import {
  BrandAssets,
  BrandId,
  EmployeeProfile,
  ExportFormat,
  ExportScale,
  OfficePreset,
  PhoneLine,
  VariantId,
} from './types';
import {
  adaptPhonesForBrand,
  adaptPhonesToVariant,
  createEmptyPrimoPhones,
  createInitialProfile,
  FORTUN_VARIANT_ORDER,
  OFFICE_PRESETS,
  PRIMO_DEFAULTS,
  PRIMO_OFFICE_PRESETS,
  PRIMO_ROLE_PRESETS,
  PRIMO_WEBSITE_PRESETS,
  ROLE_PRESETS,
  VARIANT_CONFIGS,
  WEBSITE_PRESETS,
} from './presets';
import {
  clearBrandAssetsForBrand,
  loadBrandAssets,
  loadCustomOfficePresets,
  loadHistory,
  loadLastProfile,
  saveBrandAssets,
  saveCustomOfficePresets,
  saveHistory,
  saveLastProfile,
} from './utils/storage';
import {
  buildShareText,
  canShareFiles,
  exportNodeAsImage,
  renderNodeToFile,
  sanitizeFilename,
} from './utils/exportImage';
import { FortunLionLogo } from './components/brand/FortunLionLogo';
import { PrimoCashMedallion } from './components/brand/PrimoCashMedallion';
import {
  HorizontalSignature,
  SIGNATURE_HEIGHT,
  SIGNATURE_WIDTH,
} from './components/renderers/HorizontalSignature';
import {
  CARD_HEIGHT,
  CARD_WIDTH,
  VerticalCard,
} from './components/renderers/VerticalCard';
import { PrimoHorizontalSignature } from './components/renderers/PrimoHorizontalSignature';
import { PrimoVerticalCard } from './components/renderers/PrimoVerticalCard';
import { PhotoCropControl } from './components/editor/PhotoCropControl';
import { BrandAssetsSection } from './components/editor/BrandAssetsModal';
import { ScaledPreviewFrame } from './components/preview/ScaledPreviewFrame';
import { ZoomPreviewModal } from './components/preview/ZoomPreviewModal';

export function App() {
  const [profile, setProfile] = useState<EmployeeProfile>(() => {
    const saved = loadLastProfile();
    return saved ?? createInitialProfile('closing', 'fortun');
  });
  const [brandAssets, setBrandAssets] = useState<BrandAssets>(() => loadBrandAssets());
  const [history, setHistory] = useState<EmployeeProfile[]>(() => loadHistory());
  const [customOffices, setCustomOffices] = useState<OfficePreset[]>(() =>
    loadCustomOfficePresets()
  );

  const [exportFormat, setExportFormat] = useState<ExportFormat>('png');
  const [exportScale, setExportScale] = useState<ExportScale>(2);
  const [exportingTarget, setExportingTarget] = useState<
    'none' | 'card' | 'sig' | 'both' | 'share'
  >('none');
  const [statusMessage, setStatusMessage] = useState<string | null>(null);
  const [zoomModal, setZoomModal] = useState<'none' | 'sig' | 'card'>('none');

  const sigExportRef = useRef<HTMLDivElement>(null);
  const cardExportRef = useRef<HTMLDivElement>(null);

  const isPrimo = profile.brand === 'primo-cash';
  const currentFortunCfg = VARIANT_CONFIGS[profile.variant] ?? VARIANT_CONFIGS.closing;
  const showWebAndAddressInCurrent = isPrimo || currentFortunCfg.includeWebAndAddress;

  const signatureNodesBadge = isPrimo
    ? 'PRIMO CASH'
    : profile.variant === 'phone-email'
      ? '2 nodos'
      : profile.variant === 'phone-whatsapp-email'
        ? '3 nodos'
        : '4 nodos';

  const cardNodesBadge = isPrimo
    ? 'PRIMO CASH'
    : profile.variant === 'phone-email'
      ? '2 nodos'
      : profile.variant === 'phone-whatsapp-email'
        ? '3 nodos'
        : profile.showEmailOnCard
          ? '4 nodos'
          : '3 nodos (sin correo)';

  // Persist current profile automatically
  useEffect(() => {
    saveLastProfile(profile);
  }, [profile]);

  const brandOffices = useMemo(
    () =>
      isPrimo
        ? [...PRIMO_OFFICE_PRESETS, ...customOffices]
        : [...OFFICE_PRESETS, ...customOffices],
    [isPrimo, customOffices]
  );

  const brandWebsites = isPrimo ? PRIMO_WEBSITE_PRESETS : WEBSITE_PRESETS;
  const brandRoles = isPrimo ? PRIMO_ROLE_PRESETS : ROLE_PRESETS;

  const flashStatus = (msg: string, durationMs = 3400) => {
    setStatusMessage(msg);
    window.setTimeout(() => {
      setStatusMessage((curr) => (curr === msg ? null : curr));
    }, durationMs);
  };

  const handleSelectBrand = (nextBrand: BrandId) => {
    if (nextBrand === profile.brand) return;
    setProfile((prev) => {
      const cfg = VARIANT_CONFIGS[prev.variant];
      const switchingToPrimo = nextBrand === 'primo-cash';
      return {
        ...prev,
        brand: nextBrand,
        // Preserve employee's personal info (photo, fullName, role, phones, email)
        phones: adaptPhonesForBrand(prev.phones, nextBrand, prev.variant),
        // Switch corporate defaults automatically to selected brand
        website: switchingToPrimo ? PRIMO_DEFAULTS.website : cfg.defaultWebsite,
        addressLine1: switchingToPrimo ? PRIMO_DEFAULTS.addressLine1 : cfg.defaultAddressLine1,
        addressLine2: switchingToPrimo ? PRIMO_DEFAULTS.addressLine2 : cfg.defaultAddressLine2,
        showEmailOnCard: switchingToPrimo ? true : cfg.defaultShowEmailOnCard,
        updatedAt: Date.now(),
      };
    });
  };

  const handleSelectVariant = (variant: VariantId) => {
    const cfg = VARIANT_CONFIGS[variant];
    setProfile((prev) => {
      const isDefaultRole =
        !prev.role.trim() ||
        (ROLE_PRESETS as readonly string[]).includes(prev.role.trim());
      return {
        ...prev,
        variant,
        role: isDefaultRole ? cfg.defaultRole : prev.role,
        phones: adaptPhonesToVariant(prev.phones, variant),
        showEmailOnCard: cfg.defaultShowEmailOnCard,
        updatedAt: Date.now(),
      };
    });
  };

  const handleClearForm = () => {
    setProfile((prev) => ({
      ...prev,
      fullName: '',
      email: '',
      phones:
        prev.brand === 'primo-cash'
          ? createEmptyPrimoPhones()
          : VARIANT_CONFIGS[prev.variant].createEmptyPhones(),
      photo: {
        src: null,
        zoom: 1,
        offsetX: 0,
        offsetY: 0,
      },
      updatedAt: Date.now(),
    }));
    flashStatus('Formulario limpiado. Listo para el siguiente empleado.');
  };

  const updatePhone = (id: string, patch: Partial<PhoneLine>) => {
    setProfile((prev) => ({
      ...prev,
      phones: prev.phones.map((p) => (p.id === id ? { ...p, ...patch } : p)),
      updatedAt: Date.now(),
    }));
  };

  const addPhoneLine = () => {
    if (profile.phones.length >= 4) return;
    setProfile((prev) => ({
      ...prev,
      phones: [
        ...prev.phones,
        { id: `p-${Date.now()}`, number: '', extension: '', isWhatsApp: false },
      ],
      updatedAt: Date.now(),
    }));
  };

  const removePhoneLine = (id: string) => {
    if (profile.phones.length <= 1) return;
    setProfile((prev) => ({
      ...prev,
      phones: prev.phones.filter((p) => p.id !== id),
      updatedAt: Date.now(),
    }));
  };

  const handleSaveCustomOffice = () => {
    const l1 = profile.addressLine1.trim();
    const l2 = profile.addressLine2.trim();
    if (!l1 && !l2) return;
    const exists = brandOffices.some(
      (o) =>
        o.addressLine1.toLowerCase() === l1.toLowerCase() &&
        o.addressLine2.toLowerCase() === l2.toLowerCase()
    );
    if (exists) {
      flashStatus('Esta dirección ya existe en los presets.');
      return;
    }
    const next: OfficePreset[] = [
      ...customOffices,
      {
        id: `custom-${Date.now()}`,
        label: `${l1} · ${l2}`,
        addressLine1: l1,
        addressLine2: l2,
      },
    ];
    setCustomOffices(next);
    saveCustomOfficePresets(next);
    flashStatus('Oficina guardada en presets locales.');
  };

  const handleBrandAssetsChange = (next: BrandAssets) => {
    setBrandAssets(next);
    const saved = saveBrandAssets(next);
    if (!saved) {
      flashStatus('Activo aplicado (archivo muy grande para guardar en localStorage).');
    }
  };

  const handleRestoreOfficialAssets = (brand: BrandId) => {
    const next = clearBrandAssetsForBrand(brandAssets, brand);
    setBrandAssets(next);
    flashStatus(
      brand === 'fortun'
        ? 'Fondos oficiales de FORTUN restaurados.'
        : 'Fondos por defecto de PRIMO CASH restaurados.'
    );
  };

  const recordInHistory = (item: EmployeeProfile) => {
    if (!item.fullName.trim()) return;
    const entry: EmployeeProfile = {
      ...item,
      id: `${sanitizeFilename(item.fullName)}-${Date.now()}`,
      updatedAt: Date.now(),
    };
    setHistory((prev) => {
      const deduped = prev.filter(
        (h) =>
          !(
            h.fullName.trim().toLowerCase() === item.fullName.trim().toLowerCase() &&
            (h.brand ?? 'fortun') === item.brand
          )
      );
      const next = [entry, ...deduped].slice(0, 10);
      saveHistory(next);
      return next;
    });
  };

  const getFilenamePrefix = () => {
    const cleanName = sanitizeFilename(profile.fullName);
    return isPrimo ? `${cleanName}_PrimoCash` : cleanName;
  };

  const exportBgColor = isPrimo ? '#f3f5f8' : '#000208';

  const handleExportCard = async () => {
    if (!cardExportRef.current || exportingTarget !== 'none') return;
    setExportingTarget('card');
    try {
      const base = `${getFilenamePrefix()}_Tarjeta`;
      await exportNodeAsImage(
        cardExportRef.current,
        base,
        CARD_WIDTH,
        CARD_HEIGHT,
        exportFormat,
        exportScale,
        exportBgColor
      );
      recordInHistory(profile);
      flashStatus(`Descargada ${base}.${exportFormat === 'jpeg' ? 'jpg' : 'png'} (${exportScale}x)`);
    } catch {
      flashStatus('Error al exportar la tarjeta. Intenta nuevamente.');
    } finally {
      setExportingTarget('none');
    }
  };

  const handleExportSignature = async () => {
    if (!sigExportRef.current || exportingTarget !== 'none') return;
    setExportingTarget('sig');
    try {
      const base = `${getFilenamePrefix()}_Firma`;
      await exportNodeAsImage(
        sigExportRef.current,
        base,
        SIGNATURE_WIDTH,
        SIGNATURE_HEIGHT,
        exportFormat,
        exportScale,
        exportBgColor
      );
      recordInHistory(profile);
      flashStatus(`Descargada ${base}.${exportFormat === 'jpeg' ? 'jpg' : 'png'} (${exportScale}x)`);
    } catch {
      flashStatus('Error al exportar la firma. Intenta nuevamente.');
    } finally {
      setExportingTarget('none');
    }
  };

  const handleExportBoth = async () => {
    if (!cardExportRef.current || !sigExportRef.current || exportingTarget !== 'none') return;
    setExportingTarget('both');
    try {
      const prefix = getFilenamePrefix();
      await exportNodeAsImage(
        cardExportRef.current,
        `${prefix}_Tarjeta`,
        CARD_WIDTH,
        CARD_HEIGHT,
        exportFormat,
        exportScale,
        exportBgColor
      );
      await new Promise((r) => setTimeout(r, 350));
      await exportNodeAsImage(
        sigExportRef.current,
        `${prefix}_Firma`,
        SIGNATURE_WIDTH,
        SIGNATURE_HEIGHT,
        exportFormat,
        exportScale,
        exportBgColor
      );
      recordInHistory(profile);
      flashStatus(`Descargados Tarjeta y Firma de ${profile.fullName || 'Empleado'}`);
    } catch {
      flashStatus('Error durante la descarga combinada.');
    } finally {
      setExportingTarget('none');
    }
  };

  const handleShareByEmail = async () => {
    if (!cardExportRef.current || !sigExportRef.current || exportingTarget !== 'none') return;

    if (typeof navigator === 'undefined' || typeof navigator.share !== 'function') {
      flashStatus(
        'Este navegador no soporta compartir archivos directamente. Usa "Descargar Ambos" o las descargas individuales.',
        5200
      );
      return;
    }

    setExportingTarget('share');
    try {
      const prefix = getFilenamePrefix();
      const tarjetaFile = await renderNodeToFile(
        cardExportRef.current,
        `${prefix}_Tarjeta`,
        CARD_WIDTH,
        CARD_HEIGHT,
        exportFormat,
        exportScale,
        exportBgColor
      );
      const firmaFile = await renderNodeToFile(
        sigExportRef.current,
        `${prefix}_Firma`,
        SIGNATURE_WIDTH,
        SIGNATURE_HEIGHT,
        exportFormat,
        exportScale,
        exportBgColor
      );

      const files = [tarjetaFile, firmaFile];
      if (!canShareFiles(files)) {
        flashStatus(
          'Tu navegador o dispositivo no permite compartir múltiples imágenes directamente. Usa "Descargar Ambos" o las descargas individuales.',
          5200
        );
        return;
      }

      const brandLabel = isPrimo ? 'PRIMO CASH' : 'FORTUN';
      const employeeName = profile.fullName.trim();
      const title = `Tarjeta Digital y Firma ${brandLabel} — ${employeeName || 'Empleado'}`;
      const text = buildShareText(employeeName);

      await navigator.share({
        files,
        title,
        text,
      });

      recordInHistory(profile);
      flashStatus('Tarjeta y Firma compartidas por separado.');
    } catch (err) {
      const errName = (err as { name?: string } | null)?.name;
      if (errName === 'AbortError') {
        return;
      }
      flashStatus(
        'No se pudo abrir el menú de compartir. Puedes usar "Descargar Ambos" o las descargas individuales.',
        4800
      );
    } finally {
      setExportingTarget('none');
    }
  };

  const renderSignature = (idPrefix: string) =>
    isPrimo ? (
      <PrimoHorizontalSignature
        profile={profile}
        brandAssets={brandAssets}
        idPrefix={idPrefix}
      />
    ) : (
      <HorizontalSignature
        profile={profile}
        brandAssets={brandAssets}
        idPrefix={idPrefix}
      />
    );

  const renderCard = (idPrefix: string) =>
    isPrimo ? (
      <PrimoVerticalCard
        profile={profile}
        brandAssets={brandAssets}
        idPrefix={idPrefix}
      />
    ) : (
      <VerticalCard
        profile={profile}
        brandAssets={brandAssets}
        idPrefix={idPrefix}
      />
    );

  return (
    <div className="min-h-screen bg-[#090c12] text-slate-100 flex flex-col">
      {/* Top Bar */}
      <header className="sticky top-0 z-30 border-b border-slate-800/80 bg-[#090c12]/95 backdrop-blur-md">
        <div className="mx-auto flex max-w-[1600px] flex-wrap items-center justify-between gap-3 px-4 py-3 sm:px-6">
          <div className="flex items-center gap-3">
            <div className="flex h-9 w-9 items-center justify-center rounded-lg border border-slate-800 bg-[#0d1424] p-1">
              {isPrimo ? (
                <PrimoCashMedallion size={28} idPrefix="header-primo" />
              ) : (
                <FortunLionLogo tone="white" idPrefix="header-lion" className="h-full w-full" />
              )}
            </div>
            <div>
              <h1 className="text-sm font-bold tracking-wide text-white sm:text-base">
                Fortun ID Studio
              </h1>
              <p className="text-[11px] text-slate-400">
                {isPrimo
                  ? 'Modo PRIMO CASH · Tarjetas Digitales y Firmas Corporativas'
                  : 'Modo FORTUN · Tarjetas Digitales y Firmas Corporativas'}
              </p>
            </div>
          </div>

          <div className="flex flex-wrap items-center gap-2">
            {/* Format & Resolution selector */}
            <div className="flex items-center rounded-lg border border-slate-800 bg-[#0d121c] p-0.5 text-xs">
              {(['png', 'jpeg'] as const).map((fmt) => (
                <button
                  key={fmt}
                  type="button"
                  onClick={() => setExportFormat(fmt)}
                  className={`rounded-md px-2.5 py-1 font-medium uppercase transition ${
                    exportFormat === fmt
                      ? 'bg-slate-800 text-white'
                      : 'text-slate-400 hover:text-slate-200'
                  }`}
                >
                  {fmt === 'jpeg' ? 'JPG' : 'PNG'}
                </button>
              ))}
            </div>

            <div className="flex items-center rounded-lg border border-slate-800 bg-[#0d121c] p-0.5 text-xs">
              {([1, 2, 3] as const).map((sc) => (
                <button
                  key={sc}
                  type="button"
                  onClick={() => setExportScale(sc)}
                  className={`rounded-md px-2 py-1 font-mono font-medium transition ${
                    exportScale === sc
                      ? 'bg-sky-600/30 text-sky-300'
                      : 'text-slate-400 hover:text-slate-200'
                  }`}
                  title={`Exportar a ${sc}x de resolución`}
                >
                  {sc}x
                </button>
              ))}
            </div>

            <button
              type="button"
              disabled={exportingTarget !== 'none'}
              onClick={handleExportCard}
              className="inline-flex items-center gap-1.5 rounded-lg border border-slate-700 bg-slate-900 px-3 py-2 text-xs font-semibold text-slate-100 hover:border-slate-600 hover:bg-slate-800 disabled:opacity-50 transition"
            >
              <Download className="h-3.5 w-3.5 text-sky-400" />
              {exportingTarget === 'card' ? 'Exportando...' : 'Tarjeta'}
            </button>

            <button
              type="button"
              disabled={exportingTarget !== 'none'}
              onClick={handleExportSignature}
              className="inline-flex items-center gap-1.5 rounded-lg border border-slate-700 bg-slate-900 px-3 py-2 text-xs font-semibold text-slate-100 hover:border-slate-600 hover:bg-slate-800 disabled:opacity-50 transition"
            >
              <Download className="h-3.5 w-3.5 text-sky-400" />
              {exportingTarget === 'sig' ? 'Exportando...' : 'Firma'}
            </button>

            <button
              type="button"
              disabled={exportingTarget !== 'none'}
              onClick={handleExportBoth}
              className="inline-flex items-center gap-1.5 rounded-lg bg-sky-600 px-3.5 py-2 text-xs font-semibold text-white hover:bg-sky-500 disabled:opacity-50 transition shadow-sm"
            >
              <Package className="h-3.5 w-3.5" />
              {exportingTarget === 'both' ? 'Descargando...' : 'Descargar Ambos'}
            </button>

            <button
              type="button"
              disabled={exportingTarget !== 'none'}
              onClick={handleShareByEmail}
              className="inline-flex items-center gap-1.5 rounded-lg border border-emerald-500/40 bg-emerald-600/20 px-3.5 py-2 text-xs font-semibold text-emerald-200 hover:bg-emerald-600/30 hover:text-white disabled:opacity-50 transition"
              title="Compartir Tarjeta y Firma como 2 imágenes separadas mediante el menú del sistema"
            >
              <Mail className="h-3.5 w-3.5 text-emerald-400" />
              {exportingTarget === 'share' ? 'Compartiendo...' : 'Compartir por correo'}
            </button>
          </div>
        </div>
      </header>

      {/* Status Toast */}
      {statusMessage && (
        <div className="fixed bottom-5 right-5 z-50 flex items-center gap-2 rounded-xl border border-sky-500/30 bg-[#0d172a] px-4 py-2.5 text-xs font-medium text-sky-100 shadow-xl">
          <Check className="h-4 w-4 text-sky-400" />
          {statusMessage}
        </div>
      )}

      {/* Main Split-View Layout */}
      <main className="mx-auto grid w-full max-w-[1600px] flex-1 grid-cols-1 gap-6 px-4 py-6 sm:px-6 lg:grid-cols-12">
        {/* LEFT COLUMN: Editor Controls */}
        <section className="space-y-5 lg:col-span-5 xl:col-span-4">
          {/* 0. Brand / Company Selector */}
          <div className="rounded-2xl border border-slate-800/90 bg-[#0c1018] p-4 space-y-3">
            <div className="flex items-center justify-between">
              <span className="inline-flex items-center gap-1.5 text-xs font-semibold uppercase tracking-wider text-slate-400">
                <Building2 className="h-3.5 w-3.5 text-sky-400" />
                Marca / Empresa
              </span>
              <span className="text-[11px] text-slate-500">Conserva datos del empleado</span>
            </div>

            <div className="grid grid-cols-2 gap-2">
              <button
                type="button"
                onClick={() => handleSelectBrand('fortun')}
                className={`flex items-center justify-center gap-2 rounded-xl border px-3 py-2.5 text-xs font-bold tracking-wide transition ${
                  !isPrimo
                    ? 'border-sky-500/70 bg-sky-500/15 text-white shadow-sm'
                    : 'border-slate-800 bg-[#090c12] text-slate-400 hover:border-slate-700 hover:text-slate-200'
                }`}
              >
                <span className="h-2 w-2 rounded-full bg-sky-400" />
                FORTUN
              </button>

              <button
                type="button"
                onClick={() => handleSelectBrand('primo-cash')}
                className={`flex items-center justify-center gap-2 rounded-xl border px-3 py-2.5 text-xs font-bold tracking-wide transition ${
                  isPrimo
                    ? 'border-amber-400/70 bg-emerald-950/70 text-amber-200 shadow-sm'
                    : 'border-slate-800 bg-[#090c12] text-slate-400 hover:border-slate-700 hover:text-slate-200'
                }`}
              >
                <span className="h-2 w-2 rounded-full bg-amber-400" />
                PRIMO CASH
              </button>
            </div>
          </div>

          {/* 1. Variant Selector (FORTUN only) or PRIMO CASH template indicator */}
          {!isPrimo ? (
            <div className="rounded-2xl border border-slate-800/90 bg-[#0c1018] p-4 space-y-3">
              <div className="flex items-center justify-between">
                <span className="inline-flex items-center gap-1.5 text-xs font-semibold uppercase tracking-wider text-slate-400">
                  <Sparkles className="h-3.5 w-3.5 text-sky-400" />
                  Variante de Diseño
                </span>
                <span className="text-[11px] text-slate-500">1 clic sincronizado</span>
              </div>

              <div className="grid grid-cols-1 gap-2">
                {FORTUN_VARIANT_ORDER.map((vId) => {
                  const cfg = VARIANT_CONFIGS[vId];
                  const active = profile.variant === vId;
                  return (
                    <button
                      key={vId}
                      type="button"
                      onClick={() => handleSelectVariant(vId)}
                      className={`rounded-xl border p-3 text-left transition ${
                        active
                          ? 'border-sky-500/70 bg-sky-500/10'
                          : 'border-slate-800 bg-[#090c12] hover:border-slate-700'
                      }`}
                    >
                      <div className="flex items-center justify-between gap-2">
                        <span className="text-xs font-semibold text-white">{cfg.title}</span>
                        <span
                          className={`rounded-full px-2 py-0.5 text-[10px] font-medium ${
                            active
                              ? 'bg-sky-500/25 text-sky-300'
                              : 'bg-slate-800 text-slate-400'
                          }`}
                        >
                          {cfg.shortName}
                        </span>
                      </div>
                      <p className="mt-1 text-[11px] leading-snug text-slate-400">
                        {cfg.description}
                      </p>
                    </button>
                  );
                })}
              </div>
            </div>
          ) : (
            <div className="rounded-2xl border border-emerald-900/70 bg-emerald-950/25 px-4 py-3 text-xs">
              <div className="flex items-center justify-between gap-2">
                <span className="font-semibold text-amber-200">Plantilla Oficial PRIMO CASH</span>
                <span className="rounded-full bg-amber-400/15 px-2 py-0.5 text-[10px] font-medium text-amber-300">
                  4 campos
                </span>
              </div>
              <p className="mt-1 text-[11px] text-slate-400">
                Orden de contacto: Teléfono · Correo · Dirección · Sitio Web. Estética clara, verde esmeralda y oro metálico.
              </p>
            </div>
          )}

          {/* 2. Photo Upload & Crop */}
          <div className="rounded-2xl border border-slate-800/90 bg-[#0c1018] p-4">
            <PhotoCropControl
              photo={profile.photo}
              onChange={(photo) => setProfile((prev) => ({ ...prev, photo, updatedAt: Date.now() }))}
            />
          </div>

          {/* 3. Employee Identity & Contact Form */}
          <div className="rounded-2xl border border-slate-800/90 bg-[#0c1018] p-4 space-y-4">
            <div className="flex items-center justify-between gap-2">
              <h2 className="text-xs font-semibold uppercase tracking-wider text-slate-400">
                Información del Empleado
              </h2>
              <button
                type="button"
                onClick={handleClearForm}
                className="inline-flex items-center gap-1 rounded-md px-2 py-1 text-[11px] font-medium text-slate-400 hover:bg-slate-800 hover:text-slate-200 transition"
                title="Limpiar foto, nombre, teléfonos y correo para el siguiente empleado"
              >
                <Eraser className="h-3.5 w-3.5" />
                Limpiar formulario
              </button>
            </div>

            {/* Full Name */}
            <div>
              <label className="mb-1.5 block text-xs font-medium text-slate-300">
                Nombre Completo
              </label>
              <input
                type="text"
                value={profile.fullName}
                onChange={(e) =>
                  setProfile((prev) => ({ ...prev, fullName: e.target.value, updatedAt: Date.now() }))
                }
                placeholder="Nombre Apellido"
                className="w-full rounded-lg border border-slate-800 bg-[#090c12] px-3 py-2 text-sm text-white placeholder-slate-600 focus:border-sky-500 focus:outline-none"
              />
            </div>

            {/* Role + Quick Presets */}
            <div>
              <div className="mb-1.5 flex flex-wrap items-center justify-between gap-1.5">
                <label className="text-xs font-medium text-slate-300">Cargo</label>
                <div className="flex flex-wrap gap-1">
                  {brandRoles.map((role) => (
                    <button
                      key={role}
                      type="button"
                      onClick={() =>
                        setProfile((prev) => ({ ...prev, role, updatedAt: Date.now() }))
                      }
                      className={`rounded-md px-2 py-0.5 text-[11px] transition ${
                        profile.role === role
                          ? 'bg-sky-500/20 text-sky-300 border border-sky-500/40'
                          : 'bg-slate-800/80 text-slate-400 hover:text-slate-200'
                      }`}
                    >
                      {role}
                    </button>
                  ))}
                </div>
              </div>
              <input
                type="text"
                value={profile.role}
                onChange={(e) =>
                  setProfile((prev) => ({ ...prev, role: e.target.value, updatedAt: Date.now() }))
                }
                placeholder={isPrimo ? 'Ej. Accounting Specialist Collection' : 'Business Advisor / Closing'}
                className="w-full rounded-lg border border-slate-800 bg-[#090c12] px-3 py-2 text-sm text-white placeholder-slate-600 focus:border-sky-500 focus:outline-none"
              />
            </div>

            {/* Phones (up to 4 lines, extension + WhatsApp toggle for FORTUN) */}
            <div className="space-y-2">
              <div className="flex items-center justify-between">
                <label className="text-xs font-medium text-slate-300">
                  Teléfonos ({profile.phones.length}/4)
                </label>
                {profile.phones.length < 4 && (
                  <button
                    type="button"
                    onClick={addPhoneLine}
                    className="inline-flex items-center gap-1 rounded-md bg-slate-800/90 px-2 py-1 text-[11px] font-medium text-sky-300 hover:bg-slate-800 transition"
                  >
                    <Plus className="h-3 w-3" /> Agregar línea
                  </button>
                )}
              </div>

              <div className="space-y-2">
                {profile.phones.map((line, index) => (
                  <div
                    key={line.id}
                    className="flex flex-wrap items-center gap-1.5 rounded-lg border border-slate-800/90 bg-[#090c12] p-2"
                  >
                    <input
                      type="text"
                      value={line.number}
                      onChange={(e) => updatePhone(line.id, { number: e.target.value })}
                      placeholder={
                        isPrimo
                          ? PRIMO_DEFAULTS.phonePlaceholder
                          : (VARIANT_CONFIGS[profile.variant].phonePlaceholders[index] ??
                            '(786) 000-0000')
                      }
                      className="min-w-[130px] flex-1 rounded-md border border-slate-800 bg-[#0d121c] px-2.5 py-1.5 text-xs text-white placeholder-slate-600 focus:border-sky-500 focus:outline-none"
                    />
                    <input
                      type="text"
                      value={line.extension ?? ''}
                      onChange={(e) => updatePhone(line.id, { extension: e.target.value })}
                      placeholder="Ext 000"
                      className="w-20 rounded-md border border-slate-800 bg-[#0d121c] px-2 py-1.5 text-xs text-white placeholder-slate-600 focus:border-sky-500 focus:outline-none"
                    />
                    {!isPrimo && (
                      <button
                        type="button"
                        onClick={() => updatePhone(line.id, { isWhatsApp: !line.isWhatsApp })}
                        className={`rounded-md p-1.5 transition ${
                          line.isWhatsApp
                            ? 'bg-emerald-500/20 text-emerald-400 border border-emerald-500/40'
                            : 'bg-slate-800/70 text-slate-500 hover:text-slate-300'
                        }`}
                        title="Mostrar ícono de WhatsApp en esta línea"
                      >
                        <MessageCircle className="h-3.5 w-3.5" />
                      </button>
                    )}
                    {profile.phones.length > 1 && (
                      <button
                        type="button"
                        onClick={() => removePhoneLine(line.id)}
                        className="rounded-md p-1.5 text-slate-500 hover:bg-rose-500/10 hover:text-rose-400 transition"
                        title="Eliminar línea"
                      >
                        <Trash2 className="h-3.5 w-3.5" />
                      </button>
                    )}
                  </div>
                ))}
              </div>
            </div>

            {/* Email + Toggle for Vertical Card (FORTUN standard variants only) */}
            <div className="space-y-2">
              <div className="flex items-center justify-between gap-2">
                <label className="text-xs font-medium text-slate-300">Correo Electrónico</label>
                {!isPrimo && currentFortunCfg.includeWebAndAddress && (
                  <label className="inline-flex cursor-pointer items-center gap-2 text-[11px] text-slate-400">
                    <span>Mostrar en tarjeta</span>
                    <input
                      type="checkbox"
                      checked={profile.showEmailOnCard}
                      onChange={(e) =>
                        setProfile((prev) => ({
                          ...prev,
                          showEmailOnCard: e.target.checked,
                          updatedAt: Date.now(),
                        }))
                      }
                      className="h-3.5 w-3.5 rounded border-slate-700 bg-slate-900 accent-sky-500"
                    />
                  </label>
                )}
              </div>
              <input
                type="email"
                value={profile.email}
                onChange={(e) =>
                  setProfile((prev) => ({ ...prev, email: e.target.value, updatedAt: Date.now() }))
                }
                placeholder={isPrimo ? PRIMO_DEFAULTS.emailPlaceholder : 'nombre@fortunadvance.com'}
                className="w-full rounded-lg border border-slate-800 bg-[#090c12] px-3 py-2 text-sm text-white placeholder-slate-600 focus:border-sky-500 focus:outline-none"
              />
            </div>

            {/* Website + Presets */}
            <div className={showWebAndAddressInCurrent ? '' : 'opacity-50'}>
              <div className="mb-1.5 flex items-center justify-between gap-2">
                <label className="inline-flex items-center gap-1.5 text-xs font-medium text-slate-300">
                  Sitio Web
                  {!showWebAndAddressInCurrent && (
                    <span className="rounded bg-slate-800 px-1.5 py-0.5 text-[10px] font-normal text-slate-400">
                      Oculto en esta variante
                    </span>
                  )}
                </label>
                <div className="flex gap-1.5">
                  {brandWebsites.map((site) => (
                    <button
                      key={site}
                      type="button"
                      onClick={() =>
                        setProfile((prev) => ({ ...prev, website: site, updatedAt: Date.now() }))
                      }
                      className={`rounded-md px-2 py-0.5 text-[11px] transition ${
                        profile.website === site
                          ? 'bg-sky-500/20 text-sky-300 border border-sky-500/40'
                          : 'bg-slate-800/80 text-slate-400 hover:text-slate-200'
                      }`}
                    >
                      {site}
                    </button>
                  ))}
                </div>
              </div>
              <input
                type="text"
                value={profile.website}
                onChange={(e) =>
                  setProfile((prev) => ({ ...prev, website: e.target.value, updatedAt: Date.now() }))
                }
                placeholder={isPrimo ? PRIMO_DEFAULTS.website : 'fortunfunding.com'}
                className="w-full rounded-lg border border-slate-800 bg-[#090c12] px-3 py-2 text-sm text-white placeholder-slate-600 focus:border-sky-500 focus:outline-none"
              />
            </div>

            {/* Address + Presets */}
            <div className={`space-y-2 ${showWebAndAddressInCurrent ? '' : 'opacity-50'}`}>
              <div className="flex items-center justify-between">
                <label className="inline-flex items-center gap-1.5 text-xs font-medium text-slate-300">
                  Dirección de Oficina
                  {!showWebAndAddressInCurrent && (
                    <span className="rounded bg-slate-800 px-1.5 py-0.5 text-[10px] font-normal text-slate-400">
                      Oculto en esta variante
                    </span>
                  )}
                </label>
                <button
                  type="button"
                  onClick={handleSaveCustomOffice}
                  className="inline-flex items-center gap-1 rounded-md px-2 py-0.5 text-[11px] text-slate-400 hover:bg-slate-800 hover:text-sky-300 transition"
                  title="Guardar dirección actual como preset"
                >
                  <BookmarkPlus className="h-3 w-3" /> Guardar preset
                </button>
              </div>

              <div className="flex flex-wrap gap-1.5">
                {brandOffices.map((preset) => {
                  const active =
                    profile.addressLine1 === preset.addressLine1 &&
                    profile.addressLine2 === preset.addressLine2;
                  return (
                    <button
                      key={preset.id}
                      type="button"
                      onClick={() =>
                        setProfile((prev) => ({
                          ...prev,
                          addressLine1: preset.addressLine1,
                          addressLine2: preset.addressLine2,
                          updatedAt: Date.now(),
                        }))
                      }
                      className={`rounded-md px-2 py-1 text-[11px] transition ${
                        active
                          ? 'bg-sky-500/20 text-sky-300 border border-sky-500/40'
                          : 'bg-slate-800/80 text-slate-400 hover:text-slate-200'
                      }`}
                    >
                      {preset.label}
                    </button>
                  );
                })}
              </div>

              <div className="grid grid-cols-1 gap-2 sm:grid-cols-2">
                <input
                  type="text"
                  value={profile.addressLine1}
                  onChange={(e) =>
                    setProfile((prev) => ({
                      ...prev,
                      addressLine1: e.target.value,
                      updatedAt: Date.now(),
                    }))
                  }
                  placeholder={isPrimo ? PRIMO_DEFAULTS.addressLine1 : '3670 NW 6th ST'}
                  className="w-full rounded-lg border border-slate-800 bg-[#090c12] px-3 py-2 text-xs text-white placeholder-slate-600 focus:border-sky-500 focus:outline-none"
                />
                <input
                  type="text"
                  value={profile.addressLine2}
                  onChange={(e) =>
                    setProfile((prev) => ({
                      ...prev,
                      addressLine2: e.target.value,
                      updatedAt: Date.now(),
                    }))
                  }
                  placeholder={isPrimo ? PRIMO_DEFAULTS.addressLine2 : 'MIAMI FL 33125'}
                  className="w-full rounded-lg border border-slate-800 bg-[#090c12] px-3 py-2 text-xs text-white placeholder-slate-600 focus:border-sky-500 focus:outline-none"
                />
              </div>
            </div>
          </div>

          {/* 4. Optional Brand Assets (separated by brand) */}
          <BrandAssetsSection
            activeBrand={profile.brand}
            assets={brandAssets}
            onChange={handleBrandAssetsChange}
            onRestoreOfficial={handleRestoreOfficialAssets}
          />

          {/* 5. Recent History */}
          {history.length > 0 && (
            <div className="rounded-2xl border border-slate-800/90 bg-[#0c1018] p-4 space-y-2.5">
              <div className="flex items-center justify-between">
                <span className="inline-flex items-center gap-1.5 text-xs font-semibold uppercase tracking-wider text-slate-400">
                  <History className="h-3.5 w-3.5 text-sky-400" />
                  Recientes ({history.length})
                </span>
                <button
                  type="button"
                  onClick={() => {
                    setHistory([]);
                    saveHistory([]);
                  }}
                  className="text-[11px] text-slate-500 hover:text-rose-400 transition"
                >
                  Limpiar
                </button>
              </div>
              <div className="space-y-1.5 max-h-48 overflow-y-auto pr-1">
                {history.map((item) => {
                  const itemBrand = item.brand ?? 'fortun';
                  return (
                    <button
                      key={item.id}
                      type="button"
                      onClick={() =>
                        setProfile({
                          ...item,
                          brand: itemBrand,
                          updatedAt: Date.now(),
                        })
                      }
                      className="flex w-full items-center justify-between rounded-lg border border-slate-800/80 bg-[#090c12] px-3 py-2 text-left hover:border-slate-700 transition"
                    >
                      <div className="min-w-0">
                        <div className="truncate text-xs font-semibold text-slate-200">
                          {item.fullName}
                        </div>
                        <div className="truncate text-[11px] text-slate-500">
                          {itemBrand === 'primo-cash'
                            ? 'PRIMO CASH'
                            : `FORTUN · ${VARIANT_CONFIGS[item.variant].shortName}`}
                          {item.role ? ` · ${item.role}` : ''}
                        </div>
                      </div>
                      <span className="text-[10px] text-sky-400 shrink-0 ml-2">Cargar</span>
                    </button>
                  );
                })}
              </div>
            </div>
          )}
        </section>

        {/* RIGHT COLUMN: Live Dual Preview */}
        <section className="space-y-6 lg:col-span-7 xl:col-span-8">
          {/* Horizontal Email Signature Preview */}
          <div className="rounded-2xl border border-slate-800/90 bg-[#0c1018] p-4 sm:p-5 space-y-3.5">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <div className="flex items-center gap-2.5">
                <h2 className="text-sm font-semibold text-white">
                  Firma de Correo Horizontal {isPrimo ? '· PRIMO CASH' : '· FORTUN'}
                </h2>
                <span className="rounded-md bg-slate-800/90 px-2 py-0.5 font-mono text-[11px] text-slate-400">
                  1600 × 380 px
                </span>
                <span
                  className={`rounded-md px-2 py-0.5 text-[11px] font-medium ${
                    isPrimo
                      ? 'bg-amber-400/15 text-amber-300'
                      : 'bg-sky-500/15 text-sky-300'
                  }`}
                >
                  {signatureNodesBadge}
                </span>
              </div>
              <div className="flex items-center gap-1.5">
                <button
                  type="button"
                  onClick={() => setZoomModal('sig')}
                  className="inline-flex items-center gap-1 rounded-lg border border-slate-800 bg-[#090c12] px-2.5 py-1.5 text-xs text-slate-300 hover:border-slate-700 hover:text-white transition"
                >
                  <Maximize2 className="h-3.5 w-3.5" /> Ampliar
                </button>
                <button
                  type="button"
                  disabled={exportingTarget !== 'none'}
                  onClick={handleExportSignature}
                  className="inline-flex items-center gap-1 rounded-lg bg-slate-800 px-2.5 py-1.5 text-xs font-medium text-white hover:bg-slate-700 disabled:opacity-50 transition"
                >
                  <Download className="h-3.5 w-3.5 text-sky-400" /> Descargar
                </button>
              </div>
            </div>

            <ScaledPreviewFrame nativeWidth={SIGNATURE_WIDTH} nativeHeight={SIGNATURE_HEIGHT}>
              {renderSignature('preview-sig')}
            </ScaledPreviewFrame>
          </div>

          {/* Vertical Digital Card Preview */}
          <div className="rounded-2xl border border-slate-800/90 bg-[#0c1018] p-4 sm:p-5 space-y-3.5">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <div className="flex items-center gap-2.5">
                <h2 className="text-sm font-semibold text-white">
                  Tarjeta Digital Vertical {isPrimo ? '· PRIMO CASH' : '· FORTUN'}
                </h2>
                <span className="rounded-md bg-slate-800/90 px-2 py-0.5 font-mono text-[11px] text-slate-400">
                  1080 × 1920 px (9:16)
                </span>
                <span
                  className={`rounded-md px-2 py-0.5 text-[11px] font-medium ${
                    isPrimo
                      ? 'bg-amber-400/15 text-amber-300'
                      : 'bg-sky-500/15 text-sky-300'
                  }`}
                >
                  {cardNodesBadge}
                </span>
              </div>
              <div className="flex items-center gap-1.5">
                <button
                  type="button"
                  onClick={() => setZoomModal('card')}
                  className="inline-flex items-center gap-1 rounded-lg border border-slate-800 bg-[#090c12] px-2.5 py-1.5 text-xs text-slate-300 hover:border-slate-700 hover:text-white transition"
                >
                  <Maximize2 className="h-3.5 w-3.5" /> Ampliar
                </button>
                <button
                  type="button"
                  disabled={exportingTarget !== 'none'}
                  onClick={handleExportCard}
                  className="inline-flex items-center gap-1 rounded-lg bg-slate-800 px-2.5 py-1.5 text-xs font-medium text-white hover:bg-slate-700 disabled:opacity-50 transition"
                >
                  <Download className="h-3.5 w-3.5 text-sky-400" /> Descargar
                </button>
              </div>
            </div>

            <div className="flex justify-center py-1">
              <ScaledPreviewFrame
                nativeWidth={CARD_WIDTH}
                nativeHeight={CARD_HEIGHT}
                maxWidth={360}
              >
                {renderCard('preview-card')}
              </ScaledPreviewFrame>
            </div>
          </div>
        </section>
      </main>

      {/* Offscreen 1:1 Native Resolution Export Stage */}
      <div
        aria-hidden="true"
        style={{
          position: 'fixed',
          left: -20000,
          top: 0,
          pointerEvents: 'none',
          opacity: 1,
          zIndex: -1,
        }}
      >
        <div ref={sigExportRef} style={{ width: SIGNATURE_WIDTH, height: SIGNATURE_HEIGHT }}>
          {renderSignature('export-sig')}
        </div>
        <div ref={cardExportRef} style={{ width: CARD_WIDTH, height: CARD_HEIGHT }}>
          {renderCard('export-card')}
        </div>
      </div>

      {/* Full-Size Zoom Preview Modal */}
      {zoomModal === 'sig' && (
        <ZoomPreviewModal
          title={`Firma de Correo Horizontal · ${isPrimo ? 'PRIMO CASH' : 'FORTUN'}`}
          subtitle={`1600 × 380 px · Exportación ${exportScale}x (${1600 * exportScale} × ${380 * exportScale} px)`}
          nativeWidth={SIGNATURE_WIDTH}
          nativeHeight={SIGNATURE_HEIGHT}
          onClose={() => setZoomModal('none')}
          onDownload={handleExportSignature}
          isExporting={exportingTarget !== 'none'}
        >
          {renderSignature('modal-sig')}
        </ZoomPreviewModal>
      )}

      {zoomModal === 'card' && (
        <ZoomPreviewModal
          title={`Tarjeta Digital Vertical · ${isPrimo ? 'PRIMO CASH' : 'FORTUN'}`}
          subtitle={`1080 × 1920 px · Exportación ${exportScale}x (${1080 * exportScale} × ${1920 * exportScale} px)`}
          nativeWidth={CARD_WIDTH}
          nativeHeight={CARD_HEIGHT}
          onClose={() => setZoomModal('none')}
          onDownload={handleExportCard}
          isExporting={exportingTarget !== 'none'}
        >
          {renderCard('modal-card')}
        </ZoomPreviewModal>
      )}
    </div>
  );
}

export default App;
