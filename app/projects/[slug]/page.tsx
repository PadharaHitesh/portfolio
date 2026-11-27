import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { projects } from "@/content/projects";
import { ProjectMock, StatusBadge } from "@/components/Projects";
import { ThemeToggle } from "@/components/Nav";
import { Footer } from "@/components/Footer";
import { PageEnter } from "@/components/PageEnter";

export const dynamicParams = false;
export const generateStaticParams = () => projects.map((p) => ({ slug: p.slug }));

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params;
  const p = projects.find((x) => x.slug === slug);
  return p ? { title: p.name, description: p.tagline, alternates: { canonical: `/projects/${p.slug}/` } } : {};
}

export default async function ProjectPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const p = projects.find((x) => x.slug === slug);
  if (!p) notFound();
  const i = projects.indexOf(p);
  const next = projects[(i + 1) % projects.length];

  return (
    <>
      <header className="nav nav-scrolled">
        <div className="wrap nav-inner">
          <Link href="/#projects" className="nav-brand">
            <span className="nav-mono" aria-hidden="true">HP</span>
            <span className="nav-name">All projects</span>
          </Link>
          <div className="nav-actions">
            <ThemeToggle />
          </div>
        </div>
      </header>
      <main className="detail wrap">
        <PageEnter />
        <div className="detail-head page-enter">
          <div className="project-meta">
            <StatusBadge status={p.status} />
            <span>{p.year}</span>
          </div>
          <h1 className="detail-title">{p.name}</h1>
          <p className="lead">{p.tagline}</p>
          {p.links && (
            <div className="contact-actions">
              {p.links.map((l, k) => (
                <a key={l.href} href={l.href} className={k === 0 ? "btn btn-accent" : "btn"}>
                  {l.label}
                </a>
              ))}
            </div>
          )}
        </div>
        <div className="detail-mock page-enter">
          <ProjectMock kind={p.mock} />
        </div>
        <div className="detail-grid page-enter">
          <section>
            <h2>The problem</h2>
            <p>{p.problem}</p>
            <h2>Approach</h2>
            <ul>
              {p.approach.map((a) => (
                <li key={a}>{a}</li>
              ))}
            </ul>
          </section>
          <aside className="card detail-side">
            <h2>Features</h2>
            <ul>
              {p.features.map((f) => (
                <li key={f}>{f}</li>
              ))}
            </ul>
            <h2>Stack</h2>
            <ul className="chips">
              {p.stack.map((s) => (
                <li key={s}>{s}</li>
              ))}
            </ul>
            {p.note && <p className="detail-note">{p.note}</p>}
          </aside>
        </div>
        <Link href={`/projects/${next.slug}/`} className="detail-next">
          <span>Next project</span>
          {next.name} <span aria-hidden="true">→</span>
        </Link>
      </main>
      <Footer />
    </>
  );
}
