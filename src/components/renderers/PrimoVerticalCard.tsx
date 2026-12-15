import React from 'react';
import { BrandAssets, EmployeeProfile, PhoneLine } from '../../types';
import { PRIMO_DEFAULTS } from '../../presets';
import { OFFICIAL_PRIMO_ASSETS } from '../../utils/storage';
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
  idPrefix?: string;
}

function formatPhoneText(line: PhoneLine): string {
  const num = line.number.trim();
  const ext = line.extension?.trim();
  if (!ext) return num;
  return `${num} - ${ext}`;
}

// Measured exact medallion bounding box on primo-fondo-tarjeta-vertical.jpeg (900x1600 -> 1080x1920)
const MEDALLION_LEFT = 393;
const MEDALLION_TOP = 650;
const MEDALLION_SIZE = 292;

export const PrimoVerticalCard: React.FC<PrimoVerticalCardProps> = ({
  profile,
  brandAssets,
}) => {
  const activeBg = brandAssets.primoCustomVerticalBg ?? OFFICIAL_PRIMO_ASSETS.verticalBg;
  const isCustomTopMask = Boolean(
    brandAssets.primoCustomVerticalBg && brandAssets.primoVerticalBgIsTopMask
  );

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

  const phoneFontSize =
    totalPhoneLines >= 4 ? 27 : totalPhoneLines === 3 ? 31 : totalPhoneLines === 2 ? 35 : 39;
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
      {/* Layer 1 (z-0): Official PRIMO CASH vertical background (or custom override) */}
      <img
        src={activeBg}
        alt="Fondo Tarjeta PRIMO CASH"
        crossOrigin="anonymous"
        style={{
          position: 'absolute',
          inset: 0,
          width: CARD_WIDTH,
          height: CARD_HEIGHT,
          objectFit: 'cover',
          display: 'block',
          zIndex: isCustomTopMask ? 20 : 0,
          pointerEvents: 'none',
        }}
      />

      {/* Layer 2 (z-10): Circular Employee Photo with Metallic Gold Rim */}
      <div
        style={{
          position: 'absolute',
          left: (CARD_WIDTH - 696) / 2,
          top: 102,
          zIndex: 10,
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

      {/* Layer 3 (z-20): Circular-cropped duplicate of the background aligned pixel-exact over the PRIMO CASH medallion */}
      {!isCustomTopMask && (
        <div
          aria-hidden="true"
          style={{
            position: 'absolute',
            left: MEDALLION_LEFT,
            top: MEDALLION_TOP,
            width: MEDALLION_SIZE,
            height: MEDALLION_SIZE,
            borderRadius: '50%',
            overflow: 'hidden',
            zIndex: 20,
            pointerEvents: 'none',
          }}
        >
          <img
            src={activeBg}
            alt=""
            crossOrigin="anonymous"
            style={{
              position: 'absolute',
              left: -MEDALLION_LEFT,
              top: -MEDALLION_TOP,
              width: CARD_WIDTH,
              height: CARD_HEIGHT,
              maxWidth: 'none',
              objectFit: 'cover',
              display: 'block',
            }}
          />
        </div>
      )}

      {/* Dynamic Foreground (z-30): Name, Role, Short Dark-Green Divider */}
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
          zIndex: 30,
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
          zIndex: 30,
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
          zIndex: 30,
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
          zIndex: 30,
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
          zIndex: 30,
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
          zIndex: 30,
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
