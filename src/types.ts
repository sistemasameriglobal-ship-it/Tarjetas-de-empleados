export type VariantId = 'closing' | 'advisor-multi' | 'advisor-compact';

export interface PhoneLine {
  id: string;
  number: string;
  extension?: string;
  isWhatsApp?: boolean;
}

export interface PhotoSettings {
  src: string | null;
  zoom: number; // 1 to 3
  offsetX: number; // -50 to 50 (%)
  offsetY: number; // -50 to 50 (%)
}

export interface EmployeeProfile {
  id: string;
  variant: VariantId;
  fullName: string;
  role: string;
  phones: PhoneLine[];
  email: string;
  website: string;
  addressLine1: string;
  addressLine2: string;
  showEmailOnCard: boolean;
  photo: PhotoSettings;
  updatedAt: number;
}

export interface BrandAssets {
  customHorizontalBg: string | null;
  customVerticalBg: string | null;
  horizontalBgIncludesWordmark: boolean;
}

export interface OfficePreset {
  id: string;
  label: string;
  addressLine1: string;
  addressLine2: string;
}

export type ExportFormat = 'png' | 'jpeg';
export type ExportScale = 1 | 2 | 3;
