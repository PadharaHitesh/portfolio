import { journal } from "@/content/story";

export function Journal() {
  return (
    <section className="section section-alt" id="journal" aria-labelledby="journal-title">
      <div className="wrap">
        <p className="eyebrow reveal">06 Journal</p>
        <h2 className="h2 reveal" id="journal-title">
          Engineering notes, in progress.
        </h2>
        <p className="lead reveal">Write-ups on the systems I work with. They will appear here as I finish them.</p>
        <ol className="journal">
          {journal.map((t, i) => (
            <li key={t} className="journal-item reveal">
              <span className="journal-num">{String(i + 1).padStart(2, "0")}</span>
              <span className="journal-title">{t}</span>
              <span className="journal-status">Draft in progress</span>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
