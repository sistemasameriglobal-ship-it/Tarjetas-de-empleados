import React from 'react';

interface PrimoCashMedallionProps {
  size: number;
  idPrefix?: string;
}

export const PrimoCashMedallion: React.FC<PrimoCashMedallionProps> = ({
  size,
  idPrefix = 'primo-med',
}) => {
  const goldId = `${idPrefix}-gold`;
  const bgId = `${idPrefix}-bg`;
  const shieldId = `${idPrefix}-shield`;

  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 300 300"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      style={{ display: 'block', flexShrink: 0 }}
      aria-label="PRIMO CASH Medallion"
    >
      <defs>
        <linearGradient id={goldId} x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#b98a2d" />
          <stop offset="28%" stopColor="#f7e69b" />
          <stop offset="52%" stopColor="#c79737" />
          <stop offset="78%" stopColor="#f5e393" />
          <stop offset="100%" stopColor="#9f7320" />
        </linearGradient>

        <radialGradient id={bgId} cx="50%" cy="42%" r="58%">
          <stop offset="0%" stopColor="#06453f" />
          <stop offset="65%" stopColor="#032e2a" />
          <stop offset="100%" stopColor="#011c19" />
        </radialGradient>

        <linearGradient id={shieldId} x1="0%" y1="0%" x2="0%" y2="100%">
          <stop offset="0%" stopColor="#1b8a4b" />
          <stop offset="100%" stopColor="#0d5c32" />
        </linearGradient>
      </defs>

      {/* Outer dark emerald circle with metallic gold rim */}
      <circle cx="150" cy="150" r="141" fill={`url(#${bgId})`} stroke={`url(#${goldId})`} strokeWidth="12" />

      {/* Heraldic Shield */}
      <path
        d="M 116 62 L 184 62 L 184 102 C 184 128 166 144 150 152 C 134 144 116 128 116 102 Z"
        fill={`url(#${shieldId})`}
        stroke="#ffffff"
        strokeWidth="3.2"
        strokeLinejoin="round"
      />

      {/* Stylized White Lion Head inside shield */}
      <path
        d="M 142 74
           C 134 77 128 85 127 94
           C 124 98 122 103 125 106
           C 128 107 132 106 135 104
           C 132 109 127 111 124 111
           C 126 116 132 118 138 116
           C 136 121 134 127 137 134
           C 141 140 148 143 155 144
           C 151 139 151 134 155 130
           C 163 126 172 117 173 103
           C 174 89 164 77 152 74
           C 157 78 160 83 161 88
           C 155 81 148 77 142 74 Z"
        fill="#ffffff"
      />
      {/* Lion eye & inner mane detail */}
      <circle cx="139" cy="95" r="2.2" fill="#0d5c32" />
      <path
        d="M 150 86 C 159 91 164 100 163 111 C 162 118 157 124 151 127"
        stroke="#0d5c32"
        strokeWidth="2.4"
        strokeLinecap="round"
        fill="none"
      />

      {/* White flowing wave accents flanking the bottom of the shield */}
      <path
        d="M 62 156 C 84 140, 112 142, 134 152 C 115 150, 88 150, 62 156 Z"
        fill="#ffffff"
        opacity="0.95"
      />
      <path
        d="M 78 162 C 98 152, 118 152, 138 157 C 118 158, 98 159, 78 162 Z"
        fill="#ffffff"
        opacity="0.7"
      />
      <path
        d="M 238 156 C 216 140, 188 142, 166 152 C 185 150, 212 150, 238 156 Z"
        fill="#ffffff"
        opacity="0.95"
      />
      <path
        d="M 222 162 C 202 152, 182 152, 162 157 C 182 158, 202 159, 222 162 Z"
        fill="#ffffff"
        opacity="0.7"
      />

      {/* PRIMO Wordmark */}
      <text
        x="150"
        y="206"
        textAnchor="middle"
        fill="#ffffff"
        fontFamily="Inter, 'Segoe UI', Arial, sans-serif"
        fontSize="50"
        fontWeight="500"
        letterSpacing="6"
      >
        PRIMO
      </text>

      {/* CASH Subtitle */}
      <text
        x="150"
        y="236"
        textAnchor="middle"
        fill="#d7e3e0"
        fontFamily="Inter, 'Segoe UI', Arial, sans-serif"
        fontSize="20"
        fontWeight="400"
        letterSpacing="11"
      >
        CASH
      </text>
    </svg>
  );
};
