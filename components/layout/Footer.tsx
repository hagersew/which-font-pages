import {
  CONTACT_EMAIL,
  HAGERSEW_URL,
  PRIVACY_URL,
  storeLinks,
} from '@/content/landing';
import { StoreBadgeLinks } from '@/components/ui/StoreBadgeLinks';
import Image from 'next/image';
import Link from 'next/link';
import { FiExternalLink } from 'react-icons/fi';

const footerLinks = [
  ...storeLinks.map((store) => ({ label: store.label, href: store.href })),
  { label: "What's New", href: '/whats-new' },
  { label: 'Privacy', href: PRIVACY_URL },
];

export function Footer() {
  return (
    <footer className="border-t-2 border-ink/10 bg-paper py-12">
      <div className="mx-auto max-w-7xl px-4 md:px-6">
        <div className="flex flex-col gap-8 md:flex-row md:items-start md:justify-between">
          <div className="flex flex-col gap-3">
            <Link href="/" className="flex items-center gap-2.5">
              <span className="relative inline-flex">
                <Image
                  src="/logo.png"
                  alt="Which Font?"
                  width={32}
                  height={32}
                  className="rounded-lg border-2 border-ink shadow-chunky-sm"
                />
                <span
                  aria-hidden
                  className="absolute -right-1.5 -top-1.5 size-2.5 rounded-full border-2 border-ink bg-accent-coral"
                />
              </span>
              <span className="font-display font-bold text-ink">
                Which Font?
              </span>
            </Link>
            <p className="max-w-xs text-sm text-ink/60">
              Inspect fonts and typography instantly on any website.
            </p>
            <p className="text-sm text-ink/60">
              Questions or feedback? Say hello at{" "}
              <a
                href={`mailto:${CONTACT_EMAIL}`}
                className="font-medium text-brand-600 underline-offset-2 hover:underline"
              >
                {CONTACT_EMAIL}
              </a>
            </p>
            <StoreBadgeLinks variant="default" size="sm" />
            <a
              href={HAGERSEW_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1 text-sm text-ink/60 transition-colors hover:text-ink"
            >
              Powered by Hagersew
              <FiExternalLink size={14} aria-hidden />
            </a>
          </div>

          <nav className="flex flex-wrap gap-x-8 gap-y-3">
            {footerLinks.map((link) =>
              link.href.startsWith('/') ? (
                <Link
                  key={link.label}
                  href={link.href}
                  className="text-sm text-ink/60 transition-colors hover:text-ink decoration-accent-coral decoration-2 underline-offset-4 hover:underline"
                >
                  {link.label}
                </Link>
              ) : (
                <a
                  key={link.label}
                  href={link.href}
                  target={link.href.startsWith("http") ? "_blank" : undefined}
                  rel={
                    link.href.startsWith("http")
                      ? "noopener noreferrer"
                      : undefined
                  }
                  className="text-sm text-ink/60 transition-colors hover:text-ink decoration-accent-coral decoration-2 underline-offset-4 hover:underline"
                >
                  {link.label}
                </a>
              ),
            )}
          </nav>
        </div>

        <div className="mt-10 border-t-2 border-ink/10 pt-6 text-center text-xs text-ink/50 md:text-left">
          © {new Date().getFullYear()} Which Font? All rights reserved.
        </div>
      </div>
    </footer>
  );
}
