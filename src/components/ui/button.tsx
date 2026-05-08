import Link from "next/link";
import { cn } from "@/lib/utils";

type BaseProps = {
  variant?: "primary" | "secondary" | "outline" | "ghost";
  size?: "sm" | "md" | "lg";
  className?: string;
  children: React.ReactNode;
};

type ButtonAsButtonProps = BaseProps &
  React.ButtonHTMLAttributes<HTMLButtonElement> & {
    href?: never;
  };

type ButtonAsLinkProps = BaseProps & {
  href: string;
  target?: string;
  rel?: string;
  onClick?: never;
};

export function Button(props: ButtonAsButtonProps | ButtonAsLinkProps) {
  const { variant = "primary", size = "md", className, children } = props;

  const base =
    "inline-flex items-center justify-center gap-2 rounded-full font-semibold transition will-change-transform select-none focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#FF6200] focus-visible:ring-offset-2 focus-visible:ring-offset-[--color-background] disabled:opacity-50 disabled:pointer-events-none active:scale-[0.98]";

  const variants: Record<NonNullable<BaseProps["variant"]>, string> = {
    primary:
      "bg-[#FF6200] text-white shadow-[0_16px_40px_rgba(255,98,0,0.22)] hover:brightness-95 hover:shadow-[0_18px_55px_rgba(255,98,0,0.26)]",
    secondary:
      "bg-[#0A2540] text-white shadow-[0_16px_40px_rgba(10,37,64,0.18)] hover:brightness-95 hover:shadow-[0_18px_55px_rgba(10,37,64,0.22)]",
    outline:
      "bg-transparent text-[--color-foreground] ring-1 ring-black/15 hover:bg-black/5",
    ghost:
      "bg-transparent text-[--color-foreground] hover:bg-black/5",
  };

  const sizes: Record<NonNullable<BaseProps["size"]>, string> = {
    sm: "h-10 px-4 text-sm",
    md: "h-11 px-5 text-sm",
    lg: "h-12 px-6 text-base",
  };

  const motion = "hover:-translate-y-[1px] active:translate-y-0";
  const classes = cn(base, motion, variants[variant], sizes[size], className);

  if ("href" in props) {
    const { href, target, rel } = props as ButtonAsLinkProps;
    return (
      <Link href={href} className={classes} target={target} rel={rel}>
        {children}
      </Link>
    );
  }

  const { type = "button", ...rest } = props;
  return (
    <button type={type} className={classes} {...rest}>
      {children}
    </button>
  );
}

