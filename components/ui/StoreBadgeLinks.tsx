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
    'cursor-pointer rounded-lg border-2 border-ink bg-surface p-1.5 shadow-chunky-sm',
    'transition-all duration-150 ease-out',
    'hover:-translate-x-0.5 hover:-translate-y-0.5 hover:shadow-chunky',
    'active:translate-x-0.5 active:translate-y-0.5 active:shadow-none',
  ),
  light: cn(
    'cursor-pointer rounded-lg border-2 border-white/50 bg-white/10 p-1.5',
    'transition-all duration-150 ease-out',
    'hover:-translate-y-0.5 hover:bg-white/20 hover:border-white/70',
    'active:translate-y-0.5 active:bg-white/15',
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
              'focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-500 focus-visible:ring-offset-2 focus-visible:ring-offset-paper',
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
