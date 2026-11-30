const ProgressBar = ({ value = 0, max = 100, color = "var(--color-primary)" }) => {
  let percentage = Math.min(Math.max((value / max) * 100, 0), 100);

  const containerStyle = {
    width: "100%",
    backgroundColor: "var(--color-primary-soft)",
    border: "var(--border-width) solid var(--color-border)",
    borderRadius: "var(--radius-pill)",
    height: "var(--size-progress-height)",
    overflow: "hidden",
    boxShadow: "var(--shadow-sm)",
  };
  const fillerStyle = {
    backgroundColor: color,
    width: `${percentage}%`,
    height: "100%",
    transition: "width var(--duration-base) var(--ease-standard)",
    display: "flex",
    alignItems: "center",
    justifyContent: "flex-end",
    paddingRight: "10px",
    color: "var(--color-on-primary)",
    fontFamily: "var(--font-body)",
    fontSize: "var(--text-xs)",
    fontWeight: "var(--font-weight-semibold)",
    borderRadius: "var(--radius-pill)",
  };

  return (
    <div style={containerStyle}>
      <div
        style={fillerStyle}
        role="progressBar"
        aria-valuenow={percentage}
        aria-valuemin={0}
        aria-valuemax={100}
      >
        {percentage > 5 && <span>{Math.round(percentage)}%</span>}
      </div>
    </div>
  );
};

export default ProgressBar;