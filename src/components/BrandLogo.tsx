import type { SVGProps } from 'react';

interface BrandLogoMarkProps extends SVGProps<SVGSVGElement> {
  size?: number;
  animateStrokes?: boolean;
  variant?: 'dark' | 'watermark';
}

/**
 * Exclusive geometric AG architectural monogram inspired by Alex Guebs' official
 * Instagram identity: interlocking navy & champagne-gold architectural strokes,
 * clean wordmark "ALEX GUEBS" and subtle tagline "SEU IMÓVEL, SEU PADRÃO."
 * Completely transparent background with zero enclosing box.
 */
export function BrandLogoMark({
  size = 48,
  animateStrokes = false,
  variant = 'dark',
  className = '',
  ...props
}: BrandLogoMarkProps) {
  const height = Math.round((size * 112) / 120);
  const isWatermark = variant === 'watermark';

  const primaryStroke = isWatermark ? '#FFFFFF' : '#0F1F3A';
  const secondaryStroke = isWatermark ? '#F3DFB4' : '#B8934A';
  const royalFill = isWatermark ? '#FFFFFF' : '#1A3A6B';
  const textPrimary = isWatermark ? '#FFFFFF' : '#0F1F3A';
  const textMuted = isWatermark ? 'rgba(255,255,255,0.88)' : '#526075';

  return (
    <svg
      width={size}
      height={height}
      viewBox="0 0 120 112"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      aria-label="Logo Alex Guebs Corretor de Imóveis"
      className={`bg-transparent overflow-visible ${className}`}
      {...props}
    >
      {/* Architectural A + G geometric monogram */}
      <path
        d="M28 66 L54 14 L68 42"
        stroke={primaryStroke}
        strokeWidth="4.2"
        strokeLinecap="square"
        strokeLinejoin="miter"
        className={animateStrokes ? 'logo-stroke' : undefined}
      />
      <path
        d="M42 46 H74"
        stroke={secondaryStroke}
        strokeWidth="2.8"
        strokeLinecap="square"
        className={animateStrokes ? 'logo-stroke' : undefined}
      />
      {/* Vertical tower / G architectural wing */}
      <path
        d="M62 66 V22 L88 38 V66"
        stroke={royalFill}
        strokeWidth="3.6"
        strokeLinecap="square"
        strokeLinejoin="miter"
        className={animateStrokes ? 'logo-stroke' : undefined}
      />
      <path
        d="M72 52 H92 V66"
        stroke={secondaryStroke}
        strokeWidth="2.6"
        strokeLinecap="square"
        strokeLinejoin="miter"
        className={animateStrokes ? 'logo-stroke' : undefined}
      />
      {/* Horizon ground hairline */}
      <line
        x1="18"
        y1="72"
        x2="102"
        y2="72"
        stroke={secondaryStroke}
        strokeWidth="1.2"
        strokeOpacity={isWatermark ? 0.78 : 0.7}
      />

      {/* Brand Wordmark */}
      <text
        x="60"
        y="89"
        textAnchor="middle"
        fill={textPrimary}
        style={{
          fontFamily: "'Manrope', -apple-system, BlinkMacSystemFont, sans-serif",
          fontWeight: 800,
          fontSize: '12.5px',
          letterSpacing: '0.16em',
        }}
      >
        ALEX GUEBS
      </text>

      {/* Subtle tagline matching IG avatar */}
      <text
        x="60"
        y="101"
        textAnchor="middle"
        fill={textMuted}
        style={{
          fontFamily: "'Manrope', sans-serif",
          fontWeight: 500,
          fontSize: '5.5px',
          letterSpacing: '0.16em',
        }}
      >
        SEU IMÓVEL, SEU PADRÃO
      </text>

      <text
        x="60"
        y="110"
        textAnchor="middle"
        fill={secondaryStroke}
        style={{
          fontFamily: "'Manrope', sans-serif",
          fontWeight: 600,
          fontSize: '5.2px',
          letterSpacing: '0.18em',
        }}
      >
        CRECI 172.286
      </text>
    </svg>
  );
}

interface PhotoWatermarkProps {
  size?: 'sm' | 'md' | 'lg';
  className?: string;
}

/**
 * Centered vector watermark overlay applied directly over property photography.
 */
export function PhotoWatermark({ size = 'md', className = '' }: PhotoWatermarkProps) {
  const pixelSize = size === 'sm' ? 62 : size === 'lg' ? 168 : 108;
  const opacityClass = size === 'sm' ? 'opacity-40' : size === 'lg' ? 'opacity-45' : 'opacity-42';

  return (
    <div
      aria-hidden="true"
      className={`pointer-events-none select-none absolute inset-0 z-10 flex items-center justify-center ${className}`}
    >
      <BrandLogoMark
        variant="watermark"
        size={pixelSize}
        className={`${opacityClass} drop-shadow-[0_2px_14px_rgba(15,31,58,0.55)]`}
      />
    </div>
  );
}
