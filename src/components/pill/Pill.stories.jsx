import { Pill } from "./Pill";

export default {
    title: "Components/Pill",
    component: Pill,
    args: {
        label: "Figma",
        variant: "subtle",
        size: "md",
        interactive: false,
    },
    argTypes: {
        label: { control: "text" },
        variant: {
            control: "select",
            options: ["subtle", "outline", "solid"],
        },
        size: {
            control: "select",
            options: ["sm", "md", "lg"],
        },
        interactive: { control: "boolean" },
        icon: { control: false },
        onClick: { action: "clicked" },
    },
};

export const LightTheme = {
    decorators: [
        (Story) => (
            <div data-theme="light" className="bg-page text-body p-8 rounded-(--radius-card)">
                <Story />
            </div>
        ),
    ],
};

export const DarkTheme = {
    decorators: [
        (Story) => (
            <div data-theme="dark" className="bg-page text-body p-8 rounded-(--radius-card)">
                <Story />
            </div>
        ),
    ],
};

export const GroupLightAndDark = {
    render: (args) => {
        const items = [
            "React",
            "Angular",
            "TypeScript",
            "Tailwind v4",
            "NgRx Signal Store",
            "Storybook",
            "Micro-Frontends",
            "Figma",
        ];

        const renderPanel = (theme) => (
            <div
                data-theme={theme}
                className="bg-surface text-body border border-border rounded-(--radius-card) p-6 shadow-sm"
            >
                <p className="text-xs font-semibold uppercase tracking-(--tracking-widest) text-muted mb-4">
                    {theme === "dark" ? "Dark Theme" : "Light Theme"}
                </p>
                <div className="flex flex-wrap gap-3">
                    {items.map((item) => (
                        <Pill key={item} {...args} label={item} />
                    ))}
                </div>
            </div>
        );

        return (
            <div className="grid gap-6 md:grid-cols-2">
                {renderPanel("light")}
                {renderPanel("dark")}
            </div>
        );
    },
};