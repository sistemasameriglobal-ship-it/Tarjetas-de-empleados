import React from 'react';

interface FortunLionLogoProps {
  /** 'white' for horizontal signature, 'silver' for vertical card header */
  tone?: 'white' | 'silver';
  className?: string;
  style?: React.CSSProperties;
  idPrefix?: string;
}

export const FortunLionLogo: React.FC<FortunLionLogoProps> = ({
  tone = 'white',
  className,
  style,
  idPrefix = 'lion',
}) => {
  const fillId = `${idPrefix}-fill-${tone}`;

  return (
    <svg
      viewBox="0 0 320 340"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      style={style}
      aria-label="FORTUN Lion Emblem"
    >
      <defs>
        {tone === 'silver' ? (
          <linearGradient id={fillId} x1="0%" y1="0%" x2="85%" y2="100%">
            <stop offset="0%" stopColor="#e2e6ec" />
            <stop offset="48%" stopColor="#c5cbd4" />
            <stop offset="100%" stopColor="#9aa2ae" />
          </linearGradient>
        ) : (
          <linearGradient id={fillId} x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#ffffff" />
            <stop offset="100%" stopColor="#f1f5f9" />
          </linearGradient>
        )}
      </defs>

      {/* Outer sweeping crescent / C-arc with rounded club at upper-right and razor taper at bottom */}
      <path
        d="M 272 95
           C 288 86, 294 64, 281 48
           C 256 17, 210 4, 162 8
           C 74 16, 12 88, 12 178
           C 12 256, 62 322, 146 334
           C 155 335, 165 335, 174 333
           C 112 324, 52 272, 44 192
           C 36 116, 86 58, 158 48
           C 198 43, 232 56, 250 82
           C 256 91, 264 99, 272 95 Z"
        fill={`url(#${fillId})`}
      />

      {/* Inner lion head & flowing mane silhouette (facing left) */}
      <path
        d="M 118 76
           C 113 84, 111 94, 112 104
           C 103 114, 96 126, 91 139
           C 85 144, 79 152, 77 161
           C 72 169, 63 179, 55 186
           C 51 190, 52 197, 58 199
           C 65 201, 74 201, 82 197
           C 76 205, 67 207, 58 206
           C 61 215, 70 220, 82 219
           C 89 218, 95 214, 100 209
           C 98 220, 91 229, 80 231
           C 89 238, 101 239, 111 234
           C 103 248, 102 268, 109 283
           C 117 298, 134 307, 152 311
           C 143 301, 140 289, 144 277
           C 150 264, 166 259, 182 251
           C 208 238, 224 211, 222 178
           C 220 144, 198 118, 170 107
           C 188 107, 207 115, 220 130
           C 214 105, 192 86, 165 82
           C 175 88, 182 94, 186 100
           C 166 89, 141 88, 124 98
           C 122 90, 121 82, 118 76 Z
           M 111 153
           C 105 159, 97 162, 89 161
           C 94 154, 102 151, 111 153 Z
           M 134 176
           C 154 176, 171 192, 168 214
           C 165 231, 150 242, 132 246
           C 138 234, 136 218, 124 210
           C 117 205, 110 200, 109 191
           C 108 182, 119 176, 134 176 Z
           M 164 126
           C 186 135, 203 157, 204 183
           C 205 203, 196 220, 183 231
           C 192 216, 194 196, 189 177
           C 184 156, 174 140, 164 126 Z"
        fill={`url(#${fillId})`}
        fillRule="evenodd"
      />

      {/* Outer sweeping lower-right mane accent */}
      <path
        d="M 218 134
           C 238 156, 245 190, 236 221
           C 229 243, 214 261, 195 271
           C 211 253, 221 230, 222 204
           C 223 177, 214 153, 201 135
           C 207 133, 213 133, 218 134 Z"
        fill={`url(#${fillId})`}
      />
    </svg>
  );
};
