export function Pill({
    label,
    icon = null,
    variant = "subtle", // "subtle" | "outline" | "solid"
    size = "md",      // "sm" | "md" | "lg"
    interactive = false,
    onClick,
    className = "",
}) {
    const sizeClasses = {
        sm: "px-3 py-1 text-xs",
        md: "px-5 py-2.5 text-sm",
        lg: "px-6 py-3 text-base",
    };

    // Green border driven by --color-primary-border in both light and dark themes
    const variantClasses = {
        subtle: [
            "bg-surface text-heading border-primary-border",
            interactive || onClick
                ? "hover:bg-primary-soft hover:border-primary hover:text-primary"
                : "",
        ].join(" "),
        outline: [
            "bg-transparent text-heading border-primary-border",
            interactive || onClick
                ? "hover:bg-primary-soft hover:border-primary hover:text-primary"
                : "",
        ].join(" "),
        solid: [
            "bg-primary text-on-primary border-primary-border",
            interactive || onClick ? "hover:bg-primary-hover" : "",
        ].join(" "),
    };

    const Component = interactive || onClick ? "button" : "span";

    return (
        <Component
            type={Component === "button" ? "button" : undefined}
            onClick={onClick}
            className={[
                "inline-flex items-center justify-center gap-2 rounded-(--radius-pill) border",
                "font-body font-medium leading-none tracking-normal select-none",
                "transition-colors duration-(--duration-fast) ease-(--ease-standard)",
                interactive || onClick ? "cursor-pointer" : "",
                sizeClasses[size] || sizeClasses.md,
                variantClasses[variant] || variantClasses.subtle,
                className,
            ]
                .filter(Boolean)
                .join(" ")}
        >
            {icon && <span className="shrink-0 inline-flex items-center">{icon}</span>}
            <span>{label}</span>
        </Component>
    );
}

export default Pill;