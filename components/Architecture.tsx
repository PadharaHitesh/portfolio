"use client";

import dynamic from "next/dynamic";
import { useEffect, useRef, useState } from "react";
import { architectures } from "@/content/architectures";

// React Flow is only downloaded when the section gets close to the viewport.
const ArchFlow = dynamic(() => import("./ArchFlow"), { ssr: false, loading: () => <div className="arch-loading">Loading diagram…</div> });

export function Architecture() {
  const [tab, setTab] = useState(0);
  const arch = architectures[tab];
  const [selected, setSelected] = useState(arch.nodes[1].id);
  const [near, setNear] = useState(false);
  const box = useRef<HTMLDivElement>(null);
  const node = arch.nodes.find((n) => n.id === selected) ?? arch.nodes[0];

  useEffect(() => {
    const io = new IntersectionObserver(([e]) => e.isIntersecting && setNear(true), { rootMargin: "400px" });
    if (box.current) io.observe(box.current);
    return () => io.disconnect();
  }, []);

  const pick = (i: number) => {
    setTab(i);
    setSelected(architectures[i].nodes[1].id);
  };

  return (
    <section className="section section-alt" id="architecture" aria-labelledby="arch-title">
      <div className="grid-bg arch-grid-bg" aria-hidden="true" />
      <div className="wrap" ref={box}>
        <p className="eyebrow reveal">04 Architecture</p>
        <h2 className="h2 reveal" id="arch-title">
          How the systems fit together.
        </h2>
        <p className="lead reveal">Select a diagram, then click any component to see what it does and how data flows through it.</p>

        <div className="arch-tabs reveal" role="tablist" aria-label="Architecture diagrams">
          {architectures.map((a, i) => (
            <button key={a.id} role="tab" aria-selected={tab === i} className="arch-tab" onClick={() => pick(i)}>
              {a.title}
            </button>
          ))}
        </div>

        <div className="arch card reveal">
          <div className="arch-canvas">{near ? <ArchFlow arch={arch} selected={selected} onSelect={setSelected} /> : <div className="arch-loading">Diagram loads as you scroll</div>}</div>
          <aside className="arch-panel" aria-live="polite">
            <p className="arch-summary">{arch.summary}</p>
            <div className="arch-detail">
              <span className={`arch-kind arch-${node.kind}`}>{node.kind}</span>
              <h3>{node.label}</h3>
              <p>{node.role}</p>
              <dl>
                <dt>In</dt>
                <dd>{node.inputs}</dd>
                <dt>Out</dt>
                <dd>{node.outputs}</dd>
              </dl>
            </div>
            <label className="arch-select">
              <span>Component</span>
              <select value={selected} onChange={(e) => setSelected(e.target.value)}>
                {arch.nodes.map((n) => (
                  <option key={n.id} value={n.id}>
                    {n.label}
                  </option>
                ))}
              </select>
            </label>
            <p className="arch-mine">
              <strong>My part:</strong> {arch.mine}
            </p>
          </aside>
        </div>
      </div>
    </section>
  );
}
