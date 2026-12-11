"use client";

const filledCells = [
  // Scattered faint light-gray vertical rectangle cells (36x72 grid)
  { col: 4, row: 2, opacity: 0.03 },
  { col: 7, row: 3, opacity: 0.04 },
  { col: 9, row: 1, opacity: 0.025 },
  { col: 11, row: 4, opacity: 0.035 },
  { col: 14, row: 2, opacity: 0.045 },
  { col: 16, row: 5, opacity: 0.03 },
  { col: 19, row: 3, opacity: 0.04 },
  { col: 22, row: 1, opacity: 0.03 },
  { col: 24, row: 4, opacity: 0.045 },
  { col: 27, row: 2, opacity: 0.035 },
  { col: 30, row: 5, opacity: 0.03 },
  { col: 33, row: 3, opacity: 0.04 },
  { col: 6, row: 6, opacity: 0.03 },
  { col: 13, row: 6, opacity: 0.035 },
  { col: 21, row: 6, opacity: 0.04 },
  { col: 28, row: 6, opacity: 0.03 },
];

export default function HeroGridBg() {
  return (
    <div className="absolute inset-0 pointer-events-none overflow-hidden">
      {/* Vertical Rectangle Grid (36px x 72px) with Organic Uneven Edge Fade */}
      <div
        className="absolute inset-0"
        style={{
          maskImage:
            "radial-gradient(ellipse 68% 58% at 48% 52%, #000 35%, rgba(0,0,0,0.45) 68%, transparent 100%)",
          WebkitMaskImage:
            "radial-gradient(ellipse 68% 58% at 48% 52%, #000 35%, rgba(0,0,0,0.45) 68%, transparent 100%)",
        }}
      >
        {/* Crisp Vertical Rectangle Lines */}
        <div
          className="absolute inset-0"
          style={{
            backgroundImage:
              "linear-gradient(to right, rgba(255,255,255,0.05) 1px, transparent 1px), linear-gradient(to bottom, rgba(255,255,255,0.05) 1px, transparent 1px)",
            backgroundSize: "36px 72px",
          }}
        />

        {/* Scattered Light-Gray Filled Vertical Rectangles */}
        <svg
          className="absolute inset-0 w-full h-full"
          preserveAspectRatio="none"
          aria-hidden="true"
        >
          {filledCells.map((cell, idx) => (
            <rect
              key={idx}
              x={cell.col * 36 + 1}
              y={cell.row * 72 + 1}
              width={35}
              height={71}
              fill={`rgba(255, 255, 255, ${cell.opacity})`}
            />
          ))}
        </svg>
      </div>

      {/* Extra Uneven Soft Dark Pockets (Erased Look on Top, Bottom & Corners) */}
      <div
        className="absolute inset-x-0 top-0 h-28"
        style={{
          background:
            "linear-gradient(to bottom, #060807 15%, rgba(6,8,7,0.7) 55%, transparent 100%)",
        }}
      />
      <div
        className="absolute inset-x-0 bottom-0 h-28"
        style={{
          background:
            "linear-gradient(to top, #060807 15%, rgba(6,8,7,0.75) 55%, transparent 100%)",
        }}
      />
      <div
        className="absolute inset-0"
        style={{
          background:
            "radial-gradient(circle at 18% 25%, rgba(6,8,7,0.65) 0%, transparent 32%), radial-gradient(circle at 82% 72%, rgba(6,8,7,0.6) 0%, transparent 30%)",
        }}
      />

      {/* Subtle Ambient Brand Green Glows */}
      <div className="hero-orb-1 absolute -top-28 -right-24 w-[480px] h-[480px] bg-primary-green/10 blur-[150px] rounded-full" />
      <div className="hero-orb-2 absolute -bottom-28 -left-24 w-[440px] h-[440px] bg-primary-green/8 blur-[140px] rounded-full" />
    </div>
  );
}
