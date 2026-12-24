import { MediaContentBlock } from "./MediaContentBlock";

export default {
    title: "Components/MediaContentBlock",
    component: MediaContentBlock,
    args: {
        eyebrow: "WEB APP · 2026",
        title: "Claims Notification Module",
        description:
            "Architected a greenfield micro-frontend module integrated with an Angular platform, complete with a reusable Storybook design system and WCAG 2.1 accessibility.",
        ctaLabel: "View case study",
        ctaHref: "#case-study",
        imageSrc:
            "https://images.unsplash.com/photo-1551288049-bebda4e38f71?auto=format&fit=crop&w=1000&q=80",
        imageAlt: "Analytics dashboard interface preview",
        imagePosition: "left",
        ratio: "1:1",
        imageAspect: "landscape",
        imageSize: "md",
        imageFit: "cover",
        verticalAlign: "center",
        textAlign: "left",
    },
    argTypes: {
        imagePosition: {
            control: "select",
            options: ["left", "right", "top", "bottom"],
        },
        ratio: {
            control: "select",
            options: ["1:1", "6:4", "7:5", "4:6"],
        },
        imageAspect: {
            control: "select",
            options: ["landscape", "video", "square", "auto"],
        },
        imageSize: {
            control: "select",
            options: ["sm", "md", "lg"],
        },
        imageFit: {
            control: "select",
            options: ["cover", "contain"],
        },
        verticalAlign: {
            control: "select",
            options: ["start", "center", "end"],
        },
        textAlign: {
            control: "select",
            options: ["left", "center", "right"],
        },
        onCtaClick: { action: "ctaClicked" },
        mediaType: {
            control: "select",
            options: ["auto", "image", "video"],
        },
        videoSrc: { control: "text" },
        posterSrc: { control: "text" },
        videoAutoPlay: { control: "boolean" },
        videoLoop: { control: "boolean" },
        videoMuted: { control: "boolean" },
        videoControls: { control: "boolean" },
    },
};

export const DarkTheme = {
    decorators: [
        (Story) => (
            <div data-theme="dark" className="bg-[var(--color-page)] p-8 sm:p-12">
                <div className="mx-auto max-w-6xl">
                    <Story />
                </div>
            </div>
        ),
    ],
};

export const LightTheme = {
    decorators: [
        (Story) => (
            <div data-theme="light" className="bg-[var(--color-page)] p-8 sm:p-12">
                <div className="mx-auto max-w-6xl">
                    <Story />
                </div>
            </div>
        ),
    ],
};

export const ImageRight = {
    args: {
        imagePosition: "right",
        eyebrow: "PLATFORM MIGRATION · 2025",
        title: "Enterprise Angular v18 Upgrade",
        description:
            "Led an incremental migration across 60+ components, improving Lighthouse performance scores by over 40% while modernizing state management with NgRx Signal Store.",
        imageSrc:
            "https://images.unsplash.com/photo-1460925895917-afdab827c52f?auto=format&fit=crop&w=1000&q=80",
    },
    decorators: [
        (Story) => (
            <div data-theme="dark" className="bg-[var(--color-page)] p-8 sm:p-12">
                <div className="mx-auto max-w-6xl">
                    <Story />
                </div>
            </div>
        ),
    ],
};

export const AlternatingShowcase = {
    render: () => (
        <div data-theme="dark" className="bg-[var(--color-page)] p-8 sm:p-12">
            <div className="mx-auto max-w-6xl space-y-20">
                <MediaContentBlock
                    eyebrow="WEB APP · 2026"
                    title="Claims Notification Module"
                    description="A calmer, faster way to track claim alerts across enterprise workflows. Built as a React micro-frontend with a 15+ component design system."
                    ctaLabel="View case study"
                    ctaHref="#claims"
                    imagePosition="left"
                    imageSrc="https://images.unsplash.com/photo-1551288049-bebda4e38f71?auto=format&fit=crop&w=1000&q=80"
                />

                <MediaContentBlock
                    eyebrow="DESIGN SYSTEM · 2026"
                    title="Portfolio Token System"
                    description="A reusable Tailwind v4 and Storybook library featuring semantic light/dark tokens, accessible form fields, and modular UI primitives."
                    ctaLabel="View case study"
                    ctaHref="#design-system"
                    imagePosition="right"
                    imageSrc="https://images.unsplash.com/photo-1507238691740-187a5b1d37b8?auto=format&fit=crop&w=1000&q=80"
                />
            </div>
        </div>
    ),
};
export const MiniVideoDemo = {
    args: {
        mediaType: "video",
        eyebrow: "INTERACTIVE DEMO · 2026",
        title: "Storybook Design System Walkthrough",
        description:
            "Muted looping preview of theme switching, accessible form primitives, and responsive layout blocks.",
        videoSrc:
            "https://interactive-examples.mdn.mozilla.net/media/cc0-videos/flower.mp4",
        posterSrc:
            "https://images.unsplash.com/photo-1551288049-bebda4e38f71?auto=format&fit=crop&w=1000&q=80",
        videoAutoPlay: true,
        videoLoop: true,
        videoMuted: true,
        videoControls: true,
        imageAspect: "video",
    },
    decorators: [
        (Story) => (
            <div data-theme="dark" className="bg-[var(--color-page)] p-8 sm:p-12">
                <div className="mx-auto max-w-6xl">
                    <Story />
                </div>
            </div>
        ),
    ],
};