import Link from "next/link";
import type { AnchorHTMLAttributes, ButtonHTMLAttributes, ReactNode } from "react";

type Variant = "primary" | "secondary" | "ghost";
type Size = "sm" | "md" | "lg";

const baseClasses =
  "inline-flex items-center justify-center gap-2 font-mono uppercase tracking-[0.08em] rounded-[2px] transition-all duration-200 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#F15B36] disabled:opacity-50 disabled:pointer-events-none cursor-pointer";

const variantClasses: Record<Variant, string> = {
  primary:
    "bg-[#F15B36] text-[#111111] font-medium hover:bg-[#F1EEE7] hover:text-[#111111]",
  secondary:
    "border border-[#F1EEE7]/80 bg-transparent text-[#F1EEE7] hover:bg-[#F1EEE7] hover:text-[#111111]",
  ghost:
    "bg-transparent text-[#F1EEE7] hover:text-[#F15B36]",
};

const sizeClasses: Record<Size, string> = {
  sm: "px-4 py-2 text-[11px]",
  md: "px-6 py-3 text-[12px]",
  lg: "px-7 py-3.5 text-[13px]",
};

interface CommonProps {
  variant?: Variant;
  size?: Size;
  className?: string;
  children: ReactNode;
}

type LinkButtonProps = CommonProps & {
  href: string;
  external?: boolean;
} & Omit<AnchorHTMLAttributes<HTMLAnchorElement>, "href">;

type ActionButtonProps = CommonProps & {
  href?: never;
} & ButtonHTMLAttributes<HTMLButtonElement>;

export function Button(props: LinkButtonProps | ActionButtonProps) {
  const {
    variant = "primary",
    size = "md",
    className = "",
    children,
    ...rest
  } = props;

  const classes = `${baseClasses} ${variantClasses[variant]} ${sizeClasses[size]} ${className}`;

  if ("href" in props && props.href) {
    const { href, external, ...anchorProps } = rest as Omit<
      LinkButtonProps,
      keyof CommonProps
    > & { href: string; external?: boolean };
    if (external) {
      return (
        <a
          href={href}
          target="_blank"
          rel="noopener noreferrer"
          className={classes}
          {...anchorProps}
        >
          {children}
        </a>
      );
    }
    return (
      <Link href={href} className={classes} {...anchorProps}>
        {children}
      </Link>
    );
  }

  return (
    <button
      className={classes}
      {...(rest as ButtonHTMLAttributes<HTMLButtonElement>)}
    >
      {children}
    </button>
  );
}
