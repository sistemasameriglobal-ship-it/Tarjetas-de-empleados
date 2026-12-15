import { EmployeeProfile, OfficePreset, VariantId } from './types';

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
  defaultPhones: EmployeeProfile['phones'];
  sampleName: string;
  sampleEmail: string;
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
    sampleName: 'Karen Castaño',
    sampleEmail: 'Karenc@fortunadvance.com',
    defaultPhones: [
      { id: 'p1', number: '(786) 885-2220', extension: 'Ext 156', isWhatsApp: false },
      { id: 'p2', number: '786-226-1810', isWhatsApp: true },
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
    sampleName: 'Carol Moreno',
    sampleEmail: 'carolm@fortunadvance.com',
    defaultPhones: [
      { id: 'p1', number: '(737) 787 - 7714' },
      { id: 'p2', number: '(305) 400 - 9837' },
      { id: 'p3', number: '(239) 567 - 7710' },
      { id: 'p4', number: '(786) 474 - 3051', extension: 'Ext 156' },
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
    sampleName: 'Laura Ramirez',
    sampleEmail: 'laurar@fortunadvance.com',
    defaultPhones: [
      { id: 'p1', number: '+1 (786)-339-7184' },
      { id: 'p2', number: '+1 (786)-368-6469' },
    ],
  },
};

export function createInitialProfile(variant: VariantId = 'closing'): EmployeeProfile {
  const cfg = VARIANT_CONFIGS[variant];
  return {
    id: crypto.randomUUID ? crypto.randomUUID() : `emp-${Date.now()}`,
    variant,
    fullName: cfg.sampleName,
    role: cfg.defaultRole,
    phones: cfg.defaultPhones.map((p) => ({ ...p })),
    email: cfg.sampleEmail,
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
