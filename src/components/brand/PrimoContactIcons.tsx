import React from 'react';

interface PrimoIconProps {
  size: number;
}

const PRIMO_GREEN = '#032e2a';

export const PrimoPhoneIcon: React.FC<PrimoIconProps> = ({ size }) => (
  <svg
    width={size}
    height={size}
    viewBox="0 0 48 48"
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
    style={{ display: 'block', flexShrink: 0 }}
  >
    <path
      d="M14.2 8.2c-1.4 0-3 1.1-3.8 2.4-1.2 1.9-1.4 4.4-.6 7.5 1.4 5.4 5.2 10.8 10.2 15.8 5 5 10.4 8.8 15.8 10.2 3.1.8 5.6.6 7.5-.6 1.3-.8 2.4-2.4 2.4-3.8 0-.9-.5-1.8-1.3-2.3l-6.1-4.1c-1-.7-2.4-.6-3.4.3l-2.2 2.2c-.7.7-1.8.8-2.7.3-2.9-1.6-5.7-3.7-8.2-6.2-2.5-2.5-4.6-5.3-6.2-8.2-.5-.9-.4-2 .3-2.7l2.2-2.2c.9-.9 1-2.3.3-3.4l-4.1-6.1c-.5-.8-1.4-1.3-2.3-1.3z"
      fill={PRIMO_GREEN}
      transform="translate(-3, -3) scale(0.95) translate(3, 3)"
    />
  </svg>
);

export const PrimoEmailIcon: React.FC<PrimoIconProps> = ({ size }) => (
  <svg
    width={size}
    height={size}
    viewBox="0 0 48 48"
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
    style={{ display: 'block', flexShrink: 0 }}
  >
    <rect x="6" y="11" width="36" height="26" rx="3" fill={PRIMO_GREEN} />
    <path
      d="M8 13 L24 25.5 L40 13"
      stroke="#f1f4f7"
      strokeWidth="3.2"
      strokeLinecap="round"
      strokeLinejoin="round"
    />
  </svg>
);

export const PrimoLocationIcon: React.FC<PrimoIconProps> = ({ size }) => (
  <svg
    width={size}
    height={size}
    viewBox="0 0 48 48"
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
    style={{ display: 'block', flexShrink: 0 }}
  >
    <path
      d="M24 5.5c-8.2 0-14.8 6.5-14.8 14.5 0 10.8 13 23.4 13.9 24.3.5.5 1.3.5 1.8 0 .9-.9 13.9-13.5 13.9-24.3 0-8-6.6-14.5-14.8-14.5zm0 20.6c-3.5 0-6.3-2.8-6.3-6.2s2.8-6.2 6.3-6.2 6.3 2.8 6.3 6.2-2.8 6.2-6.3 6.2z"
      fill={PRIMO_GREEN}
    />
  </svg>
);

export const PrimoWebIcon: React.FC<PrimoIconProps> = ({ size }) => (
  <svg
    width={size}
    height={size}
    viewBox="0 0 48 48"
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
    style={{ display: 'block', flexShrink: 0 }}
  >
    <circle cx="24" cy="24" r="18" stroke={PRIMO_GREEN} strokeWidth="3.2" fill="none" />
    <ellipse cx="24" cy="24" rx="8.5" ry="18" stroke={PRIMO_GREEN} strokeWidth="2.8" fill="none" />
    <line x1="6" y1="24" x2="42" y2="24" stroke={PRIMO_GREEN} strokeWidth="2.8" />
    <path d="M9 15 Q24 19 39 15" stroke={PRIMO_GREEN} strokeWidth="2.5" fill="none" />
    <path d="M9 33 Q24 29 39 33" stroke={PRIMO_GREEN} strokeWidth="2.5" fill="none" />
  </svg>
);
