import { useId } from "react";

export function FormField({
    id,
    name,
    type = "text", // "text" | "email" | "tel" | "url" | "number" | "password" | "textarea" | "select"
    label = "",
    hideLabel = false,
    placeholder = "",
    value,
    defaultValue,
    onChange,
    onBlur,
    options = [], // For type="select": [{ label, value }] or ["Option A"]
    rows = 5,
    required = false,
    disabled = false,
    error = "",
    helperText = "",
    className = "",
    inputClassName = "",
    ...rest
}) {
    const generatedId = useId();
    const fieldId = id || `${name || "field"}-${generatedId}`;
    const errorId = `${fieldId}-error`;
    const helperId = `${fieldId}-helper`;

    const describedBy = [
        error ? errorId : null,
        helperText ? helperId : null,
    ]
        .filter(Boolean)
        .join(" ") || undefined;

    const baseControlClasses = [
        "w-full rounded-[var(--radius-md)] border bg-[var(--color-page)] px-4 py-3.5",
        "font-[var(--font-body)] text-sm text-[var(--color-heading)] placeholder:text-[var(--color-muted)]",
        "transition-colors duration-[var(--duration-fast)] ease-[var(--ease-standard)]",
        "focus:outline-none focus:border-[var(--color-primary)] focus:ring-2 focus:ring-[var(--color-primary)]/20",
        error
            ? "border-red-500 focus:border-red-500 focus:ring-red-500/20"
            : "border-[var(--color-border)] hover:border-[var(--color-border-strong)]",
        disabled ? "cursor-not-allowed opacity-[var(--opacity-disabled)]" : "",
        inputClassName,
    ]
        .filter(Boolean)
        .join(" ");

    return (
        <div className={["flex flex-col gap-1.5", className].filter(Boolean).join(" ")}>
            {label && (
                <label
                    htmlFor={fieldId}
                    className={
                        hideLabel
                            ? "sr-only"
                            : "font-[var(--font-body)] text-xs font-medium text-[var(--color-heading)]"
                    }
                >
                    {label}
                    {required && <span className="ml-1 text-[var(--color-primary)]">*</span>}
                </label>
            )}

            {type === "textarea" ? (
                <textarea
                    id={fieldId}
                    name={name}
                    rows={rows}
                    placeholder={placeholder}
                    value={value}
                    defaultValue={defaultValue}
                    onChange={onChange}
                    onBlur={onBlur}
                    required={required}
                    disabled={disabled}
                    aria-label={!label ? placeholder || name : undefined}
                    aria-invalid={Boolean(error) || undefined}
                    aria-describedby={describedBy}
                    className={`${baseControlClasses} resize-y`}
                    {...rest}
                />
            ) : type === "select" ? (
                <select
                    id={fieldId}
                    name={name}
                    value={value}
                    defaultValue={defaultValue}
                    onChange={onChange}
                    onBlur={onBlur}
                    required={required}
                    disabled={disabled}
                    aria-label={!label ? placeholder || name : undefined}
                    aria-invalid={Boolean(error) || undefined}
                    aria-describedby={describedBy}
                    className={baseControlClasses}
                    {...rest}
                >
                    {placeholder && (
                        <option value="" disabled>
                            {placeholder}
                        </option>
                    )}
                    {options.map((opt) => {
                        const normalized =
                            typeof opt === "string" ? { label: opt, value: opt } : opt;
                        return (
                            <option key={normalized.value} value={normalized.value}>
                                {normalized.label}
                            </option>
                        );
                    })}
                </select>
            ) : (
                <input
                    id={fieldId}
                    name={name}
                    type={type}
                    placeholder={placeholder}
                    value={value}
                    defaultValue={defaultValue}
                    onChange={onChange}
                    onBlur={onBlur}
                    required={required}
                    disabled={disabled}
                    aria-label={!label ? placeholder || name : undefined}
                    aria-invalid={Boolean(error) || undefined}
                    aria-describedby={describedBy}
                    className={baseControlClasses}
                    {...rest}
                />
            )}

            {error && (
                <p id={errorId} role="alert" className="text-xs font-medium text-red-500">
                    {error}
                </p>
            )}

            {!error && helperText && (
                <p id={helperId} className="text-xs text-[var(--color-muted)]">
                    {helperText}
                </p>
            )}
        </div>
    );
}

export default FormField;