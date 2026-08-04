"use client";

import { cn } from "@/lib/cn";
import { type AnchorHTMLAttributes, type ButtonHTMLAttributes, forwardRef } from "react";

type Variant = "primary" | "secondary" | "ghost";

interface PrimaryButtonBaseProps {
  variant?: Variant;
  className?: string;
  children?: React.ReactNode;
}

interface PrimaryButtonAsButton
  extends PrimaryButtonBaseProps,
    ButtonHTMLAttributes<HTMLButtonElement> {
  href?: undefined;
}

interface PrimaryButtonAsAnchor
  extends PrimaryButtonBaseProps,
    AnchorHTMLAttributes<HTMLAnchorElement> {
  href: string;
}

type PrimaryButtonProps = PrimaryButtonAsButton | PrimaryButtonAsAnchor;

const variants: Record<Variant, string> = {
  primary: "bg-brand-600 text-white",
  secondary: "bg-surface text-ink",
  ghost:
    "border-transparent shadow-none text-ink/70 hover:text-ink hover:bg-surface-muted hover:translate-x-0 hover:translate-y-0 hover:shadow-none active:translate-x-0 active:translate-y-0",
};

const base = cn(
  "inline-flex items-center justify-center gap-2 rounded-xl px-5 py-2.5",
  "text-sm font-semibold",
  "border-2 border-ink shadow-chunky-sm",
  "transition-all duration-150 ease-out",
  "hover:-translate-x-0.5 hover:-translate-y-0.5 hover:shadow-chunky",
  "active:translate-x-0.5 active:translate-y-0.5 active:shadow-none",
  "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-500 focus-visible:ring-offset-2 focus-visible:ring-offset-paper disabled:opacity-50",
);

export const PrimaryButton = forwardRef<
  HTMLButtonElement | HTMLAnchorElement,
  PrimaryButtonProps
>(({ className, variant = "primary", children, ...props }, ref) => {
  if ("href" in props && props.href !== undefined) {
    const { href, ...anchorProps } = props;
    return (
      <a
        ref={ref as React.Ref<HTMLAnchorElement>}
        href={href}
        className={cn(base, variants[variant], className)}
        {...(anchorProps as AnchorHTMLAttributes<HTMLAnchorElement>)}
      >
        {children}
      </a>
    );
  }

  return (
    <button
      ref={ref as React.Ref<HTMLButtonElement>}
      className={cn(base, variants[variant], className)}
      {...(props as ButtonHTMLAttributes<HTMLButtonElement>)}
    >
      {children}
    </button>
  );
});

PrimaryButton.displayName = "PrimaryButton";
