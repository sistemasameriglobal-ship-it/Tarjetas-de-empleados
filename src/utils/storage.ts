import { BrandAssets, BrandId, EmployeeProfile, OfficePreset } from '../types';

const KEYS = {
  HISTORY: 'fortun_id_studio_history_v1',
  ASSETS: 'fortun_id_studio_brand_assets_v1',
  OFFICE_PRESETS: 'fortun_id_studio_office_presets_v1',
  LAST_PROFILE: 'fortun_id_studio_last_profile_v2',
  LEGACY_LAST_PROFILE: 'fortun_id_studio_last_profile_v1',
} as const;

export function loadHistory(): EmployeeProfile[] {
  try {
    const raw = localStorage.getItem(KEYS.HISTORY);
    if (!raw) return [];
    const parsed = JSON.parse(raw);
    return Array.isArray(parsed) ? parsed : [];
  } catch {
    return [];
  }
}

export function saveHistory(items: EmployeeProfile[]): void {
  try {
    localStorage.setItem(KEYS.HISTORY, JSON.stringify(items.slice(0, 12)));
  } catch {
    // Handle quota exceeded by storing without embedded photos for older items
    try {
      const slim = items.slice(0, 8).map((item, idx) =>
        idx > 1 ? { ...item, photo: { ...item.photo, src: null } } : item
      );
      localStorage.setItem(KEYS.HISTORY, JSON.stringify(slim));
    } catch {
      // ignore if storage is completely full
    }
  }
}

export const OFFICIAL_BRAND_ASSETS = {
  horizontalBg: `${import.meta.env.BASE_URL}assets/fondo-firma-horizontal.jpeg`,
  verticalBg: `${import.meta.env.BASE_URL}assets/fondo-tarjeta-vertical.jpeg`,
} as const;

export const OFFICIAL_PRIMO_ASSETS = {
  horizontalBg: `${import.meta.env.BASE_URL}assets/primo-fondo-firma-horizontal.jpeg`,
  verticalBg: `${import.meta.env.BASE_URL}assets/primo-fondo-tarjeta-vertical.jpeg`,
} as const;

export function getDefaultBrandAssets(): BrandAssets {
  return {
    customHorizontalBg: null,
    customVerticalBg: null,
    horizontalBgIncludesWordmark: false,
    primoCustomHorizontalBg: null,
    primoCustomVerticalBg: null,
    primoVerticalBgIsTopMask: false,
  };
}

export function loadBrandAssets(): BrandAssets {
  try {
    const raw = localStorage.getItem(KEYS.ASSETS);
    if (!raw) {
      return getDefaultBrandAssets();
    }
    const parsed = JSON.parse(raw);
    const cleaned: BrandAssets = {
      customHorizontalBg: parsed.customHorizontalBg ?? null,
      customVerticalBg: parsed.customVerticalBg ?? null,
      horizontalBgIncludesWordmark: Boolean(parsed.horizontalBgIncludesWordmark),
      primoCustomHorizontalBg: parsed.primoCustomHorizontalBg ?? null,
      primoCustomVerticalBg: parsed.primoCustomVerticalBg ?? null,
      primoVerticalBgIsTopMask: Boolean(parsed.primoVerticalBgIsTopMask),
    };
    // Clean up legacy customLionLogo key if present in localStorage
    if ('customLionLogo' in parsed) {
      try {
        localStorage.setItem(KEYS.ASSETS, JSON.stringify(cleaned));
      } catch {
        // ignore
      }
    }
    return cleaned;
  } catch {
    return getDefaultBrandAssets();
  }
}

export function saveBrandAssets(assets: BrandAssets): boolean {
  try {
    const isEmpty =
      !assets.customHorizontalBg &&
      !assets.customVerticalBg &&
      !assets.horizontalBgIncludesWordmark &&
      !assets.primoCustomHorizontalBg &&
      !assets.primoCustomVerticalBg &&
      !assets.primoVerticalBgIsTopMask;

    if (isEmpty) {
      localStorage.removeItem(KEYS.ASSETS);
      return true;
    }
    localStorage.setItem(KEYS.ASSETS, JSON.stringify(assets));
    return true;
  } catch {
    return false;
  }
}

export function clearBrandAssetsForBrand(current: BrandAssets, brand: BrandId): BrandAssets {
  const next: BrandAssets =
    brand === 'fortun'
      ? {
          ...current,
          customHorizontalBg: null,
          customVerticalBg: null,
          horizontalBgIncludesWordmark: false,
        }
      : {
          ...current,
          primoCustomHorizontalBg: null,
          primoCustomVerticalBg: null,
          primoVerticalBgIsTopMask: false,
        };
  saveBrandAssets(next);
  return next;
}

export function loadCustomOfficePresets(): OfficePreset[] {
  try {
    const raw = localStorage.getItem(KEYS.OFFICE_PRESETS);
    if (!raw) return [];
    const parsed = JSON.parse(raw);
    return Array.isArray(parsed) ? parsed : [];
  } catch {
    return [];
  }
}

export function saveCustomOfficePresets(presets: OfficePreset[]): void {
  try {
    localStorage.setItem(KEYS.OFFICE_PRESETS, JSON.stringify(presets.slice(0, 10)));
  } catch {
    // ignore
  }
}

export function loadLastProfile(): EmployeeProfile | null {
  try {
    // Discard legacy v1 cached profile so no previously bundled sample data persists
    if (localStorage.getItem(KEYS.LEGACY_LAST_PROFILE) !== null) {
      localStorage.removeItem(KEYS.LEGACY_LAST_PROFILE);
    }
    const raw = localStorage.getItem(KEYS.LAST_PROFILE);
    if (!raw) return null;
    const parsed = JSON.parse(raw);
    return {
      brand: 'fortun',
      ...parsed,
    };
  } catch {
    return null;
  }
}

export function saveLastProfile(profile: EmployeeProfile): void {
  try {
    localStorage.setItem(KEYS.LAST_PROFILE, JSON.stringify(profile));
  } catch {
    try {
      localStorage.setItem(
        KEYS.LAST_PROFILE,
        JSON.stringify({ ...profile, photo: { ...profile.photo, src: null } })
      );
    } catch {
      // ignore
    }
  }
}
