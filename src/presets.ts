import { BrandId, EmployeeProfile, OfficePreset, PhoneLine, VariantId } from './types';

export const ROLE_PRESETS = ['Business Advisor', 'Closing'] as const;

export const PRIMO_ROLE_PRESETS = [
  'Business Advisor',
  'Accounting Specialist Collection',
  'Account Executive',
] as const;

export const WEBSITE_PRESETS = [
  'fortunfunding.com',
  'fortunadvance.com',
] as const;

export const PRIMO_WEBSITE_PRESETS = ['www.primo.cash'] as const;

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

export const PRIMO_OFFICE_PRESETS: OfficePreset[] = [
  {
    id: 'primo-doral',
    label: '1450 NW 8TH AVENUE · SUITE 210, DORAL, FL 33172',
    addressLine1: '1450 NW 8TH AVENUE',
    addressLine2: 'SUITE 210, DORAL, FL 33172',
  },
];

export const PRIMO_DEFAULTS = {
  website: 'www.primo.cash',
  addressLine1: '1450 NW 8TH AVENUE',
  addressLine2: 'SUITE 210, DORAL, FL 33172',
  phonePlaceholder: '+1 (786) 000 - 0000',
  emailPlaceholder: 'nombre@primo.cash',
  tagline: '“WHEN BANKS SAY NO, WE SAY YES”',
} as const;

export interface VariantConfig {
  id: VariantId;
  shortName: string;
  title: string;
  description: string;
  defaultRole: string;
  defaultShowEmailOnCard: boolean;
  includeWebAndAddress: boolean;
  defaultWebsite: string;
  defaultAddressLine1: string;
  defaultAddressLine2: string;
  phonePlaceholders: string[];
  createEmptyPhones: () => PhoneLine[];
}

export const FORTUN_VARIANT_ORDER: VariantId[] = [
  'closing',
  'advisor-multi',
  'advisor-compact',
  'phone-email',
  'phone-whatsapp-email',
];

export const VARIANT_CONFIGS: Record<VariantId, VariantConfig> = {
  closing: {
    id: 'closing',
    shortName: 'Variante 1',
    title: 'Completa con Extensión y WhatsApp',
    description: 'Teléfono principal con extensión + línea directa de WhatsApp. 4 nodos en ambos formatos.',
    defaultRole: 'Closing',
    defaultShowEmailOnCard: true,
    includeWebAndAddress: true,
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
    title: 'Completa Multi-línea (hasta 4 tel.)',
    description: 'Hasta 4 teléfonos apilados con auto-ajuste tipográfico. 4 nodos en ambos formatos.',
    defaultRole: 'Business Advisor',
    defaultShowEmailOnCard: true,
    includeWebAndAddress: true,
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
    title: 'Compacta (+1) sin Correo en Tarjeta',
    description: '2 teléfonos con prefijo +1. Firma con 4 nodos; tarjeta con 3 nodos (sin correo por defecto).',
    defaultRole: 'Business Advisor',
    defaultShowEmailOnCard: false,
    includeWebAndAddress: true,
    defaultWebsite: 'fortunadvance.com',
    defaultAddressLine1: '1394 CORAL WAY',
    defaultAddressLine2: 'MIAMI, FL 33145',
    phonePlaceholders: ['+1 (786)-000-0000', '+1 (786)-000-0000'],
    createEmptyPhones: () => [
      { id: 'p1', number: '', isWhatsApp: false },
      { id: 'p2', number: '', isWhatsApp: false },
    ],
  },
  'phone-email': {
    id: 'phone-email',
    shortName: 'Variante 4',
    title: 'Mínima (Teléfono + Correo)',
    description: 'Únicamente teléfono principal y correo. 2 nodos centrados en firma y tarjeta (sin web ni dirección).',
    defaultRole: 'Business Advisor',
    defaultShowEmailOnCard: true,
    includeWebAndAddress: false,
    defaultWebsite: 'fortunfunding.com',
    defaultAddressLine1: '3670 NW 6th ST',
    defaultAddressLine2: 'MIAMI FL 33125',
    phonePlaceholders: ['(786) 000 - 0000'],
    createEmptyPhones: () => [
      { id: 'p1', number: '', extension: '', isWhatsApp: false },
    ],
  },
  'phone-whatsapp-email': {
    id: 'phone-whatsapp-email',
    shortName: 'Variante 5',
    title: 'Mínima (Teléfono + WhatsApp + Correo)',
    description: 'Teléfono principal, WhatsApp y correo en filas separadas. 3 nodos centrados en firma y tarjeta (sin web ni dirección).',
    defaultRole: 'Business Advisor',
    defaultShowEmailOnCard: true,
    includeWebAndAddress: false,
    defaultWebsite: 'fortunfunding.com',
    defaultAddressLine1: '3670 NW 6th ST',
    defaultAddressLine2: 'MIAMI FL 33125',
    phonePlaceholders: ['(786) 000 - 0000', '786-000-0000'],
    createEmptyPhones: () => [
      { id: 'p1', number: '', extension: '', isWhatsApp: false },
      { id: 'p2', number: '', isWhatsApp: true },
    ],
  },
};

export function createEmptyPrimoPhones(): PhoneLine[] {
  return [{ id: 'p1', number: '', extension: '', isWhatsApp: false }];
}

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

export function adaptPhonesForBrand(
  existing: PhoneLine[],
  brand: BrandId,
  variant: VariantId
): PhoneLine[] {
  if (brand === 'fortun') {
    return adaptPhonesToVariant(existing, variant);
  }
  const filled = existing.filter(
    (p) => p.number.trim().length > 0 || (p.extension?.trim().length ?? 0) > 0
  );
  if (filled.length === 0) {
    return createEmptyPrimoPhones();
  }
  return filled.slice(0, 4).map((p, idx) => ({
    ...p,
    id: p.id || `p${idx + 1}`,
    isWhatsApp: false,
  }));
}

export function createInitialProfile(
  variant: VariantId = 'closing',
  brand: BrandId = 'fortun'
): EmployeeProfile {
  const cfg = VARIANT_CONFIGS[variant];
  const isPrimo = brand === 'primo-cash';
  return {
    id: crypto.randomUUID ? crypto.randomUUID() : `emp-${Date.now()}`,
    brand,
    variant,
    fullName: '',
    role: isPrimo ? '' : cfg.defaultRole,
    phones: isPrimo ? createEmptyPrimoPhones() : cfg.createEmptyPhones(),
    email: '',
    website: isPrimo ? PRIMO_DEFAULTS.website : cfg.defaultWebsite,
    addressLine1: isPrimo ? PRIMO_DEFAULTS.addressLine1 : cfg.defaultAddressLine1,
    addressLine2: isPrimo ? PRIMO_DEFAULTS.addressLine2 : cfg.defaultAddressLine2,
    showEmailOnCard: isPrimo ? true : cfg.defaultShowEmailOnCard,
    photo: {
      src: null,
      zoom: 1,
      offsetX: 0,
      offsetY: 0,
    },
    updatedAt: Date.now(),
  };
}
