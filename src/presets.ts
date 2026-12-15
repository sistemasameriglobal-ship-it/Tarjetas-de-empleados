import { EmployeeProfile, OfficePreset, PhoneLine, VariantId } from './types';

export const ROLE_PRESETS = ['Business Advisor', 'Closing'] as const;

export const WEBSITE_PRESETS = [
  'fortunfunding.com',
  'fortunadvance.com',
] as const;

export const OFFICE_PRESETS: OfficePreset[] = [
  {
    id: 'miami-6th-fl',
    label: '3670 NW 6th ST · MIAMI FL 33125',
    addressLine1: '3670 NW 6th ST',
    addressLine2: 'MIAMI FL 33125',
  },
  {
    id: 'miami-6th',
    label: '3670 NW 6th ST · MIAMI 33125',
    addressLine1: '3670 NW 6th ST',
    addressLine2: 'MIAMI 33125',
  },
  {
    id: 'coral-way',
    label: '1394 CORAL WAY · MIAMI, FL 33145',
    addressLine1: '1394 CORAL WAY',
    addressLine2: 'MIAMI, FL 33145',
  },
];

export interface VariantConfig {
  id: VariantId;
  shortName: string;
  title: string;
  description: string;
  defaultRole: string;
  defaultShowEmailOnCard: boolean;
  defaultWebsite: string;
  defaultAddressLine1: string;
  defaultAddressLine2: string;
  phonePlaceholders: string[];
  createEmptyPhones: () => PhoneLine[];
}

export const VARIANT_CONFIGS: Record<VariantId, VariantConfig> = {
  closing: {
    id: 'closing',
    shortName: 'Variante 1',
    title: 'Closing (Tel + Ext + WhatsApp)',
    description: 'Teléfono principal con extensión + línea directa de WhatsApp. 4 nodos en ambos formatos.',
    defaultRole: 'Closing',
    defaultShowEmailOnCard: true,
    defaultWebsite: 'fortunfunding.com',
    defaultAddressLine1: '3670 NW 6th ST',
    defaultAddressLine2: 'MIAMI FL 33125',
    phonePlaceholders: ['(786) 000-0000', '786-000-0000'],
    createEmptyPhones: () => [
      { id: 'p1', number: '', extension: '', isWhatsApp: false },
      { id: 'p2', number: '', isWhatsApp: true },
    ],
  },
  'advisor-multi': {
    id: 'advisor-multi',
    shortName: 'Variante 2',
    title: 'Business Advisor Multi-línea',
    description: 'Hasta 4 teléfonos apilados con auto-ajuste tipográfico. 4 nodos en ambos formatos.',
    defaultRole: 'Business Advisor',
    defaultShowEmailOnCard: true,
    defaultWebsite: 'fortunfunding.com',
    defaultAddressLine1: '3670 NW 6th ST',
    defaultAddressLine2: 'MIAMI 33125',
    phonePlaceholders: [
      '(786) 000 - 0000',
      '(305) 000 - 0000',
      '(239) 000 - 0000',
      '(786) 000 - 0000',
    ],
    createEmptyPhones: () => [
      { id: 'p1', number: '', extension: '', isWhatsApp: false },
      { id: 'p2', number: '', extension: '', isWhatsApp: false },
      { id: 'p3', number: '', extension: '', isWhatsApp: false },
      { id: 'p4', number: '', extension: '', isWhatsApp: false },
    ],
  },
  'advisor-compact': {
    id: 'advisor-compact',
    shortName: 'Variante 3',
    title: 'Business Advisor Compacta (+1)',
    description: '2 teléfonos con prefijo +1. Firma con 4 nodos; tarjeta con 3 nodos (sin correo por defecto).',
    defaultRole: 'Business Advisor',
    defaultShowEmailOnCard: false,
    defaultWebsite: 'fortunadvance.com',
    defaultAddressLine1: '1394 CORAL WAY',
    defaultAddressLine2: 'MIAMI, FL 33145',
    phonePlaceholders: ['+1 (786)-000-0000', '+1 (786)-000-0000'],
    createEmptyPhones: () => [
      { id: 'p1', number: '', isWhatsApp: false },
      { id: 'p2', number: '', isWhatsApp: false },
    ],
  },
};

export function adaptPhonesToVariant(existing: PhoneLine[], variant: VariantId): PhoneLine[] {
  const template = VARIANT_CONFIGS[variant].createEmptyPhones();
  const filled = existing.filter(
    (p) => p.number.trim().length > 0 || (p.extension?.trim().length ?? 0) > 0
  );

  return template.map((slot, idx) => {
    const source = filled[idx];
    if (!source) return slot;
    return {
      ...slot,
      number: source.number,
      extension: slot.isWhatsApp ? '' : (source.extension ?? ''),
    };
  });
}

export function createInitialProfile(variant: VariantId = 'closing'): EmployeeProfile {
  const cfg = VARIANT_CONFIGS[variant];
  return {
    id: crypto.randomUUID ? crypto.randomUUID() : `emp-${Date.now()}`,
    variant,
    fullName: '',
    role: cfg.defaultRole,
    phones: cfg.createEmptyPhones(),
    email: '',
    website: cfg.defaultWebsite,
    addressLine1: cfg.defaultAddressLine1,
    addressLine2: cfg.defaultAddressLine2,
    showEmailOnCard: cfg.defaultShowEmailOnCard,
    photo: {
      src: null,
      zoom: 1,
      offsetX: 0,
      offsetY: 0,
    },
    updatedAt: Date.now(),
  };
}
