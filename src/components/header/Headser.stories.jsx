import { Header } from "./Header";

export default {
    title: "Components/Header",
    component: Header,
    parameters: {
        layout: "fullscreen",
    },
    args: {
        brandName: "Pradnya",
        brandMark: "P",
        brandHref: "#home",
        activeHref: "#home",
        ctaLabel: "",
        ctaHref: "#contact",
        sticky: false, // false in stories so sticky positioning doesn't float awkwardly inside docs/canvas
        links: [
            { label: "Home", href: "#home" },
            { label: "About", href: "#about" },
            { label: "Skills", href: "#skills" },
            { label: "Experience", href: "#experience" },
            { label: "Projects", href: "#projects" },
            { label: "Contact", href: "#contact" },
        ],
    },
    argTypes: {
        brandName: { control: "text" },
        brandMark: { control: "text" },
        brandHref: { control: "text" },
        activeHref: {
            control: "select",
            options: ["#home", "#about", "#skills", "#experience", "#projects", "#contact"],
        },
        ctaLabel: { control: "text" },
        ctaHref: { control: "text" },
        sticky: { control: "boolean" },
        links: { control: "object" },
        rightSlot: { control: false },
        onNavigate: { action: "navigated" },
    },
};

export const LightTheme = {
    decorators: [
        (Story) => (
            <div data-theme="light" className="min-h-48 bg-[var(--color-page)] text-[var(--color-body)]">
                <Story />
            </div>
        ),
    ],
};

export const DarkTheme = {
    decorators: [
        (Story) => (
            <div data-theme="dark" className="min-h-48 bg-[var(--color-page)] text-[var(--color-body)]">
                <Story />
            </div>
        ),
    ],
};

export const WithCtaAndActiveSection = {
    args: {
        activeHref: "#projects",
        ctaLabel: "Resume",
        ctaHref: "#resume",
    },
    decorators: [
        (Story) => (
            <div data-theme="light" className="min-h-48 bg-[var(--color-page)] text-[var(--color-body)]">
                <Story />
            </div>
        ),
    ],
};

export const LightAndDarkComparison = {
    render: (args) => (
        <div className="space-y-8 bg-[var(--color-page)] p-6">
            <div
                data-theme="light"
                className="overflow-hidden rounded-[var(--radius-card)] border border-[var(--color-border)] bg-[var(--color-page)]"
            >
                <p className="border-b border-[var(--color-border)] bg-[var(--color-surface)] px-4 py-2 text-xs font-semibold uppercase tracking-[var(--tracking-widest)] text-[var(--color-muted)]">
                    Light Theme
                </p>
                <Header {...args} sticky={false} />
            </div>

            <div
                data-theme="dark"
                className="overflow-hidden rounded-[var(--radius-card)] border border-[var(--color-border)] bg-[var(--color-page)]"
            >
                <p className="border-b border-[var(--color-border)] bg-[var(--color-surface)] px-4 py-2 text-xs font-semibold uppercase tracking-[var(--tracking-widest)] text-[var(--color-muted)]">
                    Dark Theme
                </p>
                <Header {...args} sticky={false} />
            </div>
        </div>
    ),
};