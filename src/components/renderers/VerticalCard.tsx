import React from 'react';
import { BrandAssets, EmployeeProfile, PhoneLine } from '../../types';
import { OFFICIAL_BRAND_ASSETS } from '../../utils/storage';
import {
  EmailBadgeIcon,
  LocationBadgeIcon,
  PhoneBadgeIcon,
  WebBadgeIcon,
  WhatsAppBadgeIcon,
} from '../brand/ContactIcons';
import { EmployeeAvatar } from './EmployeeAvatar';

export const CARD_WIDTH = 1080;
export const CARD_HEIGHT = 1920;

interface VerticalCardProps {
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

export const VerticalCard: React.FC<VerticalCardProps> = ({
  profile,
  brandAssets,
  idPrefix = 'card',
}) => {
  const isPhoneEmailOnly = profile.variant === 'phone-email';
  const isPhoneWaEmailOnly = profile.variant === 'phone-whatsapp-email';
  const showWebAndAddress = !isPhoneEmailOnly && !isPhoneWaEmailOnly;

  const activePhones = profile.phones.filter((p) => p.number.trim().length > 0);
  const regularPhones = activePhones.filter((p) => !p.isWhatsApp);
  const whatsappPhones = activePhones.filter((p) => p.isWhatsApp);
  const isPhonePlaceholder = activePhones.length === 0;
  const effectivePhoneCount = isPhonePlaceholder
    ? profile.variant === 'advisor-multi'
      ? 4
      : isPhoneEmailOnly
        ? 1
        : 2
    : isPhoneWaEmailOnly
      ? Math.max(1, regularPhones.length)
      : activePhones.length;

  const hasName = profile.fullName.trim().length > 0;
  const hasRole = profile.role.trim().length > 0;
  const hasEmail = profile.email.trim().length > 0;

  const showEmail = isPhoneEmailOnly || isPhoneWaEmailOnly || profile.showEmailOnCard;

  // Dynamic Y centers & horizontal centering for 2-node, 3-node, or 4-node contact layouts
  const rowY = isPhoneEmailOnly
    ? { phone: 1390, whatsapp: -1, email: 1506, web: -1, address: -1 }
    : isPhoneWaEmailOnly
      ? { phone: 1384, whatsapp: 1500, email: 1616, web: -1, address: -1 }
      : showEmail
        ? { phone: 1368, whatsapp: -1, email: 1496, web: 1626, address: 1758 }
        : { phone: 1418, whatsapp: -1, email: -1, web: 1560, address: 1702 };

  const nodePositions = isPhoneEmailOnly
    ? [rowY.phone, rowY.email]
    : isPhoneWaEmailOnly
      ? [rowY.phone, rowY.whatsapp, rowY.email]
      : showEmail
        ? [rowY.phone, rowY.email, rowY.web, rowY.address]
        : [rowY.phone, rowY.web, rowY.address];

  const lineCap = isPhoneEmailOnly ? 46 : isPhoneWaEmailOnly ? 48 : 58;
  const lineStartY = nodePositions[0] - lineCap;
  const lineEndY = nodePositions[nodePositions.length - 1] + lineCap;

  const lineLeft = isPhoneEmailOnly ? 192 : isPhoneWaEmailOnly ? 186 : 176;
  const rowLeft = isPhoneEmailOnly ? 268 : isPhoneWaEmailOnly ? 262 : 252;
  const rowWidth = isPhoneEmailOnly ? 710 : isPhoneWaEmailOnly ? 716 : 720;

  // Adaptive typography for long names/emails/multi-phone
  const displayName = hasName ? profile.fullName : 'Nombre Apellido';
  const nameLen = displayName.trim().length;
  const nameFontSize = nameLen > 22 ? 64 : nameLen > 17 ? 74 : 84;

  const displayEmail = hasEmail ? profile.email : 'correo@fortunadvance.com';
  const emailLen = displayEmail.trim().length;
  const emailFontSize = emailLen > 28 ? 31 : emailLen > 23 ? 35 : isPhoneEmailOnly ? 40 : 38;

  const phoneFontSize =
    effectivePhoneCount >= 4
      ? 27
      : effectivePhoneCount === 3
        ? 31
        : isPhoneEmailOnly
          ? 40
          : 36;
  const phoneLineHeight = effectivePhoneCount >= 4 ? 1.24 : 1.32;

  const activeVerticalBg = brandAssets.customVerticalBg ?? OFFICIAL_BRAND_ASSETS.verticalBg;

  return (
    <div
      style={{
        width: CARD_WIDTH,
        height: CARD_HEIGHT,
        position: 'relative',
        overflow: 'hidden',
        backgroundColor: '#01081c',
        userSelect: 'none',
        boxSizing: 'border-box',
      }}
    >
      {/* Background layer: official FORTUN vertical background from public/assets or custom override */}
      <img
        src={activeVerticalBg}
        alt="Fondo Tarjeta FORTUN"
        crossOrigin="anonymous"
        style={{
          position: 'absolute',
          inset: 0,
          width: '100%',
          height: '100%',
          objectFit: 'cover',
          display: 'block',
        }}
      />

      {/* Top Header, Lion, FORTUN wordmark, red line, and U-frame are provided by the official/custom background */}

      {/* Center-Top: Large Circular Employee Photo */}
      <div
        style={{
          position: 'absolute',
          left: (CARD_WIDTH - 610) / 2,
          top: 468,
          zIndex: 2,
        }}
      >
        <EmployeeAvatar
          photo={profile.photo}
          size={610}
          borderWidth={11}
          glowStrength="large"
          fullName={profile.fullName}
        />
      </div>

      {/* Center: Name and Role */}
      <div
        style={{
          position: 'absolute',
          left: 90,
          top: 1114,
          width: 900,
          textAlign: 'center',
          zIndex: 2,
        }}
      >
        <div
          className="font-fortun-name"
          style={{
            fontSize: nameFontSize,
            fontWeight: 900,
            color: hasName ? '#ffffff' : 'rgba(255, 255, 255, 0.55)',
            lineHeight: 1.12,
            textShadow: '0 4px 16px rgba(0,0,0,0.68)',
            whiteSpace: 'nowrap',
            overflow: 'hidden',
            textOverflow: 'ellipsis',
          }}
        >
          {displayName}
        </div>
        <div
          className="font-fortun-name"
          style={{
            fontSize: 47,
            fontWeight: 700,
            color: hasRole ? '#a8b4c4' : 'rgba(168, 180, 196, 0.55)',
            lineHeight: 1.2,
            marginTop: 6,
            textShadow: '0 3px 12px rgba(0,0,0,0.68)',
            whiteSpace: 'nowrap',
            overflow: 'hidden',
            textOverflow: 'ellipsis',
          }}
        >
          {hasRole ? profile.role : 'Cargo'}
        </div>
      </div>

      {/* Bottom Contact Section: Dynamic 2-node, 3-node, or 4-node vertical line */}
      <svg
        width="40"
        height={CARD_HEIGHT}
        viewBox={`0 0 40 ${CARD_HEIGHT}`}
        style={{
          position: 'absolute',
          left: lineLeft,
          top: 0,
          zIndex: 2,
          display: 'block',
        }}
      >
        <defs>
          <radialGradient id={`${idPrefix}-node`} cx="35%" cy="35%" r="65%">
            <stop offset="0%" stopColor="#ffffff" />
            <stop offset="65%" stopColor="#e2e8f0" />
            <stop offset="100%" stopColor="#94a3b8" />
          </radialGradient>
        </defs>
        <line
          x1="20"
          y1={lineStartY}
          x2="20"
          y2={lineEndY}
          stroke="#ffffff"
          strokeWidth="4.2"
          strokeLinecap="round"
          opacity="0.92"
        />
        {nodePositions.map((cy, idx) => (
          <g key={idx}>
            <circle cx="20" cy={cy} r="13.5" fill="#020d26" opacity="0.7" />
            <circle cx="20" cy={cy} r="10" fill={`url(#${idPrefix}-node)`} />
          </g>
        ))}
      </svg>

      {/* Contact Row 1: Phone(s) */}
      <div
        style={{
          position: 'absolute',
          left: rowLeft,
          top: rowY.phone,
          transform: 'translateY(-50%)',
          width: rowWidth,
          display: 'flex',
          alignItems: 'center',
          gap: 28,
          zIndex: 2,
        }}
      >
        <PhoneBadgeIcon size={70} idPrefix={`${idPrefix}-ph`} />
        <div
          className="font-fortun-contact"
          style={{
            display: 'flex',
            flexDirection: 'column',
            justifyContent: 'center',
            color: '#ffffff',
            fontWeight: 700,
            fontSize: phoneFontSize,
            lineHeight: phoneLineHeight,
            textShadow: '0 3px 12px rgba(0,0,0,0.72)',
          }}
        >
          {regularPhones.map((line) => (
            <div key={line.id} style={{ whiteSpace: 'nowrap' }}>
              {formatPhoneText(line)}
            </div>
          ))}
          {!isPhoneWaEmailOnly &&
            whatsappPhones.map((line) => (
              <div
                key={line.id}
                style={{
                  display: 'flex',
                  alignItems: 'center',
                  gap: 14,
                  marginTop: 6,
                  marginLeft: -24,
                  whiteSpace: 'nowrap',
                }}
              >
                <WhatsAppBadgeIcon size={46} idPrefix={`${idPrefix}-wa-${line.id}`} />
                <span>{formatPhoneText(line)}</span>
              </div>
            ))}
          {isPhoneWaEmailOnly && regularPhones.length === 0 && (
            <div style={{ opacity: 0.52, whiteSpace: 'nowrap' }}>(786) 000 - 0000</div>
          )}
          {isPhonePlaceholder && isPhoneEmailOnly && (
            <div style={{ opacity: 0.52, whiteSpace: 'nowrap' }}>(786) 000 - 0000</div>
          )}
          {isPhonePlaceholder && profile.variant === 'closing' && (
            <div style={{ opacity: 0.52 }}>
              <div style={{ whiteSpace: 'nowrap' }}>(786) 000-0000 - Ext 000</div>
              <div
                style={{
                  display: 'flex',
                  alignItems: 'center',
                  gap: 14,
                  marginTop: 6,
                  marginLeft: -24,
                  whiteSpace: 'nowrap',
                }}
              >
                <WhatsAppBadgeIcon size={46} idPrefix={`${idPrefix}-wa-ph`} />
                <span>786-000-0000</span>
              </div>
            </div>
          )}
          {isPhonePlaceholder && profile.variant === 'advisor-multi' && (
            <div style={{ opacity: 0.52 }}>
              <div>(786) 000 - 0000</div>
              <div>(305) 000 - 0000</div>
              <div>(239) 000 - 0000</div>
              <div>(786) 000 - 0000 - Ext 000</div>
            </div>
          )}
          {isPhonePlaceholder && profile.variant === 'advisor-compact' && (
            <div style={{ opacity: 0.52 }}>
              <div>+1 (786)-000-0000</div>
              <div>+1 (786)-000-0000</div>
            </div>
          )}
        </div>
      </div>

      {/* Dedicated WhatsApp Row (for phone-whatsapp-email 3-node variant) */}
      {isPhoneWaEmailOnly && (
        <div
          style={{
            position: 'absolute',
            left: rowLeft,
            top: rowY.whatsapp,
            transform: 'translateY(-50%)',
            width: rowWidth,
            display: 'flex',
            alignItems: 'center',
            gap: 28,
            zIndex: 2,
          }}
        >
          <WhatsAppBadgeIcon size={70} idPrefix={`${idPrefix}-wa-row`} />
          <div
            className="font-fortun-contact"
            style={{
              display: 'flex',
              flexDirection: 'column',
              justifyContent: 'center',
              color: whatsappPhones.length > 0 ? '#ffffff' : 'rgba(255, 255, 255, 0.52)',
              fontWeight: 700,
              fontSize: phoneFontSize,
              lineHeight: phoneLineHeight,
              textShadow: '0 3px 12px rgba(0,0,0,0.72)',
            }}
          >
            {whatsappPhones.length > 0 ? (
              whatsappPhones.map((line) => (
                <div key={line.id} style={{ whiteSpace: 'nowrap' }}>
                  {formatPhoneText(line)}
                </div>
              ))
            ) : (
              <div style={{ whiteSpace: 'nowrap' }}>786-000-0000</div>
            )}
          </div>
        </div>
      )}

      {/* Email Row */}
      {showEmail && (
        <div
          style={{
            position: 'absolute',
            left: rowLeft,
            top: rowY.email,
            transform: 'translateY(-50%)',
            width: rowWidth,
            display: 'flex',
            alignItems: 'center',
            gap: 28,
            zIndex: 2,
          }}
        >
          <EmailBadgeIcon size={70} idPrefix={`${idPrefix}-em`} />
          <div
            className="font-fortun-contact"
            style={{
              color: hasEmail ? '#ffffff' : 'rgba(255, 255, 255, 0.52)',
              fontWeight: 700,
              fontSize: emailFontSize,
              lineHeight: 1.2,
              textShadow: '0 3px 12px rgba(0,0,0,0.72)',
              whiteSpace: 'nowrap',
              overflow: 'hidden',
              textOverflow: 'ellipsis',
            }}
          >
            {displayEmail}
          </div>
        </div>
      )}

      {/* Website Row (hidden for phone-email and phone-whatsapp-email) */}
      {showWebAndAddress && (
        <div
          style={{
            position: 'absolute',
            left: 252,
            top: rowY.web,
            transform: 'translateY(-50%)',
            width: 720,
            display: 'flex',
            alignItems: 'center',
            gap: 28,
            zIndex: 2,
          }}
        >
          <WebBadgeIcon size={70} idPrefix={`${idPrefix}-wb`} />
          <div
            className="font-fortun-contact"
            style={{
              color: '#ffffff',
              fontWeight: 700,
              fontSize: 42,
              lineHeight: 1.2,
              textShadow: '0 3px 12px rgba(0,0,0,0.72)',
              whiteSpace: 'nowrap',
            }}
          >
            {profile.website || 'fortunfunding.com'}
          </div>
        </div>
      )}

      {/* Address Row (hidden for phone-email and phone-whatsapp-email) */}
      {showWebAndAddress && (
        <div
          style={{
            position: 'absolute',
            left: 252,
            top: rowY.address,
            transform: 'translateY(-50%)',
            width: 720,
            display: 'flex',
            alignItems: 'center',
            gap: 28,
            zIndex: 2,
          }}
        >
          <LocationBadgeIcon size={70} idPrefix={`${idPrefix}-loc`} />
          <div
            className="font-fortun-contact"
            style={{
              color: '#ffffff',
              fontWeight: 700,
              fontSize: 39,
              lineHeight: 1.22,
              textTransform: 'uppercase',
              textShadow: '0 3px 12px rgba(0,0,0,0.72)',
            }}
          >
            <div style={{ whiteSpace: 'nowrap' }}>{profile.addressLine1 || '3670 NW 6th ST'}</div>
            <div style={{ whiteSpace: 'nowrap' }}>{profile.addressLine2 || 'MIAMI FL 33125'}</div>
          </div>
        </div>
      )}
    </div>
  );
};
