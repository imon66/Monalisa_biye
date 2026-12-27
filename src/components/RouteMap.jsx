/*
 * Illustrated (not to scale) route map: Howrah -> Mourigram by train,
 * Howrah -> Nimtala by Andul-bound bus, then a short walk to the house.
 */
export default function RouteMap() {
  return (
    <svg className="route-map" viewBox="0 0 400 300" role="img" aria-label="হাওড়া থেকে বিয়েবাড়ি যাওয়ার আনুমানিক নকশা">
      <defs>
        <pattern id="mapDots" width="10" height="10" patternUnits="userSpaceOnUse">
          <circle cx="1" cy="1" r=".8" fill="#c9a96a" opacity=".35" />
        </pattern>
      </defs>
      <rect width="400" height="300" rx="14" fill="#f6ead0" />
      <rect width="400" height="300" rx="14" fill="url(#mapDots)" />

      {/* river */}
      <path d="M352 0 C338 70 372 140 356 210 C346 252 360 280 366 300 L400 300 L400 0Z" fill="#a9cfd6" />
      <text className="map-label river" x="382" y="150" transform="rotate(80 382 150)">হুগলি নদী</text>

      {/* town blocks */}
      {[
        [40, 120, 46, 30], [200, 112, 54, 34], [262, 150, 48, 40], [214, 182, 40, 26],
        [36, 168, 40, 32], [280, 92, 40, 28], [120, 22, 60, 26], [228, 18, 70, 24],
      ].map(([x, y, w, h]) => (
        <rect key={`${x}-${y}`} x={x} y={y} width={w} height={h} rx="5" fill="#ecdcb6" />
      ))}
      <ellipse cx="300" cy="206" rx="30" ry="11" fill="#cfe3b0" opacity=".9" />

      {/* railway line */}
      <path id="railPath" d="M322 66 C262 62 222 84 172 86 C140 88 116 90 70 94 L20 96" stroke="#8a7a66" strokeWidth="6" fill="none" />
      <path d="M322 66 C262 62 222 84 172 86 C140 88 116 90 70 94 L20 96" stroke="#f6ead0" strokeWidth="2.5" strokeDasharray="2 6" fill="none" />
      <text className="map-label small" x="184" y="110">দক্ষিণ পূর্ব রেল</text>

      {/* Andul road */}
      <path d="M340 236 C286 230 244 250 192 246 C150 243 112 240 14 246" stroke="#e2cfa6" strokeWidth="14" fill="none" strokeLinecap="round" />
      <path d="M340 236 C286 230 244 250 192 246 C150 243 112 240 14 246" stroke="#fffaf0" strokeWidth="9" fill="none" strokeLinecap="round" />
      <text className="map-label small" x="226" y="272">আন্দুল রোড</text>

      {/* animated routes */}
      <path className="route train" pathLength="1" d="M322 66 C262 62 222 84 172 86 C140 88 116 90 104 91" fill="none" />
      <path className="route bus" pathLength="1" d="M340 236 C286 230 244 250 192 246 C150 243 120 241 104 241" fill="none" />

      {/* walking paths to the house */}
      <path className="walk" d="M104 91 C112 116 136 140 152 160" fill="none" />
      <path className="walk" d="M104 241 C122 240 140 232 148 214 C152 200 153 186 153 176" fill="none" />

      {/* Howrah station */}
      <g transform="translate(322 66)">
        <rect x="-15" y="-11" width="30" height="22" rx="4" fill="#4e0912" />
        <path d="M-9 -4 h18 M-9 3 h18" stroke="#f3d58f" strokeWidth="1.6" />
        <text className="map-label strong" x="-12" y="-18" textAnchor="middle">হাওড়া স্টেশন</text>
      </g>
      <g transform="translate(340 236)">
        <circle r="7" fill="#4e0912" />
        <text className="map-label" x="-4" y="22" textAnchor="middle">হাওড়া</text>
      </g>

      {/* Mourigram station */}
      <g transform="translate(104 91)">
        <circle r="8" fill="#fffaf0" stroke="#c1121f" strokeWidth="3" />
        <text className="map-label strong" x="0" y="-16" textAnchor="middle">মৌড়ীগ্রাম স্টেশন</text>
      </g>

      {/* Nimtala bus stop */}
      <g transform="translate(104 241)">
        <rect x="-8" y="-8" width="16" height="16" rx="3" fill="#ee7f00" />
        <path d="M-4 -3 h8 v5 h-8z" fill="#fffaf0" />
        <text className="map-label strong" x="0" y="26" textAnchor="middle">নিমতলা স্টপ</text>
      </g>

      {/* the house */}
      <g className="pin" transform="translate(153 168)">
        <ellipse cx="0" cy="6" rx="10" ry="3.5" fill="#000" opacity=".18" />
        <path d="M0 4 C-14 -10 -18 -18 -18 -26 A18 18 0 0 1 18 -26 C18 -18 14 -10 0 4Z" fill="#c1121f" />
        <circle cx="0" cy="-26" r="9" fill="#fffaf0" />
        <path d="M0 -21 C-7 -26 -6 -32 -2.5 -31.5 C-1 -31.3 0 -30 0 -29 C0 -30 1 -31.3 2.5 -31.5 C6 -32 7 -26 0 -21Z" fill="#c1121f" />
      </g>
      <g transform="translate(176 140)">
        <rect x="0" y="-14" width="108" height="27" rx="13.5" fill="#4e0912" />
        <text className="map-label light" x="54" y="4.5" textAnchor="middle">নিজ বাসভবন</text>
      </g>

      {/* compass */}
      <g transform="translate(30 30)">
        <circle r="14" fill="#fffaf0" stroke="#d4a04a" strokeWidth="1.5" />
        <path d="M0 -10 L4 0 L0 10 L-4 0Z" fill="#c1121f" />
        <path d="M0 0 L4 0 L0 10 L-4 0Z" fill="#4e0912" />
        <text className="map-label small" x="0" y="-18" textAnchor="middle">উ</text>
      </g>
      <text className="map-label tiny" x="338" y="292" textAnchor="end">নকশাটি আনুমানিক</text>
    </svg>
  );
}
