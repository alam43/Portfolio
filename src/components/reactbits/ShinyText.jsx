/**
 * React Bits — ShinyText
 * Sweeps a specular highlight beam across text continuously.
 */
export default function ShinyText({
  text,
  disabled = false,
  speed = 4,
  className = '',
}) {
  return (
    <span
      className={`inline-block bg-clip-text ${
        disabled ? '' : 'animate-shine'
      } ${className}`}
      style={{
        backgroundImage:
          'linear-gradient(120deg, rgba(148,163,184,0.85) 40%, rgba(255,255,255,0.98) 50%, rgba(148,163,184,0.85) 60%)',
        backgroundSize: '200% 100%',
        WebkitBackgroundClip: 'text',
        color: 'transparent',
        animationDuration: `${speed}s`,
      }}
    >
      {text}
    </span>
  );
}
