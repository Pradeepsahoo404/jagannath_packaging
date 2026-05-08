import { cn } from "@/lib/utils";

type Props = {
  children: React.ReactNode;
  className?: string;
  size?: "sm" | "md";
  tone?: "light" | "dark";
};

export function IconBadge({
  children,
  className,
  size = "md",
  tone = "light",
}: Props) {
  const sizes = {
    sm: "h-9 w-9",
    md: "h-10 w-10",
  } as const;

  const tones = {
    light:
      "bg-[#0A2540]/8 text-[--color-accent] ring-1 ring-black/10 shadow-[0_10px_28px_rgba(10,37,64,0.10)]",
    dark:
      "bg-white/10 text-[--color-accent] ring-1 ring-white/15 shadow-[0_12px_36px_rgba(0,0,0,0.25)]",
  } as const;

  return (
    <span
      className={cn(
        "grid place-items-center rounded-full",
        sizes[size],
        tones[tone],
        className,
      )}
    >
      {children}
    </span>
  );
}

