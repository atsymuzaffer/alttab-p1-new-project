// Ortak buton ve buton görünümlü bağlantı. Varyant ve boyut sınıflarını tek yerde toplar.
import Link from "next/link";
import type { ButtonHTMLAttributes, ComponentProps, ReactNode } from "react";
import { Icon, type IconName } from "./Icon";

type Variant = "primary" | "secondary" | "ghost" | "danger" | "success";
type Size = "sm" | "md";

interface StyleProps {
  variant?: Variant;
  size?: Size;
  icon?: IconName;
  iconOnly?: boolean;
}

export function buttonClass({
  variant = "primary",
  size = "md",
  iconOnly = false,
  className,
}: StyleProps & { className?: string } = {}): string {
  return [
    "btn",
    `btn-${variant}`,
    `btn-${size}`,
    iconOnly && "btn-icon",
    className,
  ]
    .filter(Boolean)
    .join(" ");
}

function Content({ icon, children }: { icon?: IconName; children: ReactNode }) {
  return (
    <>
      {icon && <Icon name={icon} size={16} />}
      {children}
    </>
  );
}

export function Button({
  variant,
  size,
  icon,
  iconOnly,
  className,
  children,
  type = "submit",
  ...props
}: StyleProps & ButtonHTMLAttributes<HTMLButtonElement>) {
  return (
    <button
      type={type}
      className={buttonClass({ variant, size, iconOnly, className })}
      {...props}
    >
      <Content icon={icon}>{children}</Content>
    </button>
  );
}

export function ButtonLink({
  variant,
  size,
  icon,
  iconOnly,
  className,
  children,
  ...props
}: StyleProps & ComponentProps<typeof Link>) {
  return (
    <Link
      className={buttonClass({ variant, size, iconOnly, className })}
      {...props}
    >
      <Content icon={icon}>{children}</Content>
    </Link>
  );
}
