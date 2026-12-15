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
import { CARD_HEIGHT, CARD_WIDTH } from './VerticalCard';

interface PrimoVerticalCardProps {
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

export const PrimoVerticalCard: React.FC<PrimoVerticalCardProps> = ({
  profile,
  brandAssets,
  officialBgUrl = null,
  idPrefix = 'primo-card',
}) => {
  const activeBg = brandAssets.primoCustomVerticalBg ?? officialBgUrl;
  const isTopMask = Boolean(activeBg && brandAssets.primoVerticalBgIsTopMask);

  const activePhones = profile.phones.filter((p) => p.number.trim().length > 0);
  const isPhonePlaceholder = activePhones.length === 0;
  const totalPhoneLines = isPhonePlaceholder ? 1 : activePhones.length;

  const hasName = profile.fullName.trim().length > 0;
  const hasRole = profile.role.trim().length > 0;
  const hasEmail = profile.email.trim().length > 0;

  const displayName = hasName ? profile.fullName : 'Nombre Apellido';
  const nameLen = displayName.trim().length;
  const nameFontSize = nameLen > 24 ? 64 : nameLen > 19 ? 74 : 84;

  const displayRole = hasRole ? profile.role : 'Cargo';
  const roleLen = displayRole.trim().length;
  const roleFontSize = roleLen > 32 ? 38 : roleLen > 25 ? 43 : 48;

  const displayEmail = hasEmail ? profile.email : PRIMO_DEFAULTS.emailPlaceholder;
  const emailLen = displayEmail.trim().length;
  const emailFontSize = emailLen > 28 ? 32 : emailLen > 23 ? 36 : 39;

  const phoneFontSize = totalPhoneLines >= 4 ? 27 : totalPhoneLines === 3 ? 31 : totalPhoneLines === 2 ? 35 : 39;
  const phoneLineHeight = totalPhoneLines >= 3 ? 1.24 : 1.3;

  // Order for PRIMO CASH: 1. Phone, 2. Email, 3. Address, 4. Website
  const rowY = {
    phone: 1308,
    email: 1428,
    address: 1560,
    web: 1694,
  } as const;

  return (
    <div
      style={{
        width: CARD_WIDTH,
        height: CARD_HEIGHT,
        position: 'relative',
        overflow: 'hidden',
        backgroundColor: '#f3f5f8',
        userSelect: 'none',
        boxSizing: 'border-box',
      }}
    >
      {/* Coded SVG background when no custom/official image is loaded */}
      {!activeBg && (
        <svg
          width={CARD_WIDTH}
          height={CARD_HEIGHT}
          viewBox={`0 0 ${CARD_WIDTH} ${CARD_HEIGHT}`}
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
          style={{ position: 'absolute', inset: 0, display: 'block', zIndex: 0 }}
        >
          <defs>
            <linearGradient id={`${idPrefix}-bg`} x1="0" y1="0" x2="1" y2="1">
              <stop offset="0%" stopColor="#fafbfc" />
              <stop offset="50%" stopColor="#eceff3" />
              <stop offset="100%" stopColor="#dfe4ea" />
            </linearGradient>

            <linearGradient id={`${idPrefix}-wave1`} x1="0" y1="0" x2="1" y2="1">
              <stop offset="0%" stopColor="#ffffff" stopOpacity="0.9" />
              <stop offset="100%" stopColor="#d4dbe3" stopOpacity="0.45" />
            </linearGradient>

            <linearGradient id={`${idPrefix}-wave2`} x1="0" y1="0" x2="0.8" y2="1">
              <stop offset="0%" stopColor="#cfd7e0" stopOpacity="0.48" />
              <stop offset="100%" stopColor="#ffffff" stopOpacity="0.25" />
            </linearGradient>

            <linearGradient id={`${idPrefix}-gold-corner`} x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stopColor="#b8892c" />
              <stop offset="35%" stopColor="#f5e394" />
              <stop offset="68%" stopColor="#c99938" />
              <stop offset="100%" stopColor="#f1dc82" />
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
          <rect width={CARD_WIDTH} height={CARD_HEIGHT} fill={`url(#${idPrefix}-bg)`} />

          {/* Smooth glossy diagonal waves */}
          <path
            d="M 0 0 L 315 0 C 265 440, 215 980, 355 1540 C 395 1690, 445 1780, 500 1830 L 0 1830 Z"
            fill={`url(#${idPrefix}-wave2)`}
          />
          <path
            d="M 0 360 C 120 790, 170 1320, 310 1830 L 0 1830 Z"
            fill="#d3dae2"
            opacity="0.42"
          />
          <path
            d="M 1080 180 C 860 320, 740 620, 820 980 C 890 1280, 995 1520, 1080 1650 Z"
            fill={`url(#${idPrefix}-wave1)`}
          />
          <path
            d="M 460 1830 C 710 1730, 930 1560, 1080 1360 L 1080 1830 Z"
            fill="#d7dee6"
            opacity="0.35"
          />

          {/* Top-Left Emerald Corner Accent with Metallic Gold Rim */}
          <path
            d="M 0 0 L 206 0 C 208 165, 138 308, 0 392 Z"
            fill={`url(#${idPrefix}-gold-corner)`}
          />
          <path
            d="M 0 0 L 172 0 C 174 148, 114 278, 0 356 Z"
            fill="#032e2a"
          />

          {/* Bottom Metallic Gold Strip */}
          <rect x="0" y="1818" width={CARD_WIDTH} height="102" fill={`url(#${idPrefix}-gold-bar)`} />
          <text
            x="540"
            y="1882"
            textAnchor="middle"
            className="font-fortun-name"
            fill="#03211e"
            fontSize="38"
            fontWeight="900"
            letterSpacing="0.8"
          >
            {PRIMO_DEFAULTS.tagline}
          </text>
        </svg>
      )}

      {/* Custom/Official Background Image (behind photo when normal, or above photo when PNG top mask) */}
      {activeBg && (
        <img
          src={activeBg}
          alt="Fondo Tarjeta PRIMO CASH"
          crossOrigin="anonymous"
          style={{
            position: 'absolute',
            inset: 0,
            width: '100%',
            height: '100%',
            objectFit: 'cover',
            display: 'block',
            zIndex: isTopMask ? 5 : 0,
            pointerEvents: 'none',
          }}
        />
      )}

      {/* Circular Employee Photo — Positioned higher & larger than FORTUN, metallic gold rim */}
      <div
        style={{
          position: 'absolute',
          left: (CARD_WIDTH - 696) / 2,
          top: 104,
          zIndex: isTopMask ? 1 : 2,
        }}
      >
        <EmployeeAvatar
          photo={profile.photo}
          size={696}
          borderWidth={14}
          borderStyle="gold-metallic"
          fullName={profile.fullName}
        />
      </div>

      {/* PRIMO CASH Medallion overlapping bottom-center of photo (hidden only when PNG top mask includes it) */}
      {!isTopMask && (
        <div
          style={{
            position: 'absolute',
            left: (CARD_WIDTH - 292) / 2,
            top: 654,
            zIndex: 6,
          }}
        >
          <PrimoCashMedallion size={292} idPrefix={`${idPrefix}-med`} />
        </div>
      )}

      {/* Name, Role, and Short Dark-Green Horizontal Divider */}
      <div
        style={{
          position: 'absolute',
          left: 70,
          top: 978,
          width: 940,
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'center',
          textAlign: 'center',
          zIndex: 10,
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
            marginTop: 10,
            maxWidth: '100%',
            whiteSpace: 'nowrap',
            overflow: 'hidden',
            textOverflow: 'ellipsis',
          }}
        >
          {displayRole}
        </div>

        {/* Short dark-green centered divider */}
        <div
          style={{
            width: 258,
            height: 4.5,
            backgroundColor: '#032e2a',
            marginTop: 34,
            borderRadius: 2,
          }}
        />
      </div>

      {/* Left Straight Vertical Dark-Green Line (NO dots / NO nodes) */}
      <div
        style={{
          position: 'absolute',
          left: 186,
          top: 1262,
          width: 4,
          height: 472,
          backgroundColor: '#032e2a',
          zIndex: 10,
        }}
      />

      {/* Contact Row 1: Phone(s) */}
      <div
        style={{
          position: 'absolute',
          left: 242,
          top: rowY.phone,
          transform: 'translateY(-50%)',
          width: 750,
          display: 'flex',
          alignItems: 'center',
          gap: 34,
          zIndex: 10,
        }}
      >
        <PrimoPhoneIcon size={54} />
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

      {/* Contact Row 2: Email */}
      <div
        style={{
          position: 'absolute',
          left: 242,
          top: rowY.email,
          transform: 'translateY(-50%)',
          width: 750,
          display: 'flex',
          alignItems: 'center',
          gap: 34,
          zIndex: 10,
        }}
      >
        <PrimoEmailIcon size={54} />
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

      {/* Contact Row 3: Address (2 lines) */}
      <div
        style={{
          position: 'absolute',
          left: 242,
          top: rowY.address,
          transform: 'translateY(-50%)',
          width: 750,
          display: 'flex',
          alignItems: 'center',
          gap: 34,
          zIndex: 10,
        }}
      >
        <PrimoLocationIcon size={54} />
        <div
          className="font-fortun-contact"
          style={{
            color: '#0a0f0e',
            fontWeight: 700,
            fontSize: 36,
            lineHeight: 1.24,
            textTransform: 'uppercase',
          }}
        >
          <div style={{ whiteSpace: 'nowrap' }}>
            {profile.addressLine1 || PRIMO_DEFAULTS.addressLine1}
          </div>
          <div style={{ whiteSpace: 'nowrap' }}>
            {profile.addressLine2 || PRIMO_DEFAULTS.addressLine2}
          </div>
        </div>
      </div>

      {/* Contact Row 4: Website */}
      <div
        style={{
          position: 'absolute',
          left: 242,
          top: rowY.web,
          transform: 'translateY(-50%)',
          width: 750,
          display: 'flex',
          alignItems: 'center',
          gap: 34,
          zIndex: 10,
        }}
      >
        <PrimoWebIcon size={54} />
        <div
          className="font-fortun-contact"
          style={{
            color: '#0a0f0e',
            fontWeight: 700,
            fontSize: 40,
            lineHeight: 1.2,
            whiteSpace: 'nowrap',
          }}
        >
          {profile.website || PRIMO_DEFAULTS.website}
        </div>
      </div>
    </div>
  );
};
