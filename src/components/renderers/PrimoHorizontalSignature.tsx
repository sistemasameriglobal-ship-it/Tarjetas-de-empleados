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
import { SIGNATURE_HEIGHT, SIGNATURE_WIDTH } from './HorizontalSignature';

interface PrimoHorizontalSignatureProps {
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

export const PrimoHorizontalSignature: React.FC<PrimoHorizontalSignatureProps> = ({
  profile,
  brandAssets,
}) => {
  const activeBg = brandAssets.primoCustomHorizontalBg ?? OFFICIAL_PRIMO_ASSETS.horizontalBg;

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

  const phoneFontSize =
    totalPhoneLines >= 4 ? 15.5 : totalPhoneLines === 3 ? 17.5 : totalPhoneLines === 2 ? 19 : 21;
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
      {/* Official PRIMO CASH horizontal background (includes left green/gold curve, bottom gold strip, and right medallion) */}
      <img
        src={activeBg}
        alt="Fondo Firma PRIMO CASH"
        crossOrigin="anonymous"
        style={{
          position: 'absolute',
          inset: 0,
          width: SIGNATURE_WIDTH,
          height: SIGNATURE_HEIGHT,
          objectFit: 'fill',
          display: 'block',
          zIndex: 0,
        }}
      />

      {/* Left: Circular Employee Photo with Metallic Gold Rim (aligned over left emerald/gold curve, clear margin above gold bar) */}
      <div
        style={{
          position: 'absolute',
          left: 60,
          top: 34,
          zIndex: 10,
        }}
      >
        <EmployeeAvatar
          photo={profile.photo}
          size={262}
          borderWidth={10}
          borderStyle="gold-metallic"
          fullName={profile.fullName}
        />
      </div>

      {/* Center-Left: Name, Role, and Short Dark-Green Line (centered cleanly in white zone) */}
      <div
        style={{
          position: 'absolute',
          left: 344,
          top: 44,
          width: 530,
          height: 248,
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'center',
          justifyContent: 'center',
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

      {/* Center-Right: 4 Contact Blocks (NO vertical separator, ends cleanly before right medallion at x=1328) */}
      {/* 1. Phone(s) */}
      <div
        style={{
          position: 'absolute',
          left: 916,
          top: rowY.phone,
          transform: 'translateY(-50%)',
          width: 392,
          display: 'flex',
          alignItems: 'center',
          gap: 20,
          zIndex: 10,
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
          left: 916,
          top: rowY.email,
          transform: 'translateY(-50%)',
          width: 392,
          display: 'flex',
          alignItems: 'center',
          gap: 20,
          zIndex: 10,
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
          left: 916,
          top: rowY.address,
          transform: 'translateY(-50%)',
          width: 392,
          display: 'flex',
          alignItems: 'center',
          gap: 20,
          zIndex: 10,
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
          left: 916,
          top: rowY.web,
          transform: 'translateY(-50%)',
          width: 392,
          display: 'flex',
          alignItems: 'center',
          gap: 20,
          zIndex: 10,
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
    </div>
  );
};
