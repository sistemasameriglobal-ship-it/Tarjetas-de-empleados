import React from 'react';

interface IconBadgeProps {
  size: number;
  idPrefix?: string;
}

const BadgeFrame: React.FC<{ size: number; idPrefix: string; children: React.ReactNode }> = ({
  size,
  idPrefix,
  children,
}) => {
  const ringId = `${idPrefix}-ring`;
  const bgId = `${idPrefix}-bg`;
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 64 64"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      style={{ display: 'block', flexShrink: 0 }}
    >
      <defs>
        <linearGradient id={ringId} x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#ffffff" />
          <stop offset="50%" stopColor="#d8e0eb" />
          <stop offset="100%" stopColor="#ffffff" />
        </linearGradient>
        <radialGradient id={bgId} cx="40%" cy="35%" r="65%">
          <stop offset="0%" stopColor="#082454" />
          <stop offset="100%" stopColor="#020a1f" />
        </radialGradient>
      </defs>
      <circle cx="32" cy="32" r="29" fill={`url(#${bgId})`} stroke={`url(#${ringId})`} strokeWidth="4.2" />
      {children}
    </svg>
  );
};

export const PhoneBadgeIcon: React.FC<IconBadgeProps> = ({ size, idPrefix = 'phone' }) => (
  <BadgeFrame size={size} idPrefix={idPrefix}>
    <path
      d="M23.5 18.5c-1.2 0-2.6 1-3.3 2.1-1 1.6-1.2 3.8-.5 6.4 1.2 4.6 4.4 9.2 8.7 13.5 4.3 4.3 8.9 7.5 13.5 8.7 2.6.7 4.8.5 6.4-.5 1.1-.7 2.1-2.1 2.1-3.3 0-.8-.4-1.5-1.1-2l-5.2-3.5c-.9-.6-2.1-.5-2.9.3l-1.9 1.9c-.6.6-1.5.7-2.3.3-2.5-1.4-4.9-3.2-7-5.3-2.1-2.1-3.9-4.5-5.3-7-.4-.8-.3-1.7.3-2.3l1.9-1.9c.8-.8.9-2 .3-2.9l-3.5-5.2c-.5-.7-1.2-1.1-2-1.1z"
      fill="#ffffff"
      transform="translate(-3, -3) scale(0.95) translate(3, 3)"
    />
  </BadgeFrame>
);

export const WhatsAppBadgeIcon: React.FC<IconBadgeProps> = ({ size, idPrefix = 'wa' }) => (
  <BadgeFrame size={size} idPrefix={idPrefix}>
    <path
      d="M32 15.5c-9.1 0-16.5 7.2-16.5 16.1 0 2.9.8 5.7 2.3 8.2L15.4 48l8.6-2.3c2.4 1.3 5.1 2 8 2 9.1 0 16.5-7.2 16.5-16.1S41.1 15.5 32 15.5zm0 29.3c-2.5 0-5-.7-7.1-2l-.5-.3-5.1 1.3 1.4-4.9-.3-.5c-1.4-2.1-2.1-4.5-2.1-7 0-7.4 6.2-13.4 13.7-13.4s13.7 6 13.7 13.4S39.5 44.8 32 44.8z"
      fill="#ffffff"
    />
    <path
      d="M27.4 24.4c-.4-.9-.8-.9-1.2-.9h-1c-.4 0-.9.1-1.4.7-.5.5-1.8 1.8-1.8 4.3s1.9 5 2.1 5.3c.3.3 3.6 5.7 8.9 7.8 4.4 1.7 5.3 1.4 6.2 1.3.9-.1 3-1.2 3.5-2.4.4-1.2.4-2.2.3-2.4-.1-.2-.5-.3-1-.6s-3-1.5-3.5-1.6c-.5-.2-.8-.3-1.2.3-.4.5-1.4 1.6-1.7 2-.3.3-.6.4-1.1.1-.5-.3-2.2-.8-4.2-2.6-1.5-1.4-2.6-3-2.9-3.6-.3-.5 0-.8.2-1.1.2-.2.5-.6.8-.9.3-.3.3-.5.5-.9.2-.3.1-.7 0-.9-.1-.3-1-2.5-1.4-3.4z"
      fill="#ffffff"
    />
  </BadgeFrame>
);

export const EmailBadgeIcon: React.FC<IconBadgeProps> = ({ size, idPrefix = 'email' }) => (
  <BadgeFrame size={size} idPrefix={idPrefix}>
    <rect x="16" y="21" width="32" height="22" rx="2.5" fill="#ffffff" />
    <path
      d="M17.5 22.5 L32 33.8 L46.5 22.5"
      stroke="#041538"
      strokeWidth="3.2"
      strokeLinecap="round"
      strokeLinejoin="round"
    />
  </BadgeFrame>
);

export const WebBadgeIcon: React.FC<IconBadgeProps> = ({ size, idPrefix = 'web' }) => (
  <BadgeFrame size={size} idPrefix={idPrefix}>
    <circle cx="32" cy="32" r="16" stroke="#ffffff" strokeWidth="2.8" fill="none" />
    <ellipse cx="32" cy="32" rx="7.5" ry="16" stroke="#ffffff" strokeWidth="2.4" fill="none" />
    <line x1="16" y1="32" x2="48" y2="32" stroke="#ffffff" strokeWidth="2.4" />
    <path d="M18.5 24 Q32 27.5 45.5 24" stroke="#ffffff" strokeWidth="2.2" fill="none" />
    <path d="M18.5 40 Q32 36.5 45.5 40" stroke="#ffffff" strokeWidth="2.2" fill="none" />
  </BadgeFrame>
);

export const LocationBadgeIcon: React.FC<IconBadgeProps> = ({ size, idPrefix = 'loc' }) => (
  <BadgeFrame size={size} idPrefix={idPrefix}>
    <path
      d="M32 14.5c-7.2 0-13 5.7-13 12.8 0 9.5 11.4 20.6 12.2 21.4.4.4 1.2.4 1.6 0 .8-.8 12.2-11.9 12.2-21.4 0-7.1-5.8-12.8-13-12.8zm0 18.2c-3.1 0-5.6-2.5-5.6-5.5s2.5-5.5 5.6-5.5 5.6 2.5 5.6 5.5-2.5 5.5-5.6 5.5z"
      fill="#ffffff"
    />
  </BadgeFrame>
);
