import { Footer } from "./Footer";

const sampleSocials = [
    { label: "LinkedIn", href: "https://linkedin.com", icon: "in", external: true },
    { label: "GitHub", href: "https://github.com", icon: "GH", external: true },
    { label: "X", href: "https://x.com", icon: "𝕏", external: true },
    { label: "Portfolio", href: "#projects", icon: "↗", external: false },
];

export default {
    title: "Components/Footer",
    component: Footer,
    parameters: {
        layout: "fullscreen",
    },
    args: {
        brandName: "Pradnya",
        brandMark: "P",
        brandHref: "#home",
        description:
            "Senior frontend engineer crafting accessible, high-performance web applications and modular design systems. Always happy to discuss thoughtful engineering and new opportunities.",
        socialLinks: sampleSocials,
        navigateTitle: "Navigate",
        servicesTitle: "What I Do",
        contactTitle: "Say Hello",
        addressLines: ["Hinjawadi, Pune", "Maharashtra, India"],
        phone: "",
        email: "khairnarpradnya5@gmail.com",
        copyrightHolder: "Pradnya",
        creditText: "Crafted with Design Tokens",
        showScrollTop: false, // false in stories so the fixed button doesn't float over docs UI
    },
    argTypes: {
        brandName: { control: "text" },
        brandMark: { control: "text" },
        description: { control: "text" },
        email: { control: "text" },
        phone: { control: "text" },
        copyrightHolder: { control: "text" },
        showScrollTop: { control: "boolean" },
        onNavigate: { action: "navigated" },
        onScrollTop: { action: "scrolledToTop" },
    },
};

export const LightTheme = {
    decorators: [
        (Story) => (
            <div data-theme="light" className="bg-[var(--color-page)] text-[var(--color-body)]">
                <Story />
            </div>
        ),
    ],
};

export const DarkTheme = {
    decorators: [
        (Story) => (
            <div data-theme="dark" className="bg-[var(--color-page)] text-[var(--color-body)]">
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
                <Footer {...args} showScrollTop={false} />
            </div>

            <div
                data-theme="dark"
                className="overflow-hidden rounded-[var(--radius-card)] border border-[var(--color-border)] bg-[var(--color-page)]"
            >
                <p className="border-b border-[var(--color-border)] bg-[var(--color-surface)] px-4 py-2 text-xs font-semibold uppercase tracking-[var(--tracking-widest)] text-[var(--color-muted)]">
                    Dark Theme
                </p>
                <Footer {...args} showScrollTop={false} />
            </div>
        </div>
    ),
};