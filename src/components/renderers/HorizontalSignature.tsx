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

export const SIGNATURE_WIDTH = 1600;
export const SIGNATURE_HEIGHT = 380;

interface HorizontalSignatureProps {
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

export const HorizontalSignature: React.FC<HorizontalSignatureProps> = ({
  profile,
  brandAssets,
  idPrefix = 'sig',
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

  // Adaptive font sizing for name & email so long text never overflows
  const displayName = hasName ? profile.fullName : 'Nombre Apellido';
  const nameLen = displayName.trim().length;
  const nameFontSize = nameLen > 22 ? 34 : nameLen > 17 ? 40 : 46;

  const displayEmail = hasEmail ? profile.email : 'correo@fortunadvance.com';
  const emailLen = displayEmail.trim().length;
  const emailFontSize =
    emailLen > 32 ? 16.5 : emailLen > 27 ? 18 : emailLen > 22 ? 19.5 : isPhoneEmailOnly ? 21.5 : 21;

  const phoneFontSize =
    effectivePhoneCount >= 4
      ? 16.8
      : effectivePhoneCount === 3
        ? 19
        : isPhoneEmailOnly
          ? 22
          : isPhoneWaEmailOnly
            ? 21
            : 20.5;
  const phoneLineHeight = effectivePhoneCount >= 4 ? 1.2 : 1.3;

  // Dynamic Y centers, horizontal placement & vertical line span based on variant (2, 3, or 4 nodes)
  const layout = isPhoneEmailOnly
    ? {
        phoneY: 158,
        whatsappY: -1,
        emailY: 222,
        webY: -1,
        addressY: -1,
        nodes: [158, 222],
        lineStartY: 126,
        lineEndY: 254,
        lineLeft: 814,
        rowLeft: 852,
        rowWidth: 422,
        rowGap: 14,
        badgeSize: 38,
      }
    : isPhoneWaEmailOnly
      ? {
          phoneY: 130,
          whatsappY: 190,
          emailY: 250,
          webY: -1,
          addressY: -1,
          nodes: [130, 190, 250],
          lineStartY: 96,
          lineEndY: 284,
          lineLeft: 818,
          rowLeft: 856,
          rowWidth: 416,
          rowGap: 14,
          badgeSize: 38,
        }
      : effectivePhoneCount >= 4
        ? {
            phoneY: 94,
            whatsappY: -1,
            emailY: 162,
            webY: 229,
            addressY: 296,
            nodes: [94, 162, 229, 296],
            lineStartY: 54,
            lineEndY: 326,
            lineLeft: 828,
            rowLeft: 868,
            rowWidth: 394,
            rowGap: 16,
            badgeSize: 38,
          }
        : {
            phoneY: 90,
            whatsappY: -1,
            emailY: 156,
            webY: 226,
            addressY: 296,
            nodes: [90, 156, 226, 296],
            lineStartY: 54,
            lineEndY: 326,
            lineLeft: 828,
            rowLeft: 868,
            rowWidth: 394,
            rowGap: 16,
            badgeSize: 38,
          };

  const activeHorizontalBg = brandAssets.customHorizontalBg ?? OFFICIAL_BRAND_ASSETS.horizontalBg;
  const showCodedWordmark = !brandAssets.horizontalBgIncludesWordmark;

  return (
    <div
      style={{
        width: SIGNATURE_WIDTH,
        height: SIGNATURE_HEIGHT,
        position: 'relative',
        overflow: 'hidden',
        backgroundColor: '#000208',
        userSelect: 'none',
        boxSizing: 'border-box',
      }}
    >
      {/* Background layer: official FORTUN background from public/assets or custom override */}
      <img
        src={activeHorizontalBg}
        alt="Fondo Firma FORTUN"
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

      {/* Left: Circular Employee Photo */}
      <div
        style={{
          position: 'absolute',
          left: 64,
          top: 54,
          zIndex: 2,
        }}
      >
        <EmployeeAvatar
          photo={profile.photo}
          size={272}
          borderWidth={5}
          glowStrength="normal"
          fullName={profile.fullName}
        />
      </div>

      {/* Center-Left: Name, Role, and (unless included in custom bg) Red Tapered Line + FORTUN Wordmark */}
      <div
        style={{
          position: 'absolute',
          left: 354,
          top: 72,
          width: 454,
          height: 248,
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'center',
          justifyContent: 'flex-start',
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
            letterSpacing: '0.01em',
            textShadow: '0 3px 12px rgba(0, 0, 0, 0.7)',
            maxWidth: '100%',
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
            fontSize: 31,
            fontWeight: 700,
            color: hasRole ? '#bcc5d1' : 'rgba(188, 197, 209, 0.55)',
            lineHeight: 1.18,
            marginTop: 4,
            textShadow: '0 2px 10px rgba(0, 0, 0, 0.72)',
            maxWidth: '100%',
            whiteSpace: 'nowrap',
            overflow: 'hidden',
            textOverflow: 'ellipsis',
          }}
        >
          {hasRole ? profile.role : 'Cargo'}
        </div>

        {showCodedWordmark && (
          <>
            {/* Tapered Crimson Red Horizontal Line */}
            <svg
              width="436"
              height="10"
              viewBox="0 0 436 10"
              style={{ marginTop: 10, marginBottom: 10, display: 'block', overflow: 'visible' }}
            >
              <defs>
                <linearGradient id={`${idPrefix}-redline`} x1="0%" y1="0%" x2="100%" y2="0%">
                  <stop offset="0%" stopColor="#d91424" stopOpacity="0" />
                  <stop offset="18%" stopColor="#d91424" stopOpacity="0.92" />
                  <stop offset="50%" stopColor="#ff3b4a" stopOpacity="1" />
                  <stop offset="82%" stopColor="#d91424" stopOpacity="0.92" />
                  <stop offset="100%" stopColor="#d91424" stopOpacity="0" />
                </linearGradient>
              </defs>
              <polygon points="0,5 218,1.5 436,5 218,8.5" fill={`url(#${idPrefix}-redline)`} />
            </svg>

            {/* FORTUN Classic Serif Wordmark */}
            <div
              className="font-fortun-wordmark"
              style={{
                fontSize: 80,
                fontWeight: 700,
                color: '#ffffff',
                lineHeight: 0.94,
                letterSpacing: '0.09em',
                transform: 'scaleX(1.06)',
                textShadow: '0 4px 14px rgba(0, 0, 0, 0.65)',
                marginTop: 4,
              }}
            >
              FORTUN
            </div>
          </>
        )}
      </div>

      {/* Center Separator: Thin White Vertical Line + Dynamic 2, 3, or 4 Glowing Nodes */}
      <svg
        width="24"
        height={SIGNATURE_HEIGHT}
        viewBox={`0 0 24 ${SIGNATURE_HEIGHT}`}
        style={{
          position: 'absolute',
          left: layout.lineLeft,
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
          x1="12"
          y1={layout.lineStartY}
          x2="12"
          y2={layout.lineEndY}
          stroke="#ffffff"
          strokeWidth="2.4"
          strokeLinecap="round"
          opacity="0.92"
        />
        {layout.nodes.map((cy, i) => (
          <g key={i}>
            <circle cx="12" cy={cy} r="7.5" fill="#03122b" opacity="0.65" />
            <circle cx="12" cy={cy} r="5.6" fill={`url(#${idPrefix}-node)`} />
          </g>
        ))}
      </svg>

      {/* Center-Right: Contact Blocks */}
      {/* Row 1: Phone(s) */}
      <div
        style={{
          position: 'absolute',
          left: layout.rowLeft,
          top: layout.phoneY,
          transform: 'translateY(-50%)',
          width: layout.rowWidth,
          display: 'flex',
          alignItems: 'center',
          gap: layout.rowGap,
          zIndex: 2,
        }}
      >
        <PhoneBadgeIcon size={layout.badgeSize} idPrefix={`${idPrefix}-ph`} />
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
            textShadow: '0 2px 8px rgba(0,0,0,0.72)',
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
                  gap: 8,
                  marginTop: 3,
                  whiteSpace: 'nowrap',
                }}
              >
                <WhatsAppBadgeIcon size={24} idPrefix={`${idPrefix}-wa-${line.id}`} />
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
                  gap: 8,
                  marginTop: 3,
                  whiteSpace: 'nowrap',
                }}
              >
                <WhatsAppBadgeIcon size={24} idPrefix={`${idPrefix}-wa-ph`} />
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
            left: layout.rowLeft,
            top: layout.whatsappY,
            transform: 'translateY(-50%)',
            width: layout.rowWidth,
            display: 'flex',
            alignItems: 'center',
            gap: layout.rowGap,
            zIndex: 2,
          }}
        >
          <WhatsAppBadgeIcon size={layout.badgeSize} idPrefix={`${idPrefix}-wa-row`} />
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
              textShadow: '0 2px 8px rgba(0,0,0,0.72)',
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
      <div
        style={{
          position: 'absolute',
          left: layout.rowLeft,
          top: layout.emailY,
          transform: 'translateY(-50%)',
          width: layout.rowWidth,
          display: 'flex',
          alignItems: 'center',
          gap: layout.rowGap,
          zIndex: 2,
        }}
      >
        <EmailBadgeIcon size={layout.badgeSize} idPrefix={`${idPrefix}-em`} />
        <div
          className="font-fortun-contact"
          style={{
            color: hasEmail ? '#ffffff' : 'rgba(255, 255, 255, 0.52)',
            fontWeight: 700,
            fontSize: emailFontSize,
            lineHeight: 1.2,
            textShadow: '0 2px 8px rgba(0,0,0,0.72)',
            whiteSpace: 'nowrap',
            overflow: 'hidden',
            textOverflow: 'ellipsis',
          }}
        >
          {displayEmail}
        </div>
      </div>

      {/* Website Row (hidden for phone-email and phone-whatsapp-email) */}
      {showWebAndAddress && (
        <div
          style={{
            position: 'absolute',
            left: 868,
            top: layout.webY,
            transform: 'translateY(-50%)',
            width: 394,
            display: 'flex',
            alignItems: 'center',
            gap: 16,
            zIndex: 2,
          }}
        >
          <WebBadgeIcon size={layout.badgeSize} idPrefix={`${idPrefix}-wb`} />
          <div
            className="font-fortun-contact"
            style={{
              color: '#ffffff',
              fontWeight: 700,
              fontSize: 23.5,
              lineHeight: 1.2,
              textShadow: '0 2px 8px rgba(0,0,0,0.72)',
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
            left: 868,
            top: layout.addressY,
            transform: 'translateY(-50%)',
            width: 394,
            display: 'flex',
            alignItems: 'center',
            gap: 16,
            zIndex: 2,
          }}
        >
          <LocationBadgeIcon size={layout.badgeSize} idPrefix={`${idPrefix}-loc`} />
          <div
            className="font-fortun-contact"
            style={{
              color: '#ffffff',
              fontWeight: 700,
              fontSize: 20.5,
              lineHeight: 1.22,
              textTransform: 'uppercase',
              textShadow: '0 2px 8px rgba(0,0,0,0.72)',
            }}
          >
            <div style={{ whiteSpace: 'nowrap' }}>{profile.addressLine1 || '3670 NW 6th ST'}</div>
            <div style={{ whiteSpace: 'nowrap' }}>{profile.addressLine2 || 'MIAMI FL 33125'}</div>
          </div>
        </div>
      )}

      {/* Right-side Lion Emblem is provided by the official/custom horizontal background */}
    </div>
  );
};
