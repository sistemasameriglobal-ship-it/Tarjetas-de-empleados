import React from 'react';
import { PhotoSettings } from '../../types';

interface EmployeeAvatarProps {
  photo: PhotoSettings;
  size: number;
  borderWidth: number;
  glowStrength?: 'normal' | 'large';
  borderStyle?: 'white-glow' | 'gold-metallic';
  fullName: string;
}

export const EmployeeAvatar: React.FC<EmployeeAvatarProps> = ({
  photo,
  size,
  borderWidth,
  glowStrength = 'normal',
  borderStyle = 'white-glow',
  fullName,
}) => {
  const initials = fullName
    .trim()
    .split(/\s+/)
    .slice(0, 2)
    .map((part) => part[0]?.toUpperCase() ?? '')
    .join('');

  const isGold = borderStyle === 'gold-metallic';

  const innerContent = photo.src ? (
    <img
      src={photo.src}
      alt={fullName || 'Empleado'}
      draggable={false}
      style={{
        width: '100%',
        height: '100%',
        objectFit: 'cover',
        objectPosition: `${50 + photo.offsetX}% ${50 + photo.offsetY}%`,
        transform: `scale(${photo.zoom})`,
        transformOrigin: 'center center',
        display: 'block',
      }}
    />
  ) : (
    <div
      style={{
        width: '100%',
        height: '100%',
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        justifyContent: 'center',
        color: isGold ? 'rgba(255,255,255,0.88)' : 'rgba(255,255,255,0.85)',
        userSelect: 'none',
      }}
    >
      <svg
        width={size * 0.44}
        height={size * 0.44}
        viewBox="0 0 64 64"
        fill="none"
        style={{ opacity: 0.45 }}
      >
        <circle cx="32" cy="22" r="12" fill="#cbd5e1" />
        <path d="M12 56c0-11 9-18 20-18s20 7 20 18" fill="#cbd5e1" />
      </svg>
      {initials && (
        <span
          className="font-fortun-name"
          style={{
            position: 'absolute',
            fontSize: size * 0.22,
            fontWeight: 700,
            letterSpacing: '0.06em',
            color: 'rgba(255,255,255,0.92)',
            textShadow: '0 2px 10px rgba(0,0,0,0.6)',
          }}
        >
          {initials}
        </span>
      )}
    </div>
  );

  if (isGold) {
    return (
      <div
        style={{
          width: size,
          height: size,
          borderRadius: '50%',
          padding: borderWidth,
          background:
            'linear-gradient(135deg, #b88728 0%, #f7e69b 28%, #c99938 55%, #f5e28f 80%, #9f7320 100%)',
          boxSizing: 'border-box',
          flexShrink: 0,
        }}
      >
        <div
          style={{
            width: '100%',
            height: '100%',
            borderRadius: '50%',
            overflow: 'hidden',
            position: 'relative',
            background: 'radial-gradient(circle at 50% 35%, #12403b 0%, #03211e 100%)',
          }}
        >
          {innerContent}
        </div>
      </div>
    );
  }

  const shadow =
    glowStrength === 'large'
      ? '0 0 34px rgba(255,255,255,0.62), 0 0 72px rgba(56,189,248,0.34)'
      : '0 0 20px rgba(255,255,255,0.58), 0 0 42px rgba(56,189,248,0.34)';

  return (
    <div
      style={{
        width: size,
        height: size,
        borderRadius: '50%',
        border: `${borderWidth}px solid #ffffff`,
        boxShadow: shadow,
        overflow: 'hidden',
        position: 'relative',
        background: 'radial-gradient(circle at 50% 35%, #1e3a6d 0%, #091530 100%)',
        flexShrink: 0,
      }}
    >
      {innerContent}
    </div>
  );
};
