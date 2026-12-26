import type { ImgHTMLAttributes } from 'react';

export const OFFICIAL_LOGO_URL = '/assets/logo-oficial.png';

interface BrandLogoMarkProps extends Omit<ImgHTMLAttributes<HTMLImageElement>, 'src'> {
  size?: number;
  animateStrokes?: boolean;
  variant?: 'dark' | 'watermark';
}

/**
 * Official Alex Guébs transparent PNG logo (538×800 intrinsic ratio).
 * Rendered with zero background, zero enclosing box, preserving full alpha transparency.
 */
export function BrandLogoMark({
  size = 48,
  animateStrokes: _animateStrokes = false,
  variant = 'dark',
  className = '',
  style,
  alt = 'Logo Alex Guébs Corretor de Imóveis',
  ...props
}: BrandLogoMarkProps) {
  const isWatermark = variant === 'watermark';
  const width = Math.round((size * 538) / 800);

  return (
    <img
      src={OFFICIAL_LOGO_URL}
      alt={alt}
      width={width}
      height={size}
      draggable={false}
      decoding="async"
      style={{ height: `${size}px`, width: 'auto', ...style }}
      className={`bg-transparent object-contain select-none ${
        isWatermark
          ? 'drop-shadow-[0_2px_12px_rgba(0,0,0,0.48)]'
          : 'drop-shadow-[0_1px_2px_rgba(15,31,58,0.22)]'
      } ${className}`}
      {...props}
    />
  );
}

interface PhotoWatermarkProps {
  size?: 'sm' | 'md' | 'lg';
  className?: string;
}

/**
 * Exclusive centered watermark using ONLY the official transparent Alex Guébs PNG logo.
 */
export function PhotoWatermark({ size = 'md', className = '' }: PhotoWatermarkProps) {
  const sizeClass =
    size === 'sm'
      ? 'w-[42%] max-w-[82px] min-w-[44px] opacity-65'
      : size === 'lg'
        ? 'w-[28%] max-w-[210px] min-w-[120px] opacity-72'
        : 'w-[34%] max-w-[140px] min-w-[78px] opacity-68';

  return (
    <div
      aria-hidden="true"
      className={`pointer-events-none select-none absolute inset-0 z-10 flex items-center justify-center bg-transparent ${className}`}
    >
      <img
        src={OFFICIAL_LOGO_URL}
        alt=""
        width={538}
        height={800}
        draggable={false}
        decoding="async"
        className={`${sizeClass} h-auto max-h-[68%] object-contain bg-transparent drop-shadow-[0_2px_12px_rgba(0,0,0,0.48)]`}
      />
    </div>
  );
}
