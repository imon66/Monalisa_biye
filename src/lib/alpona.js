/**
 * Paint a round alpona (Bengali floor art) on a square canvas.
 * Rings of lotus petals, dots and a scalloped rim, all in one colour.
 */
export function drawAlpona(c, colour) {
  const s = c.clientWidth;
  if (!s) return;
  const d = Math.min(window.devicePixelRatio || 1, 2);
  c.width = c.height = Math.round(s * d);
  const x = c.getContext('2d');
  x.setTransform(d, 0, 0, d, (s / 2) * d, (s / 2) * d);
  const R = (s / 2) * 0.96;
  const TAU = Math.PI * 2;
  x.strokeStyle = x.fillStyle = colour;
  x.lineWidth = Math.max(1.2, s / 320);
  x.lineCap = x.lineJoin = 'round';

  const ring = (n, f, off = 0) => {
    for (let i = 0; i < n; i++) {
      x.save();
      x.rotate(off + (i * TAU) / n);
      f(i);
      x.restore();
    }
  };
  const circ = (r) => {
    x.beginPath();
    x.arc(0, 0, r, 0, TAU);
    x.stroke();
  };
  const dot = (y, r) => {
    x.beginPath();
    x.arc(0, y, r, 0, TAU);
    x.fill();
  };
  // a lotus petal pointing outwards from r0 to r1
  const petal = (r0, r1, w) => {
    x.beginPath();
    x.moveTo(0, -r0);
    x.bezierCurveTo(w, -(r0 + (r1 - r0) * 0.3), w * 0.6, -(r1 - (r1 - r0) * 0.15), 0, -r1);
    x.bezierCurveTo(-w * 0.6, -(r1 - (r1 - r0) * 0.15), -w, -(r0 + (r1 - r0) * 0.3), 0, -r0);
    x.stroke();
  };

  // centre: small lotus
  circ(R * 0.07);
  ring(8, () => petal(R * 0.08, R * 0.2, R * 0.06));
  circ(R * 0.23);
  ring(32, () => dot(-R * 0.26, R * 0.007));

  // middle: double lotus ring
  ring(12, () => {
    petal(R * 0.29, R * 0.52, R * 0.13);
    petal(R * 0.33, R * 0.45, R * 0.05);
  });
  ring(12, () => petal(R * 0.3, R * 0.43, R * 0.07), Math.PI / 12);
  circ(R * 0.56);
  circ(R * 0.585);

  // conch-like spirals
  ring(20, () => {
    x.beginPath();
    x.moveTo(0, -R * 0.6);
    x.bezierCurveTo(R * 0.05, -R * 0.64, R * 0.05, -R * 0.72, 0, -R * 0.74);
    x.bezierCurveTo(-R * 0.03, -R * 0.75, -R * 0.045, -R * 0.7, -R * 0.015, -R * 0.685);
    x.stroke();
    dot(-R * 0.8, R * 0.008);
  });

  circ(R * 0.84);
  // scalloped rim
  const n = 56;
  const rr = R * 0.9 * Math.sin(Math.PI / n);
  ring(n, () => {
    x.beginPath();
    x.arc(0, -R * 0.9, rr, Math.PI, 0);
    x.stroke();
    dot(-R * 0.975, R * 0.0055);
  });
}
