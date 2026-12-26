export default function ProgressBar({ value = 0, label, showLabel = true, color = "bg-blue-900" }) {
  // Clamp the value between 0 and 100 so the bar never overflows.
  const safeValue = Math.min(100, Math.max(0, Number(value) || 0));

  return (
    <div>
      {showLabel && (
        <div className="mb-2 flex items-center justify-between text-xs font-medium text-slate-600">
          <span>{label || "Progress"}</span>
          <span>{safeValue}%</span>
        </div>
      )}
      <div
        className="h-2.5 w-full overflow-hidden rounded-full bg-slate-100"
        role="progressbar"
        aria-valuenow={safeValue}
        aria-valuemin={0}
        aria-valuemax={100}
        aria-label={label || "Progress"}
      >
        <div
          className={`h-full rounded-full transition-all duration-300 ${color}`}
          style={{ width: `${safeValue}%` }}
        />
      </div>
    </div>
  );
}
