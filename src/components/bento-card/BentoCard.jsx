export const BentoCard = ({
  title,
  subtitle,
  children,
  className = "",
  onClick,
}) => {
  return (
    <div
      onClick={onClick}
      className={`relative overflow-hidden rounded-card border border-border border-l-4 border-l-primary bg-surface p-6 transition-all duration-300 hover:border-border-strong hover:border-l-primary hover:shadow-xl shadow-md ${
        onClick ? "cursor-pointer group" : ""
      } ${className}`}
    >
      {(title || subtitle) && (
        <div className="mb-4">
          {title && (
            <h3 className="text-lg font-bold text-heading tracking-tight">
              {title}
            </h3>
          )}
          {subtitle && (
            <p className="text-sm text-muted mt-0.5">{subtitle}</p>
          )}
        </div>
      )}
      <div className="text-body">{children}</div>
    </div>
  );
};

export default BentoCard;