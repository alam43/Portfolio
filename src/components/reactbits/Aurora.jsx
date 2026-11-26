/**
 * React Bits — Aurora
 * Ambient violet/indigo dark aurora glow matching the template aesthetic.
 */
export default function Aurora() {
  return (
    <div
      className="pointer-events-none fixed inset-0 -z-10 overflow-hidden bg-[#080811]"
      aria-hidden="true"
    >
      {/* Top-right & mid-left deep violet ambient glows */}
      <div className="animate-aurora absolute -top-44 right-[5%] h-[520px] w-[520px] rounded-full bg-violet-600/20 blur-[140px]" />
      <div
        className="animate-aurora absolute top-[40%] -left-40 h-[440px] w-[440px] rounded-full bg-indigo-600/15 blur-[140px]"
        style={{ animationDelay: '-7s' }}
      />
      <div className="absolute bottom-[-180px] right-[20%] h-[420px] w-[420px] rounded-full bg-purple-700/10 blur-[140px]" />
    </div>
  );
}
