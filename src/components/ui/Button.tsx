import Link from "next/link";
import type { AnchorHTMLAttributes, ButtonHTMLAttributes, ReactNode } from "react";

type Variant = "primary" | "secondary" | "paper" | "paper-outline" | "ghost";
type Size = "sm" | "md" | "lg";

const baseClasses =
  "inline-flex items-center justify-center gap-2 font-mono uppercase tracking-[0.06em] rounded-[4px] transition-all duration-200 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#F6C83B] active:scale-[0.99] disabled:opacity-50 disabled:pointer-events-none cursor-pointer whitespace-nowrap";

const variantClasses: Record<Variant, string> = {
  primary:
    "bg-[#F6C83B] text-[#15191A] font-medium hover:bg-[#FFF7EE] hover:text-[#15191A]",
  secondary:
    "border border-[#FFF7EE] bg-transparent text-[#FFF7EE] font-medium hover:border-[#F6C83B] hover:text-[#F6C83B]",
  paper:
    "bg-[#15191A] text-[#F6C83B] font-medium hover:bg-[#635E94] hover:text-[#FFF7EE]",
  "paper-outline":
    "border border-[#15191A] bg-transparent text-[#15191A] font-medium hover:bg-[#15191A] hover:text-[#FFF7EE]",
  ghost:
    "bg-transparent text-[#FFF7EE] hover:text-[#F6C83B]",
};

const sizeClasses: Record<Size, string> = {
  sm: "px-4 py-2.5 text-[12px] min-h-10",
  md: "px-5 py-3.5 text-[13px] min-h-11",
  lg: "px-6 py-4 text-[13px] min-h-12 sm:text-[14px]",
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
