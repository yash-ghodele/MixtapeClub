import Link from "next/link";
import type { AnchorHTMLAttributes, ButtonHTMLAttributes, ReactNode } from "react";

type Variant = "primary" | "secondary" | "outline-accent" | "ghost";
type Size = "sm" | "md" | "lg";

const baseClasses =
  "inline-flex items-center justify-center gap-2 font-mono uppercase tracking-[0.08em] rounded-[2px] transition-all duration-200 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#F15B36] active:scale-[0.99] disabled:opacity-50 disabled:pointer-events-none cursor-pointer whitespace-nowrap";

const variantClasses: Record<Variant, string> = {
  primary:
    "bg-[#F15B36] text-[#0B0B0A] font-medium shadow-[0_0_0_1px_rgba(241,91,54,0.4)] hover:bg-[#F2EDE2] hover:text-[#0B0B0A] hover:shadow-[0_0_24px_rgba(241,91,54,0.22)]",
  secondary:
    "border border-[#F2EDE2]/35 bg-[#141413]/70 text-[#F2EDE2] hover:border-[#F2EDE2] hover:bg-[#F2EDE2] hover:text-[#0B0B0A]",
  "outline-accent":
    "border border-[#F15B36]/60 bg-[#F15B36]/10 text-[#F15B36] hover:bg-[#F15B36] hover:text-[#0B0B0A]",
  ghost:
    "bg-transparent text-[#F2EDE2] hover:text-[#F15B36]",
};

const sizeClasses: Record<Size, string> = {
  sm: "px-4 py-2 text-[11px] min-h-9",
  md: "px-5 py-3 text-[12px] min-h-11",
  lg: "px-7 py-3.5 text-[12px] min-h-12 sm:text-[13px]",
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
