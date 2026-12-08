export default function StarRating({ value = 0, count = 0, max = 5, size = 24 }) {
  // Clamp value between 0 and max
  const clampedValue = Math.max(0, Math.min(value, max));

  return (
    <div
      role="img"
      aria-label={`${clampedValue} out of ${max} stars`}
      style={{ display: "inline-flex", gap: "4px", alignItems: "center" }}
    >
      {Array.from({ length: max }, (_, index) => {
        // Calculate fill percentage for this specific star (0% to 100%)
        const fillPercentage =
          Math.max(0, Math.min(1, clampedValue - index)) * 100;

        return (
          <div
            key={index}
            aria-hidden="true"
            style={{
              position: "relative",
              width: size,
              height: size,
              display: "inline-block",
            }}
          >
            {/* Empty background star */}
            <StarIcon size={size} color="#d1d5db" />

            {/* Filled foreground star, clipped to exact percentage */}
            <div
              style={{
                position: "absolute",
                top: 0,
                left: 0,
                width: `${fillPercentage}%`,
                height: "100%",
                overflow: "hidden",
              }}
            >
              <StarIcon size={size} color="#f59e0b" />
            </div>
          </div>
        );
      })}
      <div>{value}</div>
      <div>({count})</div>
    </div>
  );
}

function StarIcon({ size, color }) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill={color}
      style={{ display: "block" }}
    >
      <path d="M12 17.27L18.18 21l-1.64-7.03L22 9.24l-7.19-.61L12 2 9.19 8.63 2 9.24l5.46 4.73L5.82 21z" />
    </svg>
  );
}