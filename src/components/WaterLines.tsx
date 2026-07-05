export default function WaterLines({ className = "" }: { className?: string }) {
  return (
    <svg
      className={`pointer-events-none absolute inset-0 h-full w-full ${className}`}
      viewBox="0 0 1440 800"
      preserveAspectRatio="xMidYMid slice"
      aria-hidden="true"
    >
      <defs>
        <linearGradient id="wl" x1="0" x2="1" y1="0" y2="0">
          <stop offset="0" stopColor="#C6784A" stopOpacity="0" />
          <stop offset="0.5" stopColor="#C6784A" stopOpacity="0.5" />
          <stop offset="1" stopColor="#C6784A" stopOpacity="0" />
        </linearGradient>
        <linearGradient id="wl2" x1="0" x2="1" y1="0" y2="0">
          <stop offset="0" stopColor="#8B97AC" stopOpacity="0" />
          <stop offset="0.5" stopColor="#8B97AC" stopOpacity="0.35" />
          <stop offset="1" stopColor="#8B97AC" stopOpacity="0" />
        </linearGradient>
      </defs>
      <path className="flow-line slow" d="M-40 180 C 260 120, 480 260, 760 200 S 1240 120, 1500 200" fill="none" stroke="url(#wl2)" strokeWidth="1.4" />
      <path className="flow-line" d="M-40 340 C 300 280, 520 420, 820 350 S 1260 260, 1500 360" fill="none" stroke="url(#wl)" strokeWidth="1.6" />
      <path className="flow-line fast" d="M-40 520 C 240 470, 560 590, 860 520 S 1280 430, 1500 540" fill="none" stroke="url(#wl2)" strokeWidth="1.2" />
      <path className="flow-line slow" d="M-40 660 C 320 610, 540 730, 880 660 S 1300 580, 1500 680" fill="none" stroke="url(#wl)" strokeWidth="1.3" />
    </svg>
  );
}
