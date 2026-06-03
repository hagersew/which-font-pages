import { storeLinks, type StoreLink } from '@/content/landing';
import { cn } from '@/lib/cn';
import Image from 'next/image';

type Size = 'sm' | 'md';
type Variant = 'default' | 'light';

const sizeConfig: Record<
  Size,
  Record<StoreLink['id'], { height: number; width: number }>
> = {
  sm: {
    chrome: { height: 36, width: 128 },
    firefox: { height: 36, width: 103 },
  },
  md: {
    chrome: { height: 48, width: 170 },
    firefox: { height: 48, width: 138 },
  },
};

const linkVariantClasses: Record<Variant, string> = {
  default: cn(
    'cursor-pointer rounded-lg p-1.5',
    'ring-1 ring-border-subtle bg-surface-muted/60',
    'transition-all duration-200 ease-out',
    'hover:scale-[1.04] hover:bg-hover hover:ring-brand-500/35 hover:shadow-md hover:shadow-brand-600/10',
    'active:scale-[0.98] active:shadow-sm',
  ),
  light: cn(
    'cursor-pointer rounded-lg p-1.5',
    'ring-1 ring-white/20 bg-white/5',
    'transition-all duration-200 ease-out',
    'hover:scale-[1.04] hover:bg-white/15 hover:ring-white/45 hover:shadow-lg hover:shadow-black/25',
    'active:scale-[0.98] active:shadow-md',
  ),
};

type StoreBadgeLinksProps = {
  size?: Size;
  variant?: Variant;
  className?: string;
};

export function StoreBadgeLinks({
  size = 'md',
  variant = 'default',
  className,
}: StoreBadgeLinksProps) {
  return (
    <div className={cn('flex flex-wrap items-center gap-3', className)}>
      {storeLinks.map((store) => {
        const dimensions = sizeConfig[size][store.id];
        const src =
          variant === 'light' && store.badgeSrcLight
            ? store.badgeSrcLight
            : store.badgeSrc;

        return (
          <a
            key={store.id}
            href={store.href}
            target="_blank"
            rel="noopener noreferrer"
            title={store.label}
            className={cn(
              'inline-flex shrink-0',
              linkVariantClasses[variant],
              'focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-500 focus-visible:ring-offset-2 focus-visible:ring-offset-background',
            )}
            aria-label={store.alt}
          >
            <Image
              src={src}
              alt={store.alt}
              width={dimensions.width}
              height={dimensions.height}
              className="h-auto w-auto"
              style={{
                width: dimensions.width,
                height: dimensions.height,
              }}
            />
          </a>
        );
      })}
    </div>
  );
}
