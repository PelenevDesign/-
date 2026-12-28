import { useId } from 'react';
import { resolveFluidPalette } from '../../config/artPalettes';
import { cn } from '../../utils';

interface OrganicFluidArtworkProps {
  /** Идентификатор категории или материала для подбора палитры и геометрии */
  paletteKey: string;
  /** Сдвиг рисунка, чтобы обложка урока отличалась от карточки своей категории */
  seedOffset?: number;
  /** Пропорция контейнера */
  aspect?: 'square' | 'video' | 'wide';
  /** Показывать мягкую нижнюю тень для размещения белого текста на карточке категории */
  scrim?: 'none' | 'bottom' | 'center';
  className?: string;
  children?: React.ReactNode;
}

/**
 * Многослойная органическая обложка с эффектом жидких объёмных форм.
 * Объединяет:
 * 1) глубокую атмосферную основу,
 * 2) размытые органические пигментные доли (feGaussianBlur),
 * 3) скульптурные полупрозрачные ленты складок со световой кромкой,
 * 4) тонкое плёночное зерно (feTurbulence) против бандинга градиентов.
 */
export function OrganicFluidArtwork({
  paletteKey,
  seedOffset = 0,
  aspect = 'video',
  scrim = 'none',
  className,
  children,
}: OrganicFluidArtworkProps) {
  const rawId = useId();
  const uid = rawId.replace(/[^a-zA-Z0-9_-]/g, '');
  const palette = resolveFluidPalette(paletteKey);
  const seed = palette.foldSeed + seedOffset;
  const isSquare = aspect === 'square';
  const w = isSquare ? 600 : 800;
  const h = isSquare ? 600 : 450;

  // Вариации координат складок на основе seed, чтобы соседние обложки не клонировали друг друга
  const shiftX = ((seed * 37) % 140) - 70;
  const shiftY = ((seed * 53) % 90) - 45;
  const flip = seed % 2 === 0 ? 1 : -1;

  const transform =
    flip === -1
      ? `translate(${w}, 0) scale(-1, 1)`
      : undefined;

  return (
    <div
      className={cn(
        'relative overflow-hidden select-none',
        aspect === 'square' && 'aspect-square',
        aspect === 'video' && 'aspect-video',
        aspect === 'wide' && 'aspect-[21/9]',
        className
      )}
      style={{ backgroundColor: palette.deep }}
    >
      <svg
        viewBox={`0 0 ${w} ${h}`}
        preserveAspectRatio="xMidYMid slice"
        aria-hidden="true"
        className="h-full w-full block transition-transform duration-500 ease-out will-change-transform group-hover:scale-[1.035]"
      >
        <defs>
          <radialGradient id={`${uid}-base`} cx="28%" cy="22%" r="92%">
            <stop offset="0%" stopColor={palette.lobes[0]} stopOpacity="0.95" />
            <stop offset="48%" stopColor={palette.base} stopOpacity="1" />
            <stop offset="100%" stopColor={palette.deep} stopOpacity="1" />
          </radialGradient>

          <radialGradient id={`${uid}-lobe1`} cx="50%" cy="50%" r="50%">
            <stop offset="0%" stopColor={palette.lobes[1]} stopOpacity="0.95" />
            <stop offset="62%" stopColor={palette.lobes[0]} stopOpacity="0.55" />
            <stop offset="100%" stopColor={palette.deep} stopOpacity="0" />
          </radialGradient>

          <radialGradient id={`${uid}-lobe2`} cx="45%" cy="45%" r="55%">
            <stop offset="0%" stopColor={palette.lobes[2]} stopOpacity="0.92" />
            <stop offset="55%" stopColor={palette.lobes[1]} stopOpacity="0.5" />
            <stop offset="100%" stopColor={palette.base} stopOpacity="0" />
          </radialGradient>

          <radialGradient id={`${uid}-lobe3`} cx="50%" cy="40%" r="52%">
            <stop offset="0%" stopColor={palette.lobes[3]} stopOpacity="0.88" />
            <stop offset="55%" stopColor={palette.lobes[2]} stopOpacity="0.4" />
            <stop offset="100%" stopColor={palette.lobes[0]} stopOpacity="0" />
          </radialGradient>

          <linearGradient id={`${uid}-ribbon1`} x1="0%" y1="15%" x2="100%" y2="85%">
            <stop offset="0%" stopColor={palette.deep} stopOpacity="0.1" />
            <stop offset="32%" stopColor={palette.lobes[1]} stopOpacity="0.62" />
            <stop offset="62%" stopColor={palette.lobes[3]} stopOpacity="0.52" />
            <stop offset="100%" stopColor={palette.deep} stopOpacity="0.15" />
          </linearGradient>

          <linearGradient id={`${uid}-ribbon2`} x1="15%" y1="0%" x2="90%" y2="100%">
            <stop offset="0%" stopColor={palette.highlight} stopOpacity="0.58" />
            <stop offset="40%" stopColor={palette.lobes[2]} stopOpacity="0.32" />
            <stop offset="78%" stopColor={palette.lobes[0]} stopOpacity="0.14" />
            <stop offset="100%" stopColor={palette.deep} stopOpacity="0.35" />
          </linearGradient>

          <linearGradient id={`${uid}-shadowFold`} x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor={palette.deep} stopOpacity="0.62" />
            <stop offset="55%" stopColor={palette.deep} stopOpacity="0.18" />
            <stop offset="100%" stopColor={palette.deep} stopOpacity="0" />
          </linearGradient>

          <filter id={`${uid}-blurDeep`} x="-35%" y="-35%" width="170%" height="170%">
            <feGaussianBlur stdDeviation={isSquare ? 52 : 48} />
          </filter>

          <filter id={`${uid}-blurMid`} x="-25%" y="-25%" width="150%" height="150%">
            <feGaussianBlur stdDeviation={isSquare ? 22 : 18} />
          </filter>

          <filter id={`${uid}-blurRim`} x="-15%" y="-15%" width="130%" height="130%">
            <feGaussianBlur stdDeviation="4.5" />
          </filter>

          <filter id={`${uid}-grain`}>
            <feTurbulence
              type="fractalNoise"
              baseFrequency="0.78"
              numOctaves="3"
              stitchTiles="stitch"
            />
            <feColorMatrix type="saturate" values="0" />
          </filter>
        </defs>

        <g transform={transform}>
          {/* Layer 1: deep atmospheric wash */}
          <rect width={w} height={h} fill={`url(#${uid}-base)`} />

          {/* Layer 2: blurred volumetric organic color blooms */}
          <g filter={`url(#${uid}-blurDeep)`}>
            <ellipse
              cx={w * 0.24 + shiftX * 0.45}
              cy={h * 0.38 - shiftY * 0.4}
              rx={w * 0.48}
              ry={h * 0.44}
              fill={`url(#${uid}-lobe1)`}
            />
            <ellipse
              cx={w * 0.72 - shiftX * 0.35}
              cy={h * 0.28 + shiftY * 0.55}
              rx={w * 0.44}
              ry={h * 0.46}
              fill={`url(#${uid}-lobe2)`}
            />
            <ellipse
              cx={w * 0.58 + shiftX * 0.3}
              cy={h * 0.74 - shiftY * 0.35}
              rx={w * 0.46}
              ry={h * 0.36}
              fill={`url(#${uid}-lobe3)`}
            />
          </g>

          {/* Layer 3: sculptural liquid wave folds */}
          <path
            d={`M ${-80} ${h * 0.62 + shiftY * 0.3}
                C ${w * 0.18} ${h * 0.18 - shiftY * 0.5},
                  ${w * 0.48} ${h * 0.88 + shiftY * 0.4},
                  ${w + 80} ${h * 0.26 - shiftY * 0.3}
                L ${w + 80} ${h + 80}
                L ${-80} ${h + 80} Z`}
            fill={`url(#${uid}-shadowFold)`}
            filter={`url(#${uid}-blurMid)`}
          />

          <path
            d={`M ${-60} ${h * 0.82 - shiftY * 0.25}
                C ${w * 0.22 + shiftX * 0.3} ${h * 0.24 + shiftY * 0.4},
                  ${w * 0.56 - shiftX * 0.2} ${h * 0.08 - shiftY * 0.25},
                  ${w + 60} ${h * 0.48 + shiftY * 0.35}
                C ${w * 0.74} ${h * 0.76},
                  ${w * 0.38} ${h * 0.66},
                  ${-60} ${h * 1.05} Z`}
            fill={`url(#${uid}-ribbon1)`}
            filter={`url(#${uid}-blurMid)`}
          />

          {/* Layer 4: translucent upper silk fold + rim light highlight */}
          <path
            d={`M ${-60} ${h * 0.32 + shiftY * 0.3}
                C ${w * 0.26} ${h * 0.74 - shiftY * 0.35},
                  ${w * 0.62 + shiftX * 0.25} ${h * 0.14 + shiftY * 0.25},
                  ${w + 60} ${h * 0.36 - shiftY * 0.3}
                L ${w + 60} ${h * 0.62}
                C ${w * 0.64} ${h * 0.42},
                  ${w * 0.28} ${h * 0.94},
                  ${-60} ${h * 0.56} Z`}
            fill={`url(#${uid}-ribbon2)`}
            filter={`url(#${uid}-blurMid)`}
          />

          <path
            d={`M ${-40} ${h * 0.33 + shiftY * 0.3}
                C ${w * 0.26} ${h * 0.75 - shiftY * 0.35},
                  ${w * 0.62 + shiftX * 0.25} ${h * 0.15 + shiftY * 0.25},
                  ${w + 40} ${h * 0.37 - shiftY * 0.3}`}
            fill="none"
            stroke={palette.rim}
            strokeWidth={isSquare ? 5 : 4}
            filter={`url(#${uid}-blurRim)`}
          />

          <path
            d={`M ${-40} ${h * 0.76 - shiftY * 0.2}
                C ${w * 0.28 + shiftX * 0.2} ${h * 0.26 + shiftY * 0.3},
                  ${w * 0.64} ${h * 0.78 - shiftY * 0.2},
                  ${w + 40} ${h * 0.24 + shiftY * 0.25}`}
            fill="none"
            stroke={palette.rim}
            strokeWidth={isSquare ? 3.5 : 2.8}
            strokeOpacity="0.65"
            filter={`url(#${uid}-blurRim)`}
          />

          {/* Layer 5: subtle organic film grain eliminating color banding */}
          <rect
            width={w}
            height={h}
            filter={`url(#${uid}-grain)`}
            opacity="0.06"
            style={{ mixBlendMode: 'overlay' }}
          />
        </g>
      </svg>

      {scrim === 'bottom' && (
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0"
          style={{
            background:
              'linear-gradient(to top, rgba(8,8,12,0.72) 0%, rgba(8,8,12,0.28) 42%, rgba(8,8,12,0) 74%)',
          }}
        />
      )}

      {scrim === 'center' && (
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0"
          style={{
            background:
              'radial-gradient(circle at center, rgba(8,8,12,0.28) 0%, rgba(8,8,12,0.46) 100%)',
          }}
        />
      )}

      {children}
    </div>
  );
}
