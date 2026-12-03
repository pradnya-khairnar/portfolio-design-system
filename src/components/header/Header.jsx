import { useState } from "react";

const DEFAULT_LINKS = [
    { label: "Home", href: "#home" },
    { label: "About", href: "#about" },
    { label: "Skills", href: "#skills" },
    { label: "Experience", href: "#experience" },
    { label: "Projects", href: "#projects" },
    { label: "Contact", href: "#contact" },
];

export function Header({
    brandName = "Pradnya",
    brandMark = "P",
    brandHref = "#home",
    brandAriaLabel,
    links = DEFAULT_LINKS,
    activeHref = "#home",
    ctaLabel = "",
    ctaHref = "#contact",
    sticky = true,
    onNavigate,
    rightSlot = null,
    className = "",
}) {
    const [isMenuOpen, setIsMenuOpen] = useState(false);

    const normalizedLinks = links.map((item) =>
        Array.isArray(item)
            ? { label: item[0], href: item[1] }
            : item
    );

    const resolvedBrandAriaLabel = brandAriaLabel || `${brandName}, home`;

    const handleLinkClick = (event, href, label) => {
        setIsMenuOpen(false);
        if (onNavigate) {
            onNavigate(href, { label, event });
        }
    };

    return (
        <header
            className={[
                sticky ? "sticky top-0" : "relative",
                "z-50 border-b border-[var(--color-border)] bg-[var(--color-surface)]/95 text-[var(--color-heading)] shadow-sm backdrop-blur-xl",
                "transition-colors duration-[var(--duration-fast)] ease-[var(--ease-standard)]",
                className,
            ]
                .filter(Boolean)
                .join(" ")}
        >
            <div className="mx-auto flex min-h-20 max-w-7xl items-center justify-between gap-4 px-6 sm:px-8 lg:px-12">
                <a
                    href={brandHref}
                    aria-label={resolvedBrandAriaLabel}
                    onClick={(event) => handleLinkClick(event, brandHref, brandName)}
                    className="group inline-flex shrink-0 items-center gap-3 font-[var(--font-heading)] text-lg font-semibold tracking-[var(--tracking-tight)]"
                >
                    {brandMark && (
                        <span className="flex size-9 items-center justify-center rounded-xl bg-[var(--color-primary)] text-sm font-bold text-[var(--color-on-primary)] shadow-[var(--shadow-accent)] transition-colors duration-[var(--duration-fast)] group-hover:bg-[var(--color-primary-hover)]">
                            {brandMark}
                        </span>
                    )}
                    <span>
                        {brandName}
                        <span className="text-[var(--color-primary)]">.</span>
                    </span>
                </a>

                <div className="hidden items-center gap-8 md:flex">
                    <nav aria-label="Main navigation" className="flex items-center gap-7 lg:gap-8">
                        {normalizedLinks.map(({ label, href }) => {
                            const isActive = activeHref === href;
                            return (
                                <a
                                    key={`${label}-${href}`}
                                    href={href}
                                    aria-current={isActive ? "page" : undefined}
                                    onClick={(event) => handleLinkClick(event, href, label)}
                                    className={[
                                        "font-[var(--font-body)] text-sm font-medium transition-colors duration-[var(--duration-fast)]",
                                        isActive
                                            ? "rounded-[var(--radius-card)] bg-[var(--color-primary)] px-4 py-2.5 text-[var(--color-on-primary)] hover:bg-[var(--color-primary-hover)]"
                                            : "text-[var(--color-body)] hover:text-[var(--color-primary)]",
                                    ].join(" ")}
                                >
                                    {label}
                                </a>
                            );
                        })}
                    </nav>

                    {ctaLabel && (
                        <a
                            href={ctaHref}
                            onClick={(event) => handleLinkClick(event, ctaHref, ctaLabel)}
                            className="inline-flex items-center justify-center rounded-[var(--radius-pill)] border border-[var(--color-primary-border)] bg-[var(--color-primary-soft)] px-4 py-2 text-sm font-medium text-[var(--color-primary)] transition-colors duration-[var(--duration-fast)] hover:bg-[var(--color-primary)] hover:text-[var(--color-on-primary)]"
                        >
                            {ctaLabel}
                        </a>
                    )}

                    {rightSlot && <div className="flex items-center gap-2">{rightSlot}</div>}
                </div>

                <div className="flex items-center gap-2 md:hidden">
                    {rightSlot}
                    <button
                        type="button"
                        className="inline-flex size-10 items-center justify-center rounded-[var(--radius-card)] border border-[var(--color-border)] text-[var(--color-body)] transition-colors duration-[var(--duration-fast)] hover:border-[var(--color-primary-border)] hover:bg-[var(--color-primary-soft)] hover:text-[var(--color-primary)] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--color-primary)]"
                        aria-label={isMenuOpen ? "Close navigation menu" : "Open navigation menu"}
                        aria-expanded={isMenuOpen}
                        aria-controls="mobile-navigation"
                        onClick={() => setIsMenuOpen((open) => !open)}
                    >
                        {isMenuOpen ? (
                            <svg aria-hidden="true" viewBox="0 0 24 24" fill="none" className="size-5">
                                <path
                                    d="m6 6 12 12M18 6 6 18"
                                    stroke="currentColor"
                                    strokeWidth="1.8"
                                    strokeLinecap="round"
                                />
                            </svg>
                        ) : (
                            <svg aria-hidden="true" viewBox="0 0 24 24" fill="none" className="size-5">
                                <path
                                    d="M4 7h16M4 12h16M4 17h16"
                                    stroke="currentColor"
                                    strokeWidth="1.8"
                                    strokeLinecap="round"
                                />
                            </svg>
                        )}
                    </button>
                </div>
            </div>

            {isMenuOpen && (
                <nav
                    id="mobile-navigation"
                    aria-label="Mobile navigation"
                    className="border-t border-[var(--color-border)] bg-[var(--color-surface)] px-6 py-3 shadow-sm md:hidden"
                >
                    {normalizedLinks.map(({ label, href }) => {
                        const isActive = activeHref === href;
                        return (
                            <a
                                key={`${label}-${href}`}
                                href={href}
                                aria-current={isActive ? "page" : undefined}
                                onClick={(event) => handleLinkClick(event, href, label)}
                                className={[
                                    "block rounded-[var(--radius-card)] px-3 py-3 text-sm font-medium transition-colors duration-[var(--duration-fast)] hover:bg-[var(--color-primary-soft)] hover:text-[var(--color-primary)]",
                                    isActive ? "text-[var(--color-primary)]" : "text-[var(--color-body)]",
                                ].join(" ")}
                            >
                                {label}
                            </a>
                        );
                    })}

                    {ctaLabel && (
                        <a
                            href={ctaHref}
                            onClick={(event) => handleLinkClick(event, ctaHref, ctaLabel)}
                            className="mt-2 block rounded-[var(--radius-card)] bg-[var(--color-primary-soft)] px-3 py-3 text-center text-sm font-semibold text-[var(--color-primary)] transition-colors hover:bg-[var(--color-primary)] hover:text-[var(--color-on-primary)]"
                        >
                            {ctaLabel}
                        </a>
                    )}
                </nav>
            )}
        </header>
    );
}

export default Header;