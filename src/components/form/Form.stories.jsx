import { Form } from "./Form";

export default {
    title: "Components/Form",
    component: Form,
    args: {
        title: "",
        subtitle: "",
        showLabels: false,
        submitLabel: "Send Message",
        submitVariant: "primary",
        submitAlign: "center",
        isSubmitting: false,
        successMessage: "Thanks! Your message has been sent.",
    },
    argTypes: {
        submitVariant: {
            control: "select",
            options: ["primary", "secondary", "ghost"],
        },
        submitAlign: {
            control: "select",
            options: ["left", "center", "right", "full"],
        },
        showLabels: { control: "boolean" },
        isSubmitting: { control: "boolean" },
        onSubmit: { action: "submitted" },
    },
};

export const ContactFormDark = {
    decorators: [
        (Story) => (
            <div data-theme="dark" className="bg-[var(--color-page)] p-8">
                <div className="mx-auto max-w-3xl">
                    <Story />
                </div>
            </div>
        ),
    ],
};

export const ContactFormLight = {
    decorators: [
        (Story) => (
            <div data-theme="light" className="bg-[var(--color-page)] p-8">
                <div className="mx-auto max-w-3xl">
                    <Story />
                </div>
            </div>
        ),
    ],
};

export const CustomFieldsWithLabels = {
    args: {
        title: "Project Inquiry",
        subtitle: "Tell me a bit about your timeline and requirements.",
        showLabels: true,
        submitLabel: "Request Quote",
        submitAlign: "right",
        fields: [
            { name: "fullName", label: "Full Name", placeholder: "Jane Doe", required: true, colSpan: 1 },
            { name: "email", label: "Email Address", type: "email", placeholder: "jane@example.com", required: true, colSpan: 1 },
            {
                name: "engagement",
                label: "Engagement Type",
                type: "select",
                placeholder: "Select an option",
                options: ["Full-time Role", "Frontend Architecture Consulting", "Design System Build"],
                colSpan: 2,
            },
            { name: "notes", label: "Project Details", type: "textarea", placeholder: "Share scope, stack, or links...", rows: 4, colSpan: 2 },
        ],
    },
    decorators: [
        (Story) => (
            <div data-theme="dark" className="bg-[var(--color-page)] p-8">
                <div className="mx-auto max-w-3xl">
                    <Story />
                </div>
            </div>
        ),
    ],
};