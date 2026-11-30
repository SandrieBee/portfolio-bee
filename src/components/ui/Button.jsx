import { cn } from "../../utils/cn";

const base =
  "inline-flex items-center justify-center gap-2 whitespace-nowrap rounded-ui font-medium transition-colors duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent focus-visible:ring-offset-2 focus-visible:ring-offset-canvas disabled:pointer-events-none disabled:opacity-50";

const variants = {
  primary: "bg-accent text-on-accent hover:bg-accent-dark",
  secondary:
    "border border-line text-ink hover:border-muted/60 hover:bg-surface",
  ghost: "text-accent hover:bg-accent-soft/30",
};

const sizes = {
  md: "px-4 py-2.5 text-small",
  lg: "px-5 py-3 text-body",
};

export default function Button({
  as: Component = "button",
  variant = "primary",
  size = "md",
  className,
  children,
  ...props
}) {
  return (
    <Component
      className={cn(base, variants[variant], sizes[size], className)}
      {...props}
    >
      {children}
    </Component>
  );
}