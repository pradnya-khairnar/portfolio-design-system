export function Timeline({ title, icon=null, timelineData = [], className = "" }) {
    if (!timelineData || timelineData.length === 0) {
        return (
            <p className="text-sm text-muted">
                No timeline items provided.
            </p>
        );
    }

    return (
        <section className={`w-full ${className}`}>
            {(title || icon) && (
                <div className="mb-7 flex items-center gap-3">
                    {icon && (
                        <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-card border border-border bg-surface text-primary">
                            {icon}
                        </div>
                    )}
                    {title && (
                        <h2 className="text-xl font-bold tracking-tight text-heading">
                            {title}
                        </h2>
                    )}
                </div>
            )}

            <ol className="relative ml-3 border-l-2 border-border space-y-8">
                {timelineData.map((item, index) => (
                    <li key={item.id ?? index} className="group relative pl-7">
                        {/* Timeline Dot */}
                        <span
                            aria-hidden="true"
                            className="absolute -left-[9px] top-1 flex h-4 w-4 items-center justify-center rounded-full border-2 border-primary bg-surface transition-transform duration-300 group-hover:scale-110"
                        >
                            <span className="h-1.5 w-1.5 rounded-full bg-primary" />
                        </span>

                        {/* Simple Text Content */}
                        <div>
                            {item.period && (
                                <p className="text-sm font-medium tracking-tight text-primary">
                                    {item.period}
                                </p>
                            )}

                            {item.role && (
                                <h3 className="mt-1 text-lg font-bold tracking-tight text-heading">
                                    {item.role}
                                </h3>
                            )}

                            {(item.company || item.location) && (
                                <p className="mt-0.5 text-sm text-muted">
                                    {[item.company, item.location].filter(Boolean).join(" · ")}
                                </p>
                            )}

                            {item.description && (
                                <p className="mt-2.5 max-w-2xl text-sm leading-relaxed text-body">
                                    {item.description}
                                </p>
                            )}
                        </div>
                    </li>
                ))}
            </ol>
        </section>
    );
}

export default Timeline;