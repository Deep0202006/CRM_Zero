"use client";

import React from "react";

export type ButtonVariant = "primary" | "secondary" | "outline" | "ghost" | "danger" | "success" | "gradient" | "aurora" | "soft" | "glass";
export type ButtonSize = "sm" | "md" | "lg";

const BASE_STYLES =
  "inline-flex shrink-0 cursor-pointer items-center justify-center whitespace-nowrap rounded-[var(--radius-md)] border text-[13px] font-medium leading-none transition-[background-color,border-color,color,box-shadow,transform] duration-[var(--motion-feedback)] ease-[var(--ease-standard)] active:translate-y-px disabled:pointer-events-none disabled:cursor-not-allowed disabled:opacity-45";

const SIZE_STYLES: Record<ButtonSize, string> = {
  sm: "h-8 gap-1.5 px-3 text-[12px]",
  md: "h-9 gap-2 px-3.5",
  lg: "h-10 gap-2 px-4",
};

const VARIANT_STYLES: Record<Exclude<ButtonVariant, "gradient" | "aurora" | "soft" | "glass">, string> = {
  primary:
    "border-transparent bg-[var(--button-primary)] text-[var(--paper)] hover:bg-[var(--button-primary-hover)]",
  secondary:
    "border-[var(--border-default)] bg-[var(--surface-primary)] text-[var(--text-primary)] hover:border-[var(--border-strong)] hover:bg-[var(--surface-secondary)]",
  outline:
    "border-[var(--border-default)] bg-transparent text-[var(--text-primary)] hover:bg-[var(--surface-secondary)]",
  ghost:
    "border-transparent bg-transparent text-[var(--text-secondary)] hover:bg-[var(--surface-hover)] hover:text-[var(--text-primary)]",
  danger:
    "border-transparent bg-[var(--status-danger)] text-[var(--paper)] hover:brightness-110",
  success:
    "border-transparent bg-[var(--status-success)] text-[var(--paper)] hover:brightness-110",
};

const VIBRANT_VARIANTS = new Set<ButtonVariant>(["gradient", "aurora", "soft", "glass"]);

/** Shared class string so <Button> and <ButtonLink> cannot drift apart. */
export function buttonClasses(variant: ButtonVariant = "primary", size: ButtonSize = "md", className = "") {
  const variantClass = VIBRANT_VARIANTS.has(variant)
    ? `vibrant-button vibrant-button--${variant}`
    : VARIANT_STYLES[variant as keyof typeof VARIANT_STYLES];
  return `${BASE_STYLES} ${SIZE_STYLES[size]} ${variantClass} ${className}`;
}

interface ButtonContentProps {
  isLoading?: boolean;
  icon?: React.ReactNode;
  trailingIcon?: React.ReactNode;
  children?: React.ReactNode;
}

export function ButtonContent({ isLoading, icon, trailingIcon, children }: ButtonContentProps) {
  return (
    <>
      {isLoading ? (
        <span className="h-3.5 w-3.5 animate-spin rounded-full border-2 border-current border-t-transparent" aria-hidden="true" />
      ) : icon ? (
        <span className="grid shrink-0 place-items-center [&_svg]:size-4" aria-hidden="true">{icon}</span>
      ) : null}
      {children}
      {!isLoading && trailingIcon ? <span className="grid shrink-0 place-items-center [&_svg]:size-4" aria-hidden="true">{trailingIcon}</span> : null}
    </>
  );
}

export interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: ButtonVariant;
  size?: ButtonSize;
  isLoading?: boolean;
  icon?: React.ReactNode;
  trailingIcon?: React.ReactNode;
}

export const Button = React.forwardRef<HTMLButtonElement, ButtonProps>(
  (
    {
      children,
      variant = "primary",
      size = "md",
      isLoading = false,
      icon,
      trailingIcon,
      className = "",
      disabled,
      type = "button",
      ...props
    },
    ref
  ) => (
    <button
      ref={ref}
      type={type}
      disabled={disabled || isLoading}
      aria-busy={isLoading || undefined}
      className={buttonClasses(variant, size, className)}
      {...props}
    >
      <ButtonContent isLoading={isLoading} icon={icon} trailingIcon={trailingIcon}>
        {children}
      </ButtonContent>
    </button>
  )
);

Button.displayName = "Button";

export interface ButtonLinkProps extends React.AnchorHTMLAttributes<HTMLAnchorElement> {
  href: string;
  variant?: ButtonVariant;
  size?: ButtonSize;
  icon?: React.ReactNode;
  trailingIcon?: React.ReactNode;
}

/**
 * A link that looks like a button. Renders a single <a> rather than nesting a
 * <button> inside a link, which would be invalid and swallow focus/clicks.
 */
export const ButtonLink = React.forwardRef<HTMLAnchorElement, ButtonLinkProps>(
  ({ href, children, variant = "primary", size = "md", icon, trailingIcon, className = "", ...props }, ref) => (
    <a ref={ref} href={href} className={buttonClasses(variant, size, className)} {...props}>
      <ButtonContent icon={icon} trailingIcon={trailingIcon}>
        {children}
      </ButtonContent>
    </a>
  )
);

ButtonLink.displayName = "ButtonLink";
