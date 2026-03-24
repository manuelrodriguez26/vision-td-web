import type { ButtonHTMLAttributes, ReactNode } from "react";

type ButtonVariant = "primary" | "secondary" | "ghost";

type ButtonProps = ButtonHTMLAttributes<HTMLButtonElement> & {
  variant?: ButtonVariant;
  startIcon?: ReactNode;
};

const variantStyles: Record<ButtonVariant, string> = {
  primary:
    "bg-emerald-400 text-slate-950 shadow-[0_16px_40px_rgba(16,185,129,0.25)] hover:bg-emerald-300",
  secondary:
    "border border-white/10 bg-white/5 text-slate-100 hover:bg-white/10",
  ghost: "bg-transparent text-slate-300 hover:bg-white/5 hover:text-slate-100",
};

export function Button({
  className = "",
  variant = "primary",
  startIcon,
  children,
  ...props
}: ButtonProps) {
  return (
    <button
      className={[
        "inline-flex items-center justify-center gap-2 rounded-2xl px-4 py-3 text-sm font-semibold transition focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-emerald-300/70 focus-visible:ring-offset-2 focus-visible:ring-offset-slate-950 disabled:pointer-events-none disabled:opacity-60",
        variantStyles[variant],
        className,
      ].join(" ")}
      {...props}
    >
      {startIcon}
      {children as ReactNode}
    </button>
  );
}
