import React from 'react';
import { BrandAssets, EmployeeProfile, PhoneLine } from '../../types';
import { PRIMO_DEFAULTS } from '../../presets';
import { PrimoCashMedallion } from '../brand/PrimoCashMedallion';
import {
  PrimoEmailIcon,
  PrimoLocationIcon,
  PrimoPhoneIcon,
  PrimoWebIcon,
} from '../brand/PrimoContactIcons';
import { EmployeeAvatar } from './EmployeeAvatar';
import { SIGNATURE_HEIGHT, SIGNATURE_WIDTH } from './HorizontalSignature';

interface PrimoHorizontalSignatureProps {
  profile: EmployeeProfile;
  brandAssets: BrandAssets;
  officialBgUrl?: string | null;
  idPrefix?: string;
}

function formatPhoneText(line: PhoneLine): string {
  const num = line.number.trim();
  const ext = line.extension?.trim();
  if (!ext) return num;
  return `${num} - ${ext}`;
}

export const PrimoHorizontalSignature: React.FC<PrimoHorizontalSignatureProps> = ({
  profile,
  brandAssets,
  officialBgUrl = null,
  idPrefix = 'primo-sig',
}) => {
  const activeBg = brandAssets.primoCustomHorizontalBg ?? officialBgUrl;

  const activePhones = profile.phones.filter((p) => p.number.trim().length > 0);
  const isPhonePlaceholder = activePhones.length === 0;
  const totalPhoneLines = isPhonePlaceholder ? 1 : activePhones.length;

  const hasName = profile.fullName.trim().length > 0;
  const hasRole = profile.role.trim().length > 0;
  const hasEmail = profile.email.trim().length > 0;

  const displayName = hasName ? profile.fullName : 'Nombre Apellido';
  const nameLen = displayName.trim().length;
  const nameFontSize = nameLen > 24 ? 38 : nameLen > 19 ? 45 : 52;

  const displayRole = hasRole ? profile.role : 'Cargo';
  const roleLen = displayRole.trim().length;
  const roleFontSize = roleLen > 32 ? 23 : roleLen > 25 ? 27 : 30;

  const displayEmail = hasEmail ? profile.email : PRIMO_DEFAULTS.emailPlaceholder;
  const emailLen = displayEmail.trim().length;
  const emailFontSize = emailLen > 28 ? 18 : emailLen > 23 ? 20 : 21.5;

  const phoneFontSize = totalPhoneLines >= 4 ? 15.5 : totalPhoneLines === 3 ? 17.5 : totalPhoneLines === 2 ? 19 : 21;
  const phoneLineHeight = totalPhoneLines >= 3 ? 1.18 : 1.26;

  // Exact PRIMO CASH order: 1. Phone, 2. Email, 3. Address, 4. Website (NO vertical separator)
  const rowY =
    totalPhoneLines >= 4
      ? { phone: 76, email: 142, address: 208, web: 274 }
      : { phone: 72, email: 136, address: 204, web: 272 };

  return (
    <div
      style={{
        width: SIGNATURE_WIDTH,
        height: SIGNATURE_HEIGHT,
        position: 'relative',
        overflow: 'hidden',
        backgroundColor: '#f3f5f8',
        userSelect: 'none',
        boxSizing: 'border-box',
      }}
    >
      {/* Background: custom/official PRIMO CASH horizontal image OR coded SVG */}
      {activeBg ? (
        <img
          src={activeBg}
          alt="Fondo Firma PRIMO CASH"
          crossOrigin="anonymous"
          style={{
            position: 'absolute',
            inset: 0,
            width: '100%',
            height: '100%',
            objectFit: 'cover',
            display: 'block',
            zIndex: 0,
          }}
        />
      ) : (
        <svg
          width={SIGNATURE_WIDTH}
          height={SIGNATURE_HEIGHT}
          viewBox={`0 0 ${SIGNATURE_WIDTH} ${SIGNATURE_HEIGHT}`}
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
          style={{ position: 'absolute', inset: 0, display: 'block', zIndex: 0 }}
        >
          <defs>
            <linearGradient id={`${idPrefix}-bg`} x1="0" y1="0" x2="1" y2="1">
              <stop offset="0%" stopColor="#fafbfc" />
              <stop offset="55%" stopColor="#eef1f5" />
              <stop offset="100%" stopColor="#dfe5ec" />
            </linearGradient>

            <linearGradient id={`${idPrefix}-gold-curve`} x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stopColor="#b98a2d" />
              <stop offset="45%" stopColor="#f6e496" />
              <stop offset="100%" stopColor="#c59636" />
            </linearGradient>

            <linearGradient id={`${idPrefix}-gold-bar`} x1="0%" y1="0%" x2="100%" y2="0%">
              <stop offset="0%" stopColor="#c49435" />
              <stop offset="22%" stopColor="#f7e69b" />
              <stop offset="50%" stopColor="#d4a644" />
              <stop offset="78%" stopColor="#f5e393" />
              <stop offset="100%" stopColor="#be8f2e" />
            </linearGradient>
          </defs>

          {/* Soft light silver-white base */}
          <rect width={SIGNATURE_WIDTH} height={SIGNATURE_HEIGHT} fill={`url(#${idPrefix}-bg)`} />

          {/* Smooth curved glossy gray waves */}
          <path
            d="M 880 0 C 1180 0, 1280 120, 1210 210 C 1135 305, 920 330, 740 330 L 1600 330 L 1600 0 Z"
            fill="#d9e0e8"
            opacity="0.45"
          />
          <path
            d="M 1120 330 C 1290 270, 1470 155, 1600 38 L 1600 330 Z"
            fill="#ffffff"
            opacity="0.55"
          />

          {/* Left Dark Emerald Panel with Metallic Gold Curved Edge */}
          <path
            d="M 0 0 L 266 0 C 312 118, 286 248, 200 330 L 0 330 Z"
            fill={`url(#${idPrefix}-gold-curve)`}
          />
          <path
            d="M 0 0 L 228 0 C 276 116, 256 244, 174 330 L 0 330 Z"
            fill="#032e2a"
          />

          {/* Bottom-Right Dark Emerald Corner Accent */}
          <path
            d="M 1514 330 C 1556 296, 1584 260, 1600 226 L 1600 330 Z"
            fill="#032e2a"
          />

          {/* Full-width Bottom Metallic Gold Strip */}
          <rect x="0" y="330" width={SIGNATURE_WIDTH} height="50" fill={`url(#${idPrefix}-gold-bar)`} />
          <text
            x="800"
            y="364"
            textAnchor="middle"
            className="font-fortun-name"
            fill="#03211e"
            fontSize="27"
            fontWeight="900"
            letterSpacing="0.8"
          >
            {PRIMO_DEFAULTS.tagline}
          </text>
        </svg>
      )}

      {/* Left: Circular Employee Photo with Metallic Gold Rim (respecting margin above gold bar) */}
      <div
        style={{
          position: 'absolute',
          left: 64,
          top: 38,
          zIndex: 2,
        }}
      >
        <EmployeeAvatar
          photo={profile.photo}
          size={258}
          borderWidth={10}
          borderStyle="gold-metallic"
          fullName={profile.fullName}
        />
      </div>

      {/* Center-Left: Name, Role, and Short Dark-Green Line */}
      <div
        style={{
          position: 'absolute',
          left: 340,
          top: 44,
          width: 530,
          height: 248,
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'center',
          justifyContent: 'center',
          textAlign: 'center',
          zIndex: 2,
        }}
      >
        <div
          className="font-fortun-name"
          style={{
            fontSize: nameFontSize,
            fontWeight: 900,
            color: hasName ? '#000000' : 'rgba(10, 18, 16, 0.42)',
            lineHeight: 1.12,
            maxWidth: '100%',
            whiteSpace: 'nowrap',
            overflow: 'hidden',
            textOverflow: 'ellipsis',
          }}
        >
          {displayName}
        </div>

        <div
          className="font-fortun-contact"
          style={{
            fontSize: roleFontSize,
            fontWeight: 400,
            color: hasRole ? '#0a0f0e' : 'rgba(10, 18, 16, 0.42)',
            lineHeight: 1.24,
            marginTop: 8,
            maxWidth: '100%',
            whiteSpace: 'nowrap',
            overflow: 'hidden',
            textOverflow: 'ellipsis',
          }}
        >
          {displayRole}
        </div>

        {/* Short dark-green divider */}
        <div
          style={{
            width: 168,
            height: 3.2,
            backgroundColor: '#032e2a',
            marginTop: 22,
            borderRadius: 2,
          }}
        />
      </div>

      {/* Center-Right: 4 Contact Blocks (NO vertical line, solid dark-green icons, black text) */}
      {/* 1. Phone(s) */}
      <div
        style={{
          position: 'absolute',
          left: 922,
          top: rowY.phone,
          transform: 'translateY(-50%)',
          width: 390,
          display: 'flex',
          alignItems: 'center',
          gap: 20,
          zIndex: 2,
        }}
      >
        <PrimoPhoneIcon size={29} />
        <div
          className="font-fortun-contact"
          style={{
            display: 'flex',
            flexDirection: 'column',
            justifyContent: 'center',
            color: isPhonePlaceholder ? 'rgba(10, 18, 16, 0.42)' : '#0a0f0e',
            fontWeight: 700,
            fontSize: phoneFontSize,
            lineHeight: phoneLineHeight,
          }}
        >
          {isPhonePlaceholder ? (
            <div style={{ whiteSpace: 'nowrap' }}>{PRIMO_DEFAULTS.phonePlaceholder}</div>
          ) : (
            activePhones.map((line) => (
              <div key={line.id} style={{ whiteSpace: 'nowrap' }}>
                {formatPhoneText(line)}
              </div>
            ))
          )}
        </div>
      </div>

      {/* 2. Email */}
      <div
        style={{
          position: 'absolute',
          left: 922,
          top: rowY.email,
          transform: 'translateY(-50%)',
          width: 390,
          display: 'flex',
          alignItems: 'center',
          gap: 20,
          zIndex: 2,
        }}
      >
        <PrimoEmailIcon size={29} />
        <div
          className="font-fortun-contact"
          style={{
            color: hasEmail ? '#0a0f0e' : 'rgba(10, 18, 16, 0.42)',
            fontWeight: 700,
            fontSize: emailFontSize,
            lineHeight: 1.2,
            whiteSpace: 'nowrap',
            overflow: 'hidden',
            textOverflow: 'ellipsis',
          }}
        >
          {displayEmail}
        </div>
      </div>

      {/* 3. Address */}
      <div
        style={{
          position: 'absolute',
          left: 922,
          top: rowY.address,
          transform: 'translateY(-50%)',
          width: 390,
          display: 'flex',
          alignItems: 'center',
          gap: 20,
          zIndex: 2,
        }}
      >
        <PrimoLocationIcon size={29} />
        <div
          className="font-fortun-contact"
          style={{
            color: '#0a0f0e',
            fontWeight: 700,
            fontSize: 19.5,
            lineHeight: 1.24,
          }}
        >
          <div style={{ whiteSpace: 'nowrap' }}>
            {profile.addressLine1 || '1450 NW 8th Avenue'}
          </div>
          <div style={{ whiteSpace: 'nowrap' }}>
            {profile.addressLine2 || 'Suite 210, Doral, FL 33172'}
          </div>
        </div>
      </div>

      {/* 4. Website */}
      <div
        style={{
          position: 'absolute',
          left: 922,
          top: rowY.web,
          transform: 'translateY(-50%)',
          width: 390,
          display: 'flex',
          alignItems: 'center',
          gap: 20,
          zIndex: 2,
        }}
      >
        <PrimoWebIcon size={29} />
        <div
          className="font-fortun-contact"
          style={{
            color: '#0a0f0e',
            fontWeight: 700,
            fontSize: 21.5,
            lineHeight: 1.2,
            whiteSpace: 'nowrap',
          }}
        >
          {profile.website || PRIMO_DEFAULTS.website}
        </div>
      </div>

      {/* Right: Large PRIMO CASH Medallion (auto-hidden when custom/official horizontal background is loaded) */}
      {!activeBg && (
        <div
          style={{
            position: 'absolute',
            left: 1326,
            top: 62,
            zIndex: 2,
          }}
        >
          <PrimoCashMedallion size={208} idPrefix={`${idPrefix}-med`} />
        </div>
      )}
    </div>
  );
};
