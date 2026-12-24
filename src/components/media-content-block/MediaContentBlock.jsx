import { useEffect, useRef, useState } from "react";

const VIDEO_EXT_REGEX = /\.(mp4|webm|ogg|mov)(\?.*)?$/i;

export function MediaContentBlock({
    eyebrow = "",
    title,
    description = "",
    ctaLabel = "",
    ctaHref = "",
    onCtaClick,
    mediaType = "auto", // "auto" | "image" | "video"
    imageSrc = "",
    imageAlt = "",
    videoSrc = "",
    posterSrc = "",
    videoLoop = true,
    videoPlaysInline = true,
    viewportThreshold = 0.25,
    imagePosition = "left", // "left" | "right" | "top" | "bottom"
    ratio = "1:1",          // "1:1" | "6:4" | "7:5" | "4:6"
    imageAspect = "landscape", // "landscape" | "video" | "square" | "auto"
    imageSize = "md",       // "sm" | "md" | "lg"
    imageFit = "cover",     // "cover" | "contain"
    verticalAlign = "center", // "start" | "center" | "end"
    textAlign = "left",     // "left" | "center" | "right"
    children,
    className = "",
}) {
    const videoRef = useRef(null);
    const [isInView, setIsInView] = useState(false);

    const isHorizontal = imagePosition === "left" || imagePosition === "right";

    const resolvedVideoSrc =
        videoSrc || (VIDEO_EXT_REGEX.test(imageSrc) ? imageSrc : "");

    const isVideo =
        mediaType === "video" ||
        (mediaType === "auto" && Boolean(resolvedVideoSrc));

    const resolvedPoster = posterSrc || (videoSrc ? imageSrc : "");

    useEffect(() => {
        const videoEl = videoRef.current;
        if (!isVideo || !videoEl || typeof IntersectionObserver === "undefined") {
            return;
        }

        const observer = new IntersectionObserver(
            ([entry]) => {
                setIsInView(entry.isIntersecting);
            },
            { threshold: viewportThreshold }
        );

        observer.observe(videoEl);
        return () => observer.disconnect();
    }, [isVideo, resolvedVideoSrc, viewportThreshold]);

    useEffect(() => {
        const videoEl = videoRef.current;
        if (!isVideo || !videoEl) return;

        if (isInView) {
            const playPromise = videoEl.play();
            if (playPromise && typeof playPromise.catch === "function") {
                playPromise.catch(() => {
                    // Autoplay can still be blocked by strict browser/power-saving policies
                });
            }
        } else {
            videoEl.pause();
        }
    }, [isInView, isVideo]);

    const ratioClasses = {
        "1:1": "md:grid-cols-2",
        "6:4": imagePosition === "left" ? "md:grid-cols-[1.5fr_1fr]" : "md:grid-cols-[1fr_1.5fr]",
        "7:5": imagePosition === "left" ? "md:grid-cols-[1.4fr_1fr]" : "md:grid-cols-[1fr_1.4fr]",
        "4:6": imagePosition === "left" ? "md:grid-cols-[1fr_1.5fr]" : "md:grid-cols-[1.5fr_1fr]",
    };

    const aspectClasses = {
        landscape: "aspect-[4/3]",
        video: "aspect-video",
        square: "aspect-square",
        auto: "aspect-auto",
    };

    const sizeClasses = {
        sm: "max-h-72",
        md: "max-h-96",
        lg: "max-h-[32rem]",
    };

    const alignItemsClasses = {
        start: "items-start",
        center: "items-center",
        end: "items-end",
    };

    const textAlignClasses = {
        left: "text-left items-start",
        center: "text-center items-center",
        right: "text-right items-end",
    };

    const imageOrderClass =
        imagePosition === "right"
            ? "md:order-2"
            : imagePosition === "bottom"
                ? "order-2"
                : "order-1";

    const contentOrderClass =
        imagePosition === "right"
            ? "md:order-1"
            : imagePosition === "bottom"
                ? "order-1"
                : "order-2";

    const mediaFitClass =
        imageFit === "contain" ? "object-contain p-4" : "object-cover";

    const handleCtaClick = (event) => {
        if (onCtaClick) {
            onCtaClick(event);
        }
    };

    return (
        <article
            className={[
                "grid grid-cols-1 gap-8 md:gap-12",
                isHorizontal ? ratioClasses[ratio] || ratioClasses["1:1"] : "grid-cols-1",
                isHorizontal ? alignItemsClasses[verticalAlign] || alignItemsClasses.center : "",
                "transition-colors duration-[var(--duration-fast)] ease-[var(--ease-standard)]",
                className,
            ]
                .filter(Boolean)
                .join(" ")}
        >
            {/* Media Block */}
            <div
                className={[
                    "w-full overflow-hidden rounded-[var(--radius-card)] border border-[var(--color-border)] bg-[var(--color-surface)] shadow-[var(--shadow-md)]",
                    aspectClasses[imageAspect] || aspectClasses.landscape,
                    sizeClasses[imageSize] || sizeClasses.md,
                    imageOrderClass,
                ]
                    .filter(Boolean)
                    .join(" ")}
            >
                {isVideo ? (
                    <video
                        ref={videoRef}
                        src={resolvedVideoSrc}
                        poster={resolvedPoster || undefined}
                        loop={videoLoop}
                        muted
                        defaultMuted
                        playsInline={videoPlaysInline}
                        preload="metadata"
                        disablePictureInPicture
                        aria-label={imageAlt || title}
                        className={`pointer-events-none h-full w-full ${mediaFitClass}`}
                    />
                ) : (
                    <img
                        src={imageSrc}
                        alt={imageAlt || title}
                        className={[
                            "h-full w-full transition-transform duration-[var(--duration-base)] ease-[var(--ease-standard)] hover:scale-[1.02]",
                            mediaFitClass,
                        ].join(" ")}
                    />
                )}
            </div>

            {/* Text / Content Block */}
            <div
                className={[
                    "flex flex-col gap-3",
                    textAlignClasses[textAlign] || textAlignClasses.left,
                    contentOrderClass,
                ]
                    .filter(Boolean)
                    .join(" ")}
            >
                {eyebrow && (
                    <p className="font-[var(--font-body)] text-xs font-semibold uppercase tracking-[var(--tracking-widest)] text-[var(--color-primary)]">
                        {eyebrow}
                    </p>
                )}

                {title && (
                    <h3 className="font-[var(--font-heading)] text-2xl font-bold leading-[var(--leading-tight)] tracking-[var(--tracking-tight)] text-[var(--color-heading)] sm:text-3xl">
                        {title}
                    </h3>
                )}

                {description && (
                    <p className="max-w-[var(--content-width-prose)] font-[var(--font-body)] text-sm leading-[var(--leading-normal)] text-[var(--color-body)] sm:text-base">
                        {description}
                    </p>
                )}

                {children && <div className="pt-1">{children}</div>}

                {ctaLabel && (
                    <div className="pt-2">
                        {ctaHref ? (
                            <a
                                href={ctaHref}
                                onClick={handleCtaClick}
                                className="group inline-flex items-center gap-1.5 font-[var(--font-body)] text-sm font-semibold text-[var(--color-primary)] transition-colors duration-[var(--duration-fast)] hover:text-[var(--color-primary-hover)]"
                            >
                                <span>{ctaLabel}</span>
                                <span
                                    aria-hidden="true"
                                    className="transition-transform duration-[var(--duration-fast)] group-hover:translate-x-1"
                                >
                                    &rarr;
                                </span>
                            </a>
                        ) : (
                            <button
                                type="button"
                                onClick={handleCtaClick}
                                className="group inline-flex cursor-pointer items-center gap-1.5 font-[var(--font-body)] text-sm font-semibold text-[var(--color-primary)] transition-colors duration-[var(--duration-fast)] hover:text-[var(--color-primary-hover)]"
                            >
                                <span>{ctaLabel}</span>
                                <span
                                    aria-hidden="true"
                                    className="transition-transform duration-[var(--duration-fast)] group-hover:translate-x-1"
                                >
                                    &rarr;
                                </span>
                            </button>
                        )}
                    </div>
                )}
            </div>
        </article>
    );
}

export default MediaContentBlock;