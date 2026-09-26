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
      className={`relative overflow-hidden rounded-2xl border border-slate-800 bg-slate-900/85 p-6 backdrop-blur-xl transition-all duration-300 hover:border-slate-700 hover:bg-slate-900 shadow-xl ${
        onClick ? "cursor-pointer group" : ""
      } ${className}`}
    >
      {(title || subtitle) && (
        <div className="mb-4">
          {title && (
            <h3 className="text-lg font-semibold text-slate-100 tracking-tight">
              {title}
            </h3>
          )}
          {subtitle && (
            <p className="text-sm text-slate-400 mt-0.5">{subtitle}</p>
          )}
        </div>
      )}
      <div className="text-slate-300">{children}</div>
    </div>
  );
};

export default BentoCard;
