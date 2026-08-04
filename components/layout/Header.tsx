'use client';

import { PrimaryButton } from '@/components/ui/PrimaryButton';
import { ThemeToggle } from '@/components/ui/ThemeToggle';
import { CHROME_STORE_URL, navLinks } from '@/content/landing';
import { cn } from '@/lib/cn';
import Image from 'next/image';
import Link from 'next/link';
import { useEffect, useState } from 'react';
import { FiMenu, FiX } from 'react-icons/fi';

const navLinkClasses = cn(
  'text-sm font-medium text-ink/70 transition-colors hover:text-ink',
  'decoration-accent-coral decoration-2 underline-offset-4 hover:underline',
);

export function Header() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  return (
    <header
      className={cn(
        'fixed inset-x-0 top-0 z-50 transition-all duration-300',
        scrolled
          ? 'border-b-2 border-ink/10 bg-paper/80 backdrop-blur-xl'
          : 'bg-transparent',
      )}
    >
      <div className="mx-auto flex max-w-7xl items-center justify-between px-4 py-4 md:px-6">
        <Link href="/" className="flex items-center gap-2.5">
          <span className="relative inline-flex">
            <Image
              src="/logo.png"
              alt="Which Font?"
              width={36}
              height={36}
              className="rounded-lg border-2 border-ink shadow-chunky-sm"
            />
            <span
              aria-hidden
              className="absolute -right-1.5 -top-1.5 size-3 rounded-full border-2 border-ink bg-accent-coral"
            />
          </span>
          <span className="font-display text-lg font-bold tracking-tight text-ink">
            Which Font?
          </span>
        </Link>

        <nav className="hidden items-center gap-8 md:flex">
          {navLinks.map((link) => (
            <a key={link.href} href={link.href} className={navLinkClasses}>
              {link.label}
            </a>
          ))}
        </nav>

        <div className="hidden items-center gap-3 md:flex">
          {/* <ThemeToggle /> */}
          <PrimaryButton
            href={CHROME_STORE_URL}
            target="_blank"
            rel="noopener noreferrer"
            variant="primary"
            className="px-4 py-2"
          >
            Add to Chrome
          </PrimaryButton>
        </div>

        <div className="flex items-center gap-2 md:hidden">
          {/* <ThemeToggle /> */}
          <button
            type="button"
            className="rounded-lg border-2 border-ink bg-surface p-2 text-ink shadow-chunky-sm transition-all hover:-translate-y-0.5 hover:shadow-chunky active:translate-y-0.5 active:shadow-none"
            onClick={() => setMobileOpen(!mobileOpen)}
            aria-label={mobileOpen ? 'Close menu' : 'Open menu'}
          >
            {mobileOpen ? <FiX size={20} /> : <FiMenu size={20} />}
          </button>
        </div>
      </div>

      {mobileOpen && (
        <div className="border-t-2 border-ink/10 bg-paper/95 px-4 py-4 backdrop-blur-xl md:hidden">
          <nav className="flex flex-col gap-3">
            {navLinks.map((link) => (
              <a
                key={link.href}
                href={link.href}
                className="py-2 text-sm font-medium text-ink/70 hover:text-ink"
                onClick={() => setMobileOpen(false)}
              >
                {link.label}
              </a>
            ))}
            <PrimaryButton
              href={CHROME_STORE_URL}
              target="_blank"
              rel="noopener noreferrer"
              variant="primary"
              className="mt-3 w-full"
            >
              Add to Chrome
            </PrimaryButton>
          </nav>
        </div>
      )}
    </header>
  );
}
