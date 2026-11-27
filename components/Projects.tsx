import Link from "next/link";
import { clientWork, projects, type Project } from "@/content/projects";

export function StatusBadge({ status }: { status: Project["status"] }) {
  const cls = status === "Live" ? "badge-live" : status === "Concept" ? "badge-concept" : "badge-professional";
  return <span className={`badge ${cls}`}>{status === "Live" ? "Live, open source" : status}</span>;
}

/** Small illustrative UI for each project card. Marked aria-hidden: it is decoration. */
export function ProjectMock({ kind }: { kind: Project["mock"] }) {
  if (kind === "terminal")
    return (
      <div className="mock mock-term" aria-hidden="true">
        <span className="mock-bar"><i /><i /><i /></span>
        <code>
          <b>$</b> decode_scte35 /DAvAAAA…
          <br />
          <em>splice_insert, OUT (ad start)</em>
          <br />
          <em>duration 60.29s · CRC ok</em>
          <br />
          <b>$</b> find_ad_breaks vod.m3u8
          <br />
          <em className="warn">break 2: planned 30s, stitched 20s</em>
        </code>
      </div>
    );
  if (kind === "agent")
    return (
      <div className="mock mock-agent" aria-hidden="true">
        <span className="mock-step done">Plan: check fill rate by device</span>
        <span className="mock-step done">Tool: search ad server logs</span>
        <span className="mock-step done">Tool: validate VAST for CTV</span>
        <span className="mock-step now">Finding: wrapper chain too deep</span>
      </div>
    );
  if (kind === "timeline")
    return (
      <div className="mock mock-tl" aria-hidden="true">
        <span className="mock-track">
          <i style={{ left: "18%", width: "14%" }} />
          <i className="bad" style={{ left: "55%", width: "10%" }} />
        </span>
        <span className="mock-labels">
          <span>CUE-OUT 60s</span>
          <span>CUE-OUT 30s, 20s stitched</span>
        </span>
      </div>
    );
  return (
    <div className="mock mock-json" aria-hidden="true">
      <code>
        {"{"} &quot;imp&quot;: [{"{"} &quot;video&quot;: {"{"}
        <br />
        &nbsp;&nbsp;&quot;mimes&quot;: [&quot;video/mp4&quot;],
        <br />
        &nbsp;&nbsp;<span className="miss">&quot;protocols&quot;: missing</span>
        <br />
        {"}"} {"}"}] {"}"}
      </code>
    </div>
  );
}

export function Projects() {
  return (
    <section className="section" id="projects" aria-labelledby="projects-title">
      <div className="wrap">
        <p className="eyebrow reveal">03 Projects</p>
        <h2 className="h2 reveal" id="projects-title">
          Tools for the people who debug video ads.
        </h2>
        <p className="lead reveal">One is live and open source. The other three are concepts I plan to build, and they are labelled that way.</p>

        <ul className="project-grid">
          {projects.map((p, i) => (
            <li key={p.slug} className={`project card spot reveal${i === 0 ? " project-featured" : ""}`}>
              <ProjectMock kind={p.mock} />
              <div className="project-body">
                <div className="project-meta">
                  <StatusBadge status={p.status} />
                  <span>{p.year}</span>
                </div>
                <h3>
                  <Link href={`/projects/${p.slug}/`} className="project-link">
                    {p.name}
                  </Link>
                </h3>
                <p>{p.tagline}</p>
                <p className="project-stack">{p.stack.join(", ")}</p>
                {p.links && (
                  <div className="project-actions">
                    {p.links.map((l) => (
                      <a key={l.href} href={l.href} className="text-link">
                        {l.label}
                      </a>
                    ))}
                  </div>
                )}
              </div>
            </li>
          ))}
        </ul>

        <h3 className="client-title reveal">Professional client work</h3>
        <ul className="client-list">
          {clientWork.map((c) => (
            <li key={c.name} className="client reveal">
              <span className="badge badge-professional">Professional</span>
              <strong>{c.name}</strong>
              <span className="client-text">{c.text}</span>
              <span className="client-stack">{c.stack}</span>
              <a href={c.url} className="text-link" aria-label={`Visit ${c.name}`}>
                Visit
              </a>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
