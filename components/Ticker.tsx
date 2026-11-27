/** A marquee strip between sections. Motion is added by PageMotion; static text otherwise. */
export function Ticker({ items, reverse = false }: { items: string[]; reverse?: boolean }) {
  const row = [...items, ...items];
  return (
    <div className="ticker" aria-hidden="true">
      <div className="ticker-track" data-reverse={reverse ? "1" : undefined}>
        {[0, 1].map((k) => (
          <span key={k}>
            {row.map((t, i) => (
              <span key={i}>{t}</span>
            ))}
          </span>
        ))}
      </div>
    </div>
  );
}
