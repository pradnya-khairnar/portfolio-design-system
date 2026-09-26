const ProgressBar = ({ value = 0, max = 100, color = "#3b82f6" }) => {
  let percentage = Math.min(Math.max((value / max) * 100, 0), 100);

  const containerStyle = {
    width: "100%",
    backgroundColor: "#e5e7eb",
    borderRadius: "50px",
    height: "24px",
    overflow: "hidden",
  };
  const fillerStyle = {
    backgroundColor: color,
    width: `${percentage}%`,
    height: "100%",
    transition: "width 0.3s ease-in-out",
    display: "flex",
    alignItems: "center",
    justifyContent: "flex-end",
    paddingRight: "10px",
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
