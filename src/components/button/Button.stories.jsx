import { Button } from "./Button";

export default {
    title: "Components/Button",
    component: Button,
    args: {
        children: "Send Message",
        variant: "primary",
        size: "md",
        shape: "pill",
        disabled: false,
        loading: false,
        fullWidth: false,
    },
    argTypes: {
        variant: {
            control: "select",
            options: ["primary", "secondary", "ghost"],
        },
        size: {
            control: "select",
            options: ["sm", "md", "lg"],
        },
        shape: {
            control: "select",
            options: ["pill", "rounded"],
        },
        disabled: { control: "boolean" },
        loading: { control: "boolean" },
        fullWidth: { control: "boolean" },
        leftIcon: { control: false },
        rightIcon: { control: false },
        onClick: { action: "clicked" },
    },
};

export const Primary = {};

export const Secondary = {
    args: {
        variant: "secondary",
        children: "View Projects",
    },
};

export const Ghost = {
    args: {
        variant: "ghost",
        children: "Download Resume",
    },
};

export const AllVariantsLightAndDark = {
    render: (args) => {
        const renderThemeBox = (theme) => (
            <div
                data-theme={theme}
                className="rounded-[var(--radius-card)] border border-[var(--color-border)] bg-[var(--color-surface)] p-6 space-y-4"
            >
                <p className="text-xs font-semibold uppercase tracking-[var(--tracking-widest)] text-[var(--color-muted)]">
                    {theme === "dark" ? "Dark Theme" : "Light Theme"}
                </p>
                <div className="flex flex-wrap items-center gap-4">
                    <Button {...args} variant="primary">
                        Send Message
                    </Button>
                    <Button {...args} variant="secondary">
                        View Projects
                    </Button>
                    <Button {...args} variant="ghost">
                        Cancel
                    </Button>
                </div>
            </div>
        );

        return (
            <div className="grid gap-6 md:grid-cols-2">
                {renderThemeBox("light")}
                {renderThemeBox("dark")}
            </div>
        );
    },
};