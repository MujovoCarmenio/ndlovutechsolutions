export default function Brand({ size = 44 }: { size?: number }) {
  return (
    <span
      className="brand"
      aria-hidden="true"
      style={{
        width: size,
        height: size,
        fontSize: Math.round(size * 0.27),
        backgroundSize: `${size / 4}px ${size / 4}px`,
      }}
    >
      <span className="brand__acc">&gt;</span>nts
      <span className="brand__acc">_</span>
    </span>
  );
}
