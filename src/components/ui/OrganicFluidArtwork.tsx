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
  const [x, y, radius] = palette.light;
  const [shadow, mid, glow, warmth] = palette.lobes;
  const flip = seedOffset % 2 !== 0;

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
        viewBox="0 0 100 100"
        preserveAspectRatio="none"
        aria-hidden="true"
        className="block h-full w-full motion-safe:transition-transform motion-safe:duration-500 motion-safe:group-hover:scale-[1.035]"
      >
        <defs>
          <radialGradient id={uid} cx={x / 100} cy={y / 100} r="85%">
            <stop stopColor={glow} />
            <stop offset=".52" stopColor={shadow} />
            <stop offset="1" stopColor={palette.deep} />
          </radialGradient>
          {palette.layers.map((path, i) => (
            <radialGradient
              key={path}
              id={`${uid}-${i}`}
              gradientUnits="userSpaceOnUse"
              cx={x + (i - 1) * 18 + seedOffset % 15}
              cy={y + (i - 1) * 14}
              r={radius + i * 6}
            >
              <stop stopColor={i === 1 ? palette.highlight : warmth} />
              <stop offset=".28" stopColor={i === 1 ? glow : mid} />
              <stop offset=".66" stopColor={i === 1 ? mid : shadow} />
              <stop offset="1" stopColor={i === 1 ? palette.base : palette.deep} />
            </radialGradient>
          ))}
        </defs>
        <g transform={flip ? 'translate(100 0) scale(-1 1)' : undefined}>
          <rect width="100" height="100" fill={`url(#${uid})`} />
          {palette.layers.map((path, i) => (
            <path key={path} d={path} fill={`url(#${uid}-${i})`} stroke={palette.rim} strokeWidth=".24" />
          ))}
        </g>
      </svg>

      {scrim === 'bottom' && (
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0"
          style={{
            background:
              'linear-gradient(to top, rgba(8,8,12,0.85) 0%, rgba(8,8,12,0.58) 42%, rgba(8,8,12,0) 72%)',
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
