// Signature visual motif: an elevation-profile line, echoing the app's
// core data (elevation gain) in decorative form. Used sparingly as an
// accent under headers and behind stat cards.
export function ElevationLine({ className = "", color = "#4A7856" }: { className?: string; color?: string }) {
  return (
    <svg
      viewBox="0 0 400 40"
      preserveAspectRatio="none"
      className={className}
      aria-hidden="true"
    >
      <polyline
        points="0,32 30,18 55,24 80,8 110,20 140,4 170,16 200,10 230,26 260,14 290,22 320,6 350,18 400,12"
        fill="none"
        stroke={color}
        strokeWidth="2"
        strokeLinejoin="round"
        strokeLinecap="round"
      />
    </svg>
  );
}
