import Link from "next/link";

interface ButtonProps {
  children: React.ReactNode;
  href?: string;
  variant?: "primary" | "outline" | "dark";
  arrow?: "topRight" | "down" | "right" | "none";
  className?: string;
  type?: "button" | "submit";
  onClick?: () => void;
  fullWidth?: boolean;
}

export default function Button({
  children,
  href,
  variant = "primary",
  arrow = "none",
  className = "",
  type = "button",
  onClick,
  fullWidth = false,
}: ButtonProps) {
  const arrowChar =
    arrow === "topRight"
      ? " ↗"
      : arrow === "down"
        ? " ↓"
        : arrow === "right"
          ? " →"
          : "";

  const baseStyles =
    "inline-flex items-center justify-center gap-1 font-body text-[13px] uppercase tracking-[0.12em] px-7 py-3.5 rounded transition-all duration-300 ease-out cursor-pointer font-medium";

  const variantStyles = {
    primary:
      "bg-accent text-text-primary hover:bg-accent-hover hover:scale-[1.02]",
    outline:
      "bg-transparent border border-text-primary/30 text-text-primary hover:border-accent hover:text-accent",
    dark: "bg-bg-dark text-text-primary hover:bg-accent hover:scale-[1.02]",
  };

  const widthStyle = fullWidth ? "w-full" : "";

  const combinedClass = `${baseStyles} ${variantStyles[variant]} ${widthStyle} ${className}`;

  if (href) {
    return (
      <Link href={href} className={combinedClass}>
        {children}
        {arrowChar && <span>{arrowChar}</span>}
      </Link>
    );
  }

  return (
    <button type={type} onClick={onClick} className={combinedClass}>
      {children}
      {arrowChar && <span>{arrowChar}</span>}
    </button>
  );
}
