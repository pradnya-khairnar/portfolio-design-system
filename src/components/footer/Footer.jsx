const DEFAULT_NAVIGATE_LINKS = [
    { label: "Home", href: "#home" },
    { label: "About", href: "#about" },
    { label: "Skills", href: "#skills" },
    { label: "Experience", href: "#experience" },
    { label: "Projects", href: "#projects" },
    { label: "Contact", href: "#contact" },
];

const DEFAULT_CAPABILITIES = [
    { label: "UI / UX & Design Systems", href: "#skills" },
    { label: "Frontend Architecture", href: "#experience" },
    { label: "Angular & React Engineering", href: "#projects" },
    { label: "Micro-Frontends", href: "#projects" },
    { label: "Accessibility & Performance", href: "#about" },
];

export function Footer({
    brandName = "Pradnya",
    brandMark = "P",
    brandHref = "#home",
    description = "Senior frontend engineer crafting accessible, high-performance web applications and modular design systems. Always happy to discuss thoughtful engineering and new opportunities.",
    socialLinks = [],
    navigateTitle = "Navigate",
    navigateLinks = DEFAULT_NAVIGATE_LINKS,
    servicesTitle = "What I Do",
    servicesLinks = DEFAULT_CAPABILITIES,
    contactTitle = "Say Hello",
    addressLines = ["Pune, Maharashtra", "India"],
    phone = "",
    email = "hello@example.com",
    copyrightHolder = "Pradnya",
    creditText = "Built with React & Design Tokens",
    creditHref = "",
    showScrollTop = true,
    onScrollTop,
    onNavigate,
    className = "",
}) {
    const normalizedNavLinks = navigateLinks.map((item) =>
        Array.isArray(item) ? { label: item[0], href: item[1] } : item
    );

    const normalizedServices = servicesLinks.map((item) =>
        typeof item === "string"
            ? { label: item, href: undefined }
            : Array.isArray(item)
                ? { label: item[0], href: item[1] }
                : item
    );

    const handleLinkClick = (event, href, label) => {
        if (onNavigate && href) {
            onNavigate(href, { label, event });
        }
    };

    const handleScrollTop = () => {
        if (onScrollTop) {
            onScrollTop();
            return;
        }
        if (typeof window !== "undefined") {
            window.scrollTo({ top: 0, behavior: "smooth" });
        }
    };

    const currentYear = new Date().getFullYear();

    return (
        <footer
            className={[
                "relative border-t border-[var(--color-border)] bg-[var(--color-surface)] text-[var(--color-body)]",
                "transition-colors duration-[var(--duration-fast)] ease-[var(--ease-standard)]",
                className,
            ]
                .filter(Boolean)
                .join(" ")}
        >
            <div className="mx-auto max-w-7xl px-6 pt-14 pb-10 sm:px-8 lg:px-12">
                <div className="grid grid-cols-1 gap-10 md:grid-cols-2 lg:grid-cols-12 lg:gap-8">
                    {/* Brand Column */}
                    <div className="space-y-4 lg:col-span-4">
                        <a
                            href={brandHref}
                            onClick={(e) => handleLinkClick(e, brandHref, brandName)}
                            className="inline-flex items-center gap-3 font-[var(--font-heading)] text-2xl font-bold tracking-[var(--tracking-tight)] text-[var(--color-heading)]"
                        >
                            {brandMark && (
                                <span className="flex size-8 items-center justify-center rounded-[var(--radius-sm)] bg-[var(--color-primary)] text-sm font-bold text-[var(--color-on-primary)]">
                                    {brandMark}
                                </span>
                            )}
                            <span>
                                {brandName}
                                <span className="text-[var(--color-primary)]">.</span>
                            </span>
                        </a>

                        {description && (
                            <p className="max-w-sm text-sm leading-[var(--leading-normal)] text-[var(--color-body)]">
                                {description}
                            </p>
                        )}

                        {socialLinks.length > 0 && (
                            <div className="flex flex-wrap items-center gap-2.5 pt-1">
                                {socialLinks.map((social) => (
                                    <a
                                        key={social.label || social.href}
                                        href={social.href}
                                        target={social.external ? "_blank" : undefined}
                                        rel={social.external ? "noopener noreferrer" : undefined}
                                        aria-label={social.label}
                                        onClick={(e) => handleLinkClick(e, social.href, social.label)}
                                        className="inline-flex size-9 items-center justify-center rounded-[var(--radius-pill)] border border-[var(--color-primary-border)] bg-[var(--color-primary-soft)]/60 text-sm text-[var(--color-heading)] transition-colors duration-[var(--duration-fast)] hover:border-[var(--color-primary)] hover:bg-[var(--color-primary)] hover:text-[var(--color-on-primary)]"
                                    >
                                        {social.icon || social.label?.[0]}
                                    </a>
                                ))}
                            </div>
                        )}
                    </div>

                    {/* Navigate Column */}
                    <div className="space-y-4 lg:col-span-2">
                        <h3 className="font-[var(--font-heading)] text-base font-semibold text-[var(--color-heading)]">
                            {navigateTitle}
                        </h3>
                        <ul className="space-y-2.5 text-sm">
                            {normalizedNavLinks.map(({ label, href }) => (
                                <li key={`${label}-${href}`}>
                                    <a
                                        href={href}
                                        onClick={(e) => handleLinkClick(e, href, label)}
                                        className="text-[var(--color-body)] transition-colors duration-[var(--duration-fast)] hover:text-[var(--color-primary)]"
                                    >
                                        {label}
                                    </a>
                                </li>
                            ))}
                        </ul>
                    </div>

                    {/* What I Do Column */}
                    <div className="space-y-4 lg:col-span-3">
                        <h3 className="font-[var(--font-heading)] text-base font-semibold text-[var(--color-heading)]">
                            {servicesTitle}
                        </h3>
                        <ul className="space-y-2.5 text-sm">
                            {normalizedServices.map(({ label, href }) => (
                                <li key={label}>
                                    {href ? (
                                        <a
                                            href={href}
                                            onClick={(e) => handleLinkClick(e, href, label)}
                                            className="text-[var(--color-body)] transition-colors duration-[var(--duration-fast)] hover:text-[var(--color-primary)]"
                                        >
                                            {label}
                                        </a>
                                    ) : (
                                        <span className="text-[var(--color-body)]">{label}</span>
                                    )}
                                </li>
                            ))}
                        </ul>
                    </div>

                    {/* Say Hello Column */}
                    <div className="space-y-4 lg:col-span-3">
                        <h3 className="font-[var(--font-heading)] text-base font-semibold text-[var(--color-heading)]">
                            {contactTitle}
                        </h3>

                        {addressLines.length > 0 && (
                            <address className="not-italic space-y-1 text-sm leading-[var(--leading-snug)] text-[var(--color-body)]">
                                {addressLines.map((line) => (
                                    <p key={line}>{line}</p>
                                ))}
                            </address>
                        )}

                        <div className="space-y-1.5 text-sm">
                            {phone && (
                                <p>
                                    <span className="font-semibold text-[var(--color-heading)]">Phone: </span>
                                    <a
                                        href={`tel:${phone.replace(/[^+\d]/g, "")}`}
                                        className="text-[var(--color-body)] transition-colors hover:text-[var(--color-primary)]"
                                    >
                                        {phone}
                                    </a>
                                </p>
                            )}
                            {email && (
                                <p>
                                    <span className="font-semibold text-[var(--color-heading)]">Email: </span>
                                    <a
                                        href={`mailto:${email}`}
                                        className="text-[var(--color-body)] transition-colors hover:text-[var(--color-primary)]"
                                    >
                                        {email}
                                    </a>
                                </p>
                            )}
                        </div>
                    </div>
                </div>

                {/* Bottom Copyright Bar */}
                <div className="mt-12 border-t border-[var(--color-border)] pt-7 text-center text-xs leading-[var(--leading-normal)] text-[var(--color-muted)] sm:text-sm">
                    <p>
                        &copy; {currentYear} Copyright{" "}
                        <strong className="font-semibold text-[var(--color-primary)]">
                            {copyrightHolder}
                        </strong>{" "}
                        All Rights Reserved
                    </p>
                    {creditText && (
                        <p className="mt-1 text-xs text-[var(--color-muted)]">
                            {creditHref ? (
                                <a
                                    href={creditHref}
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    className="font-medium text-[var(--color-primary)] hover:underline"
                                >
                                    {creditText}
                                </a>
                            ) : (
                                creditText
                            )}
                        </p>
                    )}
                </div>
            </div>

            {/* Scroll-to-top button */}
            {showScrollTop && (
                <button
                    type="button"
                    onClick={handleScrollTop}
                    aria-label="Scroll back to top"
                    className="fixed right-5 bottom-5 z-[var(--z-sticky)] inline-flex size-10 items-center justify-center rounded-[var(--radius-sm)] bg-[var(--color-primary)] text-[var(--color-on-primary)] shadow-[var(--shadow-accent)] transition-colors duration-[var(--duration-fast)] hover:bg-[var(--color-primary-hover)] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--color-primary)]"
                >
                    <svg aria-hidden="true" viewBox="0 0 24 24" fill="none" className="size-4">
                        <path
                            d="m18 15-6-6-6 6"
                            stroke="currentColor"
                            strokeWidth="2"
                            strokeLinecap="round"
                            strokeLinejoin="round"
                        />
                    </svg>
                </button>
            )}
        </footer>
    );
}

export default Footer;