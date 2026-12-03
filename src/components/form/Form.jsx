import { useState } from "react";
import { FormField } from "../form-field/FormField";
import { Button } from "../button/Button";

const DEFAULT_FIELDS = [
    {
        name: "name",
        type: "text",
        placeholder: "Your Name",
        required: true,
        colSpan: 1,
    },
    {
        name: "email",
        type: "email",
        placeholder: "Your Email",
        required: true,
        colSpan: 1,
    },
    {
        name: "subject",
        type: "text",
        placeholder: "Subject",
        required: true,
        colSpan: 2,
    },
    {
        name: "message",
        type: "textarea",
        placeholder: "Your Message",
        rows: 6,
        required: true,
        colSpan: 2,
    },
];

export function Form({
    title = "",
    subtitle = "",
    fields = DEFAULT_FIELDS,
    initialValues = {},
    showLabels = false,
    submitLabel = "Send Message",
    submitVariant = "primary",
    submitAlign = "center", // "left" | "center" | "right" | "full"
    secondaryAction = null,  // Optional { label, variant, onClick }
    isSubmitting = false,
    successMessage = "",
    resetOnSuccess = true,
    validate,
    onSubmit,
    className = "",
}) {
    const buildInitialState = () =>
        fields.reduce((acc, field) => {
            acc[field.name] = initialValues[field.name] ?? field.defaultValue ?? "";
            return acc;
        }, {});

    const [values, setValues] = useState(buildInitialState);
    const [errors, setErrors] = useState({});
    const [submittedNotice, setSubmittedNotice] = useState("");

    const runValidation = (currentValues) => {
        const nextErrors = {};

        for (const field of fields) {
            const raw = currentValues[field.name];
            const trimmed = typeof raw === "string" ? raw.trim() : raw;

            if (field.required && !trimmed) {
                nextErrors[field.name] =
                    field.requiredMessage || `${field.label || field.placeholder || field.name} is required.`;
                continue;
            }

            if (field.type === "email" && trimmed) {
                const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
                if (!emailRegex.test(trimmed)) {
                    nextErrors[field.name] = "Please enter a valid email address.";
                }
            }
        }

        if (typeof validate === "function") {
            Object.assign(nextErrors, validate(currentValues) || {});
        }

        return nextErrors;
    };

    const handleChange = (name) => (event) => {
        const nextValue = event.target.value;
        setValues((prev) => ({ ...prev, [name]: nextValue }));
        if (errors[name]) {
            setErrors((prev) => {
                const copy = { ...prev };
                delete copy[name];
                return copy;
            });
        }
        if (submittedNotice) {
            setSubmittedNotice("");
        }
    };

    const handleSubmit = async (event) => {
        event.preventDefault();
        const validationErrors = runValidation(values);

        if (Object.keys(validationErrors).length > 0) {
            setErrors(validationErrors);
            return;
        }

        setErrors({});
        if (onSubmit) {
            await onSubmit(values);
        }

        if (successMessage) {
            setSubmittedNotice(successMessage);
        }

        if (resetOnSuccess) {
            setValues(buildInitialState());
        }
    };

    const alignClasses = {
        left: "justify-start",
        center: "justify-center",
        right: "justify-end",
        full: "justify-stretch",
    };

    return (
        <form
            noValidate
            onSubmit={handleSubmit}
            className={[
                "rounded-[var(--radius-card)] border border-[var(--color-border)] bg-[var(--color-surface)] p-6 shadow-[var(--shadow-md)] sm:p-8 lg:p-10",
                "transition-colors duration-[var(--duration-fast)] ease-[var(--ease-standard)]",
                className,
            ]
                .filter(Boolean)
                .join(" ")}
        >
            {(title || subtitle) && (
                <div className="mb-6 space-y-1.5">
                    {title && (
                        <h3 className="font-[var(--font-heading)] text-xl font-bold text-[var(--color-heading)]">
                            {title}
                        </h3>
                    )}
                    {subtitle && (
                        <p className="text-sm text-[var(--color-muted)]">{subtitle}</p>
                    )}
                </div>
            )}

            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 sm:gap-5">
                {fields.map((field) => {
                    const {
                        colSpan = 2,
                        requiredMessage,
                        defaultValue,
                        ...fieldProps
                    } = field;

                    return (
                        <FormField
                            key={field.name}
                            {...fieldProps}
                            hideLabel={!showLabels && Boolean(field.label)}
                            value={values[field.name] ?? ""}
                            onChange={handleChange(field.name)}
                            error={errors[field.name]}
                            className={colSpan === 1 ? "sm:col-span-1" : "sm:col-span-2"}
                        />
                    );
                })}
            </div>

            {submittedNotice && (
                <p
                    role="status"
                    className="mt-4 rounded-[var(--radius-md)] border border-[var(--color-primary-border)] bg-[var(--color-primary-soft)] px-4 py-2.5 text-center text-xs font-medium text-[var(--color-primary)]"
                >
                    {submittedNotice}
                </p>
            )}

            <div
                className={[
                    "mt-6 flex flex-wrap items-center gap-3",
                    alignClasses[submitAlign] || alignClasses.center,
                ].join(" ")}
            >
                {secondaryAction && (
                    <Button
                        type="button"
                        variant={secondaryAction.variant || "ghost"}
                        onClick={secondaryAction.onClick}
                    >
                        {secondaryAction.label}
                    </Button>
                )}
                <Button
                    type="submit"
                    variant={submitVariant}
                    loading={isSubmitting}
                    fullWidth={submitAlign === "full"}
                >
                    {submitLabel}
                </Button>
            </div>
        </form>
    );
}

export default Form;