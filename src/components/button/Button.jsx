export function Button({
    children,
    variant = "primary", // "primary" | "secondary" | "ghost"
    size = "md",         // "sm" | "md" | "lg"
    shape = "pill",      // "pill" | "rounded"
    type = "button",
    disabled = false,
    loading = false,
    fullWidth = false,
    leftIcon = null,
    rightIcon = null,
    onClick,
    className = "",
    ...rest
}) {
    const sizeClasses = {
        sm: "px-4 py-2 text-xs gap-1.5",
        md: "px-6 py-3 text-sm gap-2",
        lg: "px-8 py-3.5 text-base gap-2.5",
    };

    const shapeClasses = {
        pill: "rounded-[var(--radius-pill)]",
        rounded: "rounded-[var(--radius-md)]",
    };

    const variantClasses = {
        primary: [
            "bg-[var(--color-primary)] text-[var(--color-on-primary)] border border-transparent",
            "shadow-[var(--shadow-accent)]",
            "hover:bg-[var(--color-primary-hover)]",
        ].join(" "),
        secondary: [
            "bg-[var(--color-primary-soft)] text-[var(--color-primary)] border border-[var(--color-primary-border)]",
            "hover:bg-[var(--color-primary)] hover:text-[var(--color-on-primary)] hover:border-[var(--color-primary)]",
        ].join(" "),
        ghost: [
            "bg-transparent text-[var(--color-heading)] border border-[var(--color-border)]",
            "hover:border-[var(--color-primary-border)] hover:bg-[var(--color-primary-soft)] hover:text-[var(--color-primary)]",
        ].join(" "),
    };

    const isDisabled = disabled || loading;

    return (
        <button
            type={type}
            disabled={isDisabled}
            onClick={onClick}
            className={[
                "inline-flex items-center justify-center font-[var(--font-body)] font-semibold tracking-normal select-none",
                "transition-all duration-[var(--duration-fast)] ease-[var(--ease-standard)]",
                "focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--color-primary)]",
                isDisabled ? "cursor-not-allowed opacity-[var(--opacity-disabled)]" : "cursor-pointer",
                fullWidth ? "w-full" : "",
                shapeClasses[shape] || shapeClasses.pill,
                sizeClasses[size] || sizeClasses.md,
                variantClasses[variant] || variantClasses.primary,
                className,
            ]
                .filter(Boolean)
                .join(" ")}
            {...rest}
        >
            {loading && (
                <span
                    aria-hidden="true"
                    className="size-4 animate-spin rounded-full border-2 border-current border-t-transparent"
                />
            )}
            {!loading && leftIcon && <span className="shrink-0 inline-flex">{leftIcon}</span>}
            <span>{children}</span>
            {!loading && rightIcon && <span className="shrink-0 inline-flex">{rightIcon}</span>}
        </button>
    );
}

export default Button;