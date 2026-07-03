import { useRef, useState } from 'react';

// Curseur comparatif avant/après. Fonctionne avec n'importe quelles images :
// remplacer `before`/`after` par les vraies photos (ex. /photos/paves-avant.jpg).
export default function BeforeAfter({ before, after, alt }) {
  const [pos, setPos] = useState(50);
  const ref = useRef(null);

  const move = (clientX) => {
    const rect = ref.current.getBoundingClientRect();
    const pct = ((clientX - rect.left) / rect.width) * 100;
    setPos(Math.min(100, Math.max(0, pct)));
  };

  return (
    <div
      ref={ref}
      className="relative aspect-[4/3] w-full cursor-ew-resize touch-pan-y select-none overflow-hidden rounded-xl"
      onPointerDown={(e) => {
        e.currentTarget.setPointerCapture(e.pointerId);
        move(e.clientX);
      }}
      onPointerMove={(e) => {
        if (e.buttons === 1) move(e.clientX);
      }}
    >
      <img src={after} alt={`${alt} — après`} loading="lazy" className="absolute inset-0 h-full w-full object-cover" />
      <div className="absolute inset-0 overflow-hidden" style={{ width: `${pos}%` }}>
        <img
          src={before}
          alt={`${alt} — avant`}
          loading="lazy"
          className="h-full w-full object-cover"
          style={{ width: `${10000 / Math.max(pos, 1)}%`, maxWidth: 'none' }}
        />
      </div>

      <div className="absolute inset-y-0" style={{ left: `${pos}%` }} aria-hidden="true">
        <div className="absolute inset-y-0 -ml-px w-0.5 bg-white shadow" />
        <div className="absolute top-1/2 -ml-5 flex h-10 w-10 -translate-y-1/2 items-center justify-center rounded-full bg-white shadow-lg">
          <svg viewBox="0 0 24 24" className="h-5 w-5 text-pin-800" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round">
            <path d="m9 8-4 4 4 4M15 8l4 4-4 4" />
          </svg>
        </div>
      </div>

      <span className="absolute left-3 top-3 rounded-full bg-pin-950/70 px-3 py-1 font-display text-xs font-semibold uppercase tracking-wide text-white">
        Avant
      </span>
      <span className="absolute right-3 top-3 rounded-full bg-soleil-500/90 px-3 py-1 font-display text-xs font-semibold uppercase tracking-wide text-white">
        Après
      </span>

      <input
        type="range"
        min="0"
        max="100"
        value={Math.round(pos)}
        onChange={(e) => setPos(Number(e.target.value))}
        className="sr-only"
        aria-label={`Comparer avant/après : ${alt}`}
      />
    </div>
  );
}
