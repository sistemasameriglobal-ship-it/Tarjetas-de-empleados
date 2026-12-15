import React, { useEffect, useRef, useState } from 'react';

interface ScaledPreviewFrameProps {
  nativeWidth: number;
  nativeHeight: number;
  maxWidth?: number;
  children: React.ReactNode;
}

export const ScaledPreviewFrame: React.FC<ScaledPreviewFrameProps> = ({
  nativeWidth,
  nativeHeight,
  maxWidth,
  children,
}) => {
  const wrapperRef = useRef<HTMLDivElement>(null);
  const [scale, setScale] = useState(0.3);

  useEffect(() => {
    const el = wrapperRef.current;
    if (!el) return;

    const update = () => {
      const availWidth = el.clientWidth;
      if (availWidth <= 0) return;
      const targetWidth = maxWidth ? Math.min(availWidth, maxWidth) : availWidth;
      setScale(targetWidth / nativeWidth);
    };

    update();
    const observer = new ResizeObserver(update);
    observer.observe(el);
    return () => observer.disconnect();
  }, [nativeWidth, maxWidth]);

  const scaledWidth = Math.round(nativeWidth * scale);
  const scaledHeight = Math.round(nativeHeight * scale);

  return (
    <div ref={wrapperRef} className="w-full flex justify-center">
      <div
        className="relative overflow-hidden rounded-xl border border-slate-800/90 bg-black shadow-2xl"
        style={{
          width: scaledWidth,
          height: scaledHeight,
        }}
      >
        <div
          style={{
            width: nativeWidth,
            height: nativeHeight,
            transform: `scale(${scale})`,
            transformOrigin: 'top left',
          }}
        >
          {children}
        </div>
      </div>
    </div>
  );
};
