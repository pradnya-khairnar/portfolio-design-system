import { FormField } from "./FormField";

export default {
    title: "Components/FormField",
    component: FormField,
    args: {
        name: "email",
        type: "email",
        label: "",
        hideLabel: false,
        placeholder: "Your Email",
        required: false,
        disabled: false,
        error: "",
        helperText: "",
    },
    argTypes: {
        type: {
            control: "select",
            options: ["text", "email", "tel", "url", "password", "textarea", "select"],
        },
        label: { control: "text" },
        hideLabel: { control: "boolean" },
        placeholder: { control: "text" },
        error: { control: "text" },
        helperText: { control: "text" },
        disabled: { control: "boolean" },
        required: { control: "boolean" },
    },
};

export const TextInput = {
    args: {
        name: "name",
        type: "text",
        placeholder: "Your Name",
    },
};

export const Textarea = {
    args: {
        name: "message",
        type: "textarea",
        placeholder: "Your Message",
        rows: 5,
    },
};

export const WithLabelAndValidation = {
    args: {
        name: "email",
        type: "email",
        label: "Work Email",
        placeholder: "you@company.com",
        required: true,
        error: "Please enter a valid email address.",
    },
};