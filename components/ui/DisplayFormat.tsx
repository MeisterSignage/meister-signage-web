/** Bildfläche in cm, aus Bilddiagonale und Seitenverhältnis berechnet. */
function flaeche(size: string, square: boolean) {
  const diagonale = parseFloat(size) * 2.54;
  const [x, y] = square ? [1, 1] : [16, 9];
  const f = diagonale / Math.hypot(x, y);
  return { w: x * f, h: y * f };
}

/** Breite der Zeichenfläche in cm: für alle Modelle gleich, damit der Vergleich stimmt. */
const RAHMEN = 124;

/**
 * DisplayFormat — massstäbliche Darstellung der Bildfläche.
 * Alle Modelle verwenden denselben Massstab, Grössen sind direkt vergleichbar.
 */
export default function DisplayFormat({ model, size }: { model: string; size: string }) {
  const square = model === "Spark Q+";
  const { w, h } = flaeche(size, square);
  const hoehe = 78;
  const x = (RAHMEN - w) / 2;
  const y = hoehe - h - 6;
  return (
    <svg
      viewBox={`0 0 ${RAHMEN} ${hoehe}`}
      className="block h-auto w-full"
      role="img"
      aria-label={`${model}: Bildfläche etwa ${Math.round(w)} × ${Math.round(h)} cm, massstäblich gezeichnet`}
    >
      <line x1="0" x2={RAHMEN} y1={hoehe - 3} y2={hoehe - 3} className="stroke-navy/20" strokeWidth="0.6" />
      <rect x={x - 1.2} y={y - 1.2} width={w + 2.4} height={h + 2.4} rx="1.8" className="fill-navy" />
      <text x={RAHMEN / 2} y={y + h / 2 + 1} textAnchor="middle" className="fill-white" fontSize="12" fontWeight="700">{size}</text>
      <text x={RAHMEN / 2} y={y + h / 2 + 10} textAnchor="middle" className="fill-white" fontSize="6.6">{`${Math.round(w)} × ${Math.round(h)} cm`}</text>
    </svg>
  );
}
